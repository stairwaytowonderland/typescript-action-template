/// <reference types="node" />
/// <reference types="jest" />

/**
 * Unit tests for the action's logic, src/action.ts
 */

// Import Jest testing utilities
import { jest } from '@jest/globals'

// Import mocked core and GitHub modules from fixtures
import * as core from '../__fixtures__/core.js'
import * as github from '../__fixtures__/github.js'

// Import utility functions for mocking inputs and capturing outputs during tests
import { mockGetInput, mockGetBooleanInput, mockGetAuth } from '#toolkit/__utils__/mocks.js'

// Type-only imports are safe at the top
import type { ActionInfo } from '../src/action.js'
import type { GitHubContext, OctokitClient } from '#toolkit'

/*
 * 1. Mocks should be declared before the module being tested is imported.
 *
 * This ensures that the main module uses the mocked versions of its dependencies.
 */

// Import the toolkit module before mocking it to ensure the mock is applied correctly.
const toolkit = await import('#toolkit')

jest.unstable_mockModule('@actions/core', () => core)
jest.unstable_mockModule('#toolkit', () => ({
	...toolkit,
	getAuth: mockGetAuth,
}))

/*
 * 2. The module being tested should be imported dynamically.
 *
 * This ensures that the mocks are used in place of any actual dependencies.
 */

const { Action, Inputs, main } = await import('../src/action.js')

describe('Action Logic', () => {
	let inputs: Record<string, string>

	beforeEach(() => {
		// Define the default inputs for the test
		inputs = {
			// Additional inputs ...
			dryRun: 'false',
			milliseconds: '500',
		}
		mockGetBooleanInput({
			'dry-run': inputs.dryRun === 'true',
		})
	})

	afterEach(() => {
		// Clear any previous mocks to ensure a clean state for each test
		jest.clearAllMocks()
		// Restore any mocks or spies that were set up during the tests
		jest.restoreAllMocks()
	})

	describe('Action', () => {
		describe('Octokit Integration', () => {
			test('should record issue count when octokit is provided', async () => {
				mockGetInput({
					'github-token': 'mock-token',
					milliseconds: '0',
				})

				const action = new Action(github.context as GitHubContext, new Inputs())
				const summary = {
					actor: action.actor,
					dryRun: action.dryRun,
					milliseconds: action.inputs?.milliseconds,
				} as ActionInfo // Parameters<typeof main>[1]

				const paginate = jest
					.fn<(...args: unknown[]) => Promise<Array<{ id: number }> | undefined>>()
					.mockResolvedValue([{ id: 1 }, { id: 2 }])

				const octokit = {
					rest: {
						issues: {
							listForRepo: {},
						},
					},
					paginate,
				} as unknown as OctokitClient // Parameters<typeof main>[2]

				const result = await main(action, summary, octokit)

				expect(octokit?.paginate).toHaveBeenCalledWith(octokit?.rest.issues.listForRepo, {
					owner: github.context.repo.owner,
					repo: github.context.repo.repo,
				})
				expect(summary.issues).toBe(2)
				expect(core.summary.addRaw).toHaveBeenCalledWith('\n**Found:** 2 *issue(s)* in the repository.\n')
				expect(result).toBe('done!')
			})

			test('should fall back to zero issues when octokit pagination returns undefined', async () => {
				mockGetInput({
					'github-token': 'mock-token',
					milliseconds: '0',
				})

				const action = new Action(github.context as GitHubContext, new Inputs())
				const summary = {
					actor: action.actor,
					dryRun: action.dryRun,
					milliseconds: action.inputs?.milliseconds,
				} as ActionInfo // Parameters<typeof main>[1]

				const paginate = jest
					.fn<(...args: unknown[]) => Promise<Array<{ id: number }> | undefined>>()
					.mockResolvedValue(undefined)

				const octokit = {
					rest: {
						issues: {
							listForRepo: {},
						},
					},
					paginate,
				} as unknown as OctokitClient // Parameters<typeof main>[2]

				await main(action, summary, octokit)

				expect(summary.issues).toBe(0)
				expect(core.summary.addRaw).not.toHaveBeenCalledWith('\n**Found:** 0 *issue(s)* in the repository.\n')
			})
		})

		test('Action actor and repo getters return expected values', () => {
			const action = new Action(github.context as GitHubContext, new Inputs())

			expect(action.actor).toBe(github.context.actor)
			expect(action.repo).toEqual(
				expect.objectContaining({
					owner: github.context.repo.owner,
					repo: github.context.repo.repo,
				})
			)
		})

		test('should succeed if inputs is undefined', async () => {
			const action = new Action(github.context as GitHubContext)
			const result = await action.run()
			expect(result).toBe('done!')
		})

		test('should correctly initialize dryRun as a parameter', async () => {
			const action = new Action(github.context as GitHubContext, undefined, true)
			expect(action.dryRun).toBe(true)
			expect(action.inputs?.dryRun).toBe(undefined)
		})

		test('should log result and set time output', async () => {
			jest.useFakeTimers()
			mockGetInput({
				milliseconds: inputs.milliseconds,
			})
			const action = new Action(github.context as GitHubContext, new Inputs())
			const ms = parseInt(inputs.milliseconds)

			try {
				const runPromise = action.run()
				await jest.runAllTimersAsync()
				jest.advanceTimersByTime(ms)
				await runPromise
			} finally {
				jest.useRealTimers()
			}

			expect(core.setOutput).toHaveBeenCalledWith('time', expect.stringMatching(/^\d{2}:\d{2}:\d{2}/))
		})

		test('should fail when getAuth returns undefined for an empty token', async () => {
			mockGetAuth.mockResolvedValueOnce(undefined)

			const action = new Action(github.context as GitHubContext, new Inputs())
			if (action.inputs) {
				action.inputs.token = ''
			}

			const result = action.run()
			await expect(result).rejects.toThrow('Failed to obtain an authenticated Octokit instance.')

			expect(core.setOutput).not.toHaveBeenCalled()
			// const result = await action.run()
			// expect(core.setFailed).toHaveBeenCalledWith('Failed to obtain an authenticated Octokit instance.')
			// expect(result).toBeUndefined()
		})
	})
})
