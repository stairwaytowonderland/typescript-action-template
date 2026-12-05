/// <reference types="node" />
/// <reference types="jest" />

/**
 * Unit tests for the action's main functionality, src/main.ts
 *
 * To mock dependencies in ESM, you can create fixtures that export mock
 * functions and objects. For example, the core module is mocked in this test,
 * so that the actual '@actions/core' module is not imported.
 *
 * This test file intentionally mocks '../src/action.js' and validates only
 * main entrypoint orchestration and error plumbing. Behavior inside src/action.ts
 * is covered separately in __tests__/action.test.ts.
 */

// Import Jest testing utilities
import { jest } from '@jest/globals'

// Import mocked core and GitHub modules from fixtures
import * as core from '../__fixtures__/core.js'
import { action, actionMock } from '../__fixtures__/action.js'

/*
 * 1. Mocks should be declared before the module being tested is imported.
 *
 * This ensures that the main module uses the mocked versions of its dependencies.
 */

// Mock the core and GitHub modules before importing the main module.
jest.unstable_mockModule('@actions/core', () => core)

// Mock the Action class from the action module to control its behavior during tests
jest.unstable_mockModule('../src/action.js', () => action)

/*
 * 2. The module being tested should be imported dynamically.
 *
 * This ensures that the mocks are used in place of any actual dependencies.
 */

const { run } = await import('../src/main.js')

describe('Main Entry', () => {
	let originalExitCode: typeof process.exitCode
	let inputs: Record<string, string>

	beforeEach(() => {
		originalExitCode = process.exitCode
		process.exitCode = undefined

		// Define the default inputs for the test
		inputs = {
			milliseconds: '500',
		}

		core.getInput.mockImplementation((name: string) => {
			if (name === 'milliseconds') return inputs.milliseconds
			return ''
		})

		actionMock.mockImplementation(async () => {
			const ms = parseInt(core.getInput('milliseconds'), 10)
			if (isNaN(ms)) throw new Error('milliseconds is not a number')

			core.setOutput('time', new Date().toTimeString())
		})

		jest.spyOn(process.stdout, 'write').mockImplementation(() => true)
	})

	afterEach(() => {
		process.exitCode = originalExitCode
		jest.clearAllMocks()
		jest.resetAllMocks()
	})

	test('Sets a failed status if error occurs', async () => {
		// Not necessary, but here for clarity to indicate the input being tested is invalid.
		inputs.milliseconds = 'not-a-number'

		// Force the action to reject with a specific error, regardless of the input value.
		// Comment out to test the default behavior without forcing a rejection.
		actionMock.mockRejectedValueOnce(new Error('milliseconds is not a number'))

		await run()

		expect(core.setFailed).toHaveBeenNthCalledWith(1, 'milliseconds is not a number')
	})

	test('Sets correct output if action succeeds', async () => {
		await run()

		// Verify the time output was set.
		// Use the nth call to verify the correct output was set.
		// This ensures that the correct output was set in the correct order.
		expect(core.setOutput).toHaveBeenNthCalledWith(
			1,
			'time',
			// Simple regex to match a time string in the format HH:MM:SS.
			expect.stringMatching(/^\d{2}:\d{2}:\d{2}/)
		)
	})

	describe('Error Handling', () => {
		test('handles a standard Error rejection', async () => {
			const error = new Error('Mocked Failure')
			actionMock.mockRejectedValueOnce(error)

			await expect(run()).resolves.toBeUndefined()
			expect(core.setFailed).toHaveBeenNthCalledWith(1, 'Mocked Failure')
		})

		test('handles an Error rejection with a cause', async () => {
			const error = new Error('Mocked Failure', { cause: 'Root cause' })
			actionMock.mockRejectedValueOnce(error)

			await expect(run()).resolves.toBeUndefined()
			expect(core.setFailed).toHaveBeenNthCalledWith(1, 'Mocked Failure: Root cause')
		})

		test('handles a non-Error rejection in the else branch', async () => {
			const error = 'Mocked Failure'
			actionMock.mockRejectedValueOnce(error)

			await expect(run()).resolves.toBeUndefined()
			expect(core.setFailed).toHaveBeenNthCalledWith(1, 'Mocked Failure')
			expect(process.exitCode).toBe(1)
		})
	})
})
