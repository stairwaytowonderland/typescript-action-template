/// <reference types="node" />
/// <reference types="jest" />

/**
 * Unit tests for the action's main functionality, src/main.ts
 *
 * To mock dependencies in ESM, you can create fixtures that export mock
 * functions and objects. For example, the core module is mocked in this test,
 * so that the actual '@actions/core' module is not imported.
 */

// Import Jest testing utilities
import { jest } from '@jest/globals'

// Import mocked core and GitHub modules from fixtures
import * as core from '../__fixtures__/core.js'
// import * as github from '../__fixtures__/github.js'

// Import the action mocks from fixtures
import { actionMock, actionRunMock } from '../__fixtures__/action.js'
// import main from '../__fixtures__/action.js'

// Import utility functions for mocking inputs and capturing outputs during tests
import { mockGetInput } from '#toolkit/__utils__/mocks.js'

/*
 * Mocks should be declared before the module being tested is imported.
 *
 * This ensures that the main module uses the mocked versions of its dependencies.
 */

// Mock the core and GitHub modules before importing the main module.
jest.unstable_mockModule('@actions/core', () => core)
// jest.unstable_mockModule('@actions/github', () => github)

// Mock the Action class from the action module to control its behavior during tests
jest.unstable_mockModule('../src/action.js', actionRunMock)
// jest.unstable_mockModule('../src/action.js', () => ({ default: main }))

// The module being tested should be imported dynamically. This ensures that the
// mocks are used in place of any actual dependencies.
const { Inputs } = await import('../src/action.js')
const { getInputs, run } = await import('../src/main.js')

test('getInputs returns an Inputs instance', () => {
	const result = getInputs()

	expect(result).toBeInstanceOf(Inputs)
})

describe('Main Entry', () => {
	let exitSpy: jest.SpiedFunction<typeof process.exit>
	let inputs: Record<string, string>

	beforeEach(() => {
		// Define the default inputs for the test.
		inputs = {
			milliseconds: '500',
		}

		// Intercept process.exit so it doesn't physically crash the Jest runner
		exitSpy = jest.spyOn(process, 'exit').mockImplementation(() => undefined as never)

		// Mock the process.stdout.write method to prevent actual console output during tests.
		jest.spyOn(process.stdout, 'write').mockImplementation(() => true)

		// Mock the inputs for the action using the provided utility function.
		mockGetInput(inputs)

		// Mock the implementation of the action to simulate its behavior during tests.
		actionMock.mockImplementation(async () => {
			const ms = parseInt(core.getInput('milliseconds'), 10)
			if (isNaN(ms)) throw new Error('milliseconds is not a number')
			core.setOutput('time', new Date().toTimeString())
		})
	})

	afterEach(() => {
		// Restore the process.exit mock after each test
		exitSpy.mockRestore()

		// Clear and reset any previous mocks to ensure a clean state for each test.
		jest.clearAllMocks()
		jest.resetAllMocks()
	})

	test('Sets the time output', async () => {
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

	test('Sets a failed status', async () => {
		inputs.milliseconds = 'this is not a number'

		await run()

		// Verify that the action was marked as failed.
		expect(core.setFailed).toHaveBeenNthCalledWith(1, 'milliseconds is not a number')
	})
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

		// Use the exitSpy to verify that process.exit was called with the correct exit code.
		// Only applicable if the action calls process.exit on failure.
		// expect(exitSpy).toHaveBeenCalledWith(1)
	})
})
