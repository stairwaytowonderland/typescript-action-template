/// <reference types="node" />
/// <reference types="jest" />

/**
 * Unit tests for the action's logic, src/action.ts
 */

/* Import Jest testing utilities */
import { jest } from '@jest/globals'

/* Import mocked core and GitHub modules from fixtures */
import * as core from '../__fixtures__/core.js'
import * as github from '../__fixtures__/github.js'

/* Import utility functions for mo /*  mockRateLimitGet, mockGetRepo cking inputs and capturing outputs during tests */
import { mockGetInput, mockGetBooleanInput, mockGetAuth } from '#toolkit/__utils__/mocks.js'
import { mockOctokitInstance } from '#toolkit/__utils__/octokit.js'
// import { mockRateLimitGet, mockGetRepo } from '#toolkit/__utils__/octokit.js'

/* Type-only imports are safe at the top */
import type { GitHubContext, OctokitClient } from '#toolkit'
import type { ActionInfo } from '../src/action.js'

/*
 * 1. Mocks should be declared before the module being tested is imported.
 *
 * This ensures that the main module uses the mocked versions of its dependencies.
 */

/* Import the toolkit module before mocking it to ensure the mock is applied correctly. */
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

/*
 * Define the default inputs for the test
 */
const inputs = {
	/*
	 * Additional inputs ...
	 */
	dryRun: 'false',
	milliseconds: '500',
}

/*
 * Mock process.stdout.write to prevent actual console output during tests
 */
const writeSpy = jest.spyOn(process.stdout, 'write').mockImplementation(() => true)
/* Cleanup after all tests */
// prettier-ignore
afterAll(() => { // codespell:ignore afterall
	/*
	 * Restore the original process.stdout.write implementation after tests
	 */
	writeSpy.mockRestore()
})

test('should run debug function if debug mode is enabled', async () => {
	/* Mock required inputs */
	mockGetInput({
		milliseconds: inputs.milliseconds,
	})

	/* Setup the action and info objects */
	const action = new Action(github.context as GitHubContext, new Inputs())
	const info = {
		actor: action.actor,
		dryRun: action.dryRun,
		milliseconds: action.inputs?.milliseconds,
	} as ActionInfo

	/* Stub core.isDebug() if main() checks core.isDebug() */
	core.isDebug.mockReturnValue(true)

	/* Keep the env var set until AFTER main() completes (verify spelling: ACTIONS_STEP_DEBUG vs ACTION_STEP_DEBUG) */
	const originalEnv = process.env['ACTIONS_STEP_DEBUG']
	process.env['ACTIONS_STEP_DEBUG'] = 'true'

	try {
		expect(toolkit.isActionStepDebug()).toBe(true)

		await main(action, info)

		expect(core.debug).toHaveBeenCalledWith('Running debug...')
	} finally {
		if (originalEnv === undefined) {
			delete process.env['ACTIONS_STEP_DEBUG']
		} else {
			process.env['ACTIONS_STEP_DEBUG'] = originalEnv
		}

		/* Restore the original core.isDebug implementation */
		core.isDebug.mockRestore()
	}
})

describe('Action Logic', () => {
	beforeEach(() => {
		mockGetBooleanInput({
			'dry-run': inputs.dryRun === 'true',
		})
	})

	afterEach(() => {
		/* Clear any previous mocks to ensure a clean state for each test */
		jest.clearAllMocks()
		/* Restore any mocks or spies that were set up during the tests */
		// jest.resetAllMocks()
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

		describe('Octokit Integration', () => {
			// beforeEach(() => {
			// 	/*
			// 	 ! Using jest.resetAllMocks() requires re-mocking any modules that were mocked before the reset.
			// 	 */

			// 	/*
			// 	 * Mock the rate limit and repository endpoints to return predefined responses.
			// 	 */
			// 	mockOctokitInstance.rest.rateLimit.get.mockResolvedValue({
			// 		data: {
			// 			rate: {
			// 				limit: 5000,
			// 				remaining: 4999,
			// 				reset: 1372700873,
			// 				used: 1,
			// 			},
			// 		},
			// 	})

			// 	/*
			//  * Restore whichever endpoint your code calls for html_url (e.g. repos.get):
			// 	 */
			// 	mockOctokitInstance.rest.repos.get.mockResolvedValue({
			// 		data: {
			// 			html_url: 'https://github.com',
			// 		},
			// 	})
			// })

			test('should record issue count when octokit is provided', async () => {
				mockGetInput({
					'github-token': 'mock-token',
					milliseconds: '0',
				})

				const action = new Action(github.context as GitHubContext, new Inputs())
				const info = {
					actor: action.actor,
					dryRun: action.dryRun,
					milliseconds: action.inputs?.milliseconds,
				} as ActionInfo // Parameters<typeof main>[1]

				const octokit = {
					...mockOctokitInstance,
					paginate: mockOctokitInstance.paginate.mockResolvedValue([{ id: 1 }, { id: 2 }]),
				} as unknown as OctokitClient

				const result = await main(action, info, octokit)

				expect(octokit?.paginate).toHaveBeenCalledWith(octokit?.rest.issues.listForRepo, {
					owner: github.context.repo.owner,
					repo: github.context.repo.repo,
					state: 'open',
					per_page: 100,
				})
				expect(info.issues).toBe(2)
				// expect(core.summary.addRaw).toHaveBeenCalledWith('\n**Found:** 2 *issue(s)* in the repository.\n')
				expect(result).toBe('done!')
			})

			test('should fall back to zero issues when octokit pagination returns undefined', async () => {
				mockGetInput({
					'github-token': 'mock-token',
					milliseconds: '0',
				})

				const action = new Action(github.context as GitHubContext, new Inputs())
				const info = {
					actor: action.actor,
					dryRun: action.dryRun,
					milliseconds: action.inputs?.milliseconds,
				} as ActionInfo // Parameters<typeof main>[1]

				const octokit = {
					...mockOctokitInstance,
					paginate: mockOctokitInstance.paginate.mockResolvedValue(undefined),
				} as unknown as OctokitClient

				await main(action, info, octokit)

				expect(info.issues).toBe(0)
			})
		})
	})
})
