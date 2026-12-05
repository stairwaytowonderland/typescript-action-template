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
import { wait } from '../__fixtures__/action.js'

// Import utility functions for mocking inputs and capturing outputs during tests
import { mockGetInput, mockGetBooleanInput, mockGetAuth } from '#toolkit/__utils__/mocks.js'

// Type-only imports are safe at the top
import type { GitHubContext } from '#toolkit'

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

	describe('Wait Function', () => {
		beforeEach(() => {
			wait.mockImplementation(() => Promise.resolve('done!'))
		})

		test('should call wait with the correct milliseconds', async () => {
			const ms = 500
			const result = await wait(ms)
			expect(wait).toHaveBeenCalledWith(ms)
			expect(result).toBe('done!')
		})

		test('should fail if milliseconds is not a number', async () => {
			mockGetInput({ milliseconds: 'not-a-number' })

			const action = new Action(github.context as GitHubContext, new Inputs())

			// expect(core.setFailed).toHaveBeenNthCalledWith(1, error.message)
			await expect(main(action)).rejects.toThrow('milliseconds is not a number')
		})
	})

	describe('Action', () => {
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

		test('run logs result and sets time output', async () => {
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

		test('run fails when getAuth returns undefined for an empty token', async () => {
			mockGetAuth.mockResolvedValueOnce(undefined)

			const action = new Action(github.context as GitHubContext, new Inputs())
			action.inputs.token = ''

			const result = action.run()
			await expect(result).rejects.toThrow('Failed to obtain an authenticated Octokit instance.')

			expect(core.setOutput).not.toHaveBeenCalled()
			// const result = await action.run()
			// expect(core.setFailed).toHaveBeenCalledWith('Failed to obtain an authenticated Octokit instance.')
			// expect(result).toBeUndefined()
		})
	})
})
