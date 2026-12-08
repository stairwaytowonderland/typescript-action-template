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

/* Import Jest testing utilities */
import { jest } from '@jest/globals'

/* Import mocked core and GitHub modules from fixtures */
import * as core from '../__fixtures__/core.js'
import { action } from '../__fixtures__/action.js'

/*
 * 1. Mocks should be declared before the module being tested is imported.
 *
 * This ensures that the main module uses the mocked versions of its dependencies.
 */

/* Mock the core and GitHub modules before importing the main module. */
jest.unstable_mockModule('@actions/core', () => core)

/* Mock the Action class from the action module to control its behavior during tests */
jest.unstable_mockModule('../src/action.js', () => action)

/*
 * 2. The module being tested should be imported dynamically.
 *
 * This ensures that the mocks are used in place of any actual dependencies.
 */

const { run } = await import('../src/main.js')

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

describe('Main Entry', () => {
	let originalExitCode: typeof process.exitCode
	let inputs: Record<string, string>

	beforeEach(() => {
		originalExitCode = process.exitCode
		process.exitCode = undefined

		/*
		 * Define the default inputs for the test
		 */
		inputs = {
			milliseconds: '500',
		}

		core.getInput.mockClear().mockImplementation((name: string) => {
			if (name === 'milliseconds') return inputs.milliseconds
			return ''
		})

		action.mockImplementation(async () => {
			const ms = parseInt(core.getInput('milliseconds'), 10)
			if (isNaN(ms)) throw new Error('milliseconds is not a number')

			core.setOutput('time', new Date().toTimeString())
			return 'done!'
		})
	})

	afterEach(() => {
		process.exitCode = originalExitCode
		/* Clear any previous mocks to ensure a clean state for each test */
		jest.clearAllMocks()
		/* Restore any mocks or spies that were set up during the tests */
		jest.restoreAllMocks()
	})

	test('should set correct output if action succeeds', async () => {
		await run()

		/*
		 * Verify the time output was set.
		 * Use the nth call to verify the correct output was set.
		 * This ensures that the correct output was set in the correct order.
		 */
		expect(core.setOutput).toHaveBeenNthCalledWith(
			1,
			'time',
			/*
			 * Simple regex to match a time string in the format `HH:MM:SS`.
			 */
			expect.stringMatching(/^\d{2}:\d{2}:\d{2}/)
		)
	})

	test('should set a failed status if error occurs', async () => {
		const error = new Error('milliseconds is not a number')
		action.mockClear().mockRejectedValueOnce(error)

		await run()

		expect(core.setFailed).toHaveBeenNthCalledWith(1, error.message)
	})

	describe('Wait Function', () => {
		beforeEach(() => {
			action.wait.mockImplementation(() => Promise.resolve('done!'))
		})

		test('should call wait with the correct milliseconds', async () => {
			const ms = 500
			const result = await action.wait(ms)
			expect(action.wait).toHaveBeenCalledWith(ms)
			expect(result).toBe('done!')
		})

		test('should fail if milliseconds is not a number', async () => {
			inputs.milliseconds = 'not-a-number'

			await run()

			expect(core.setFailed).toHaveBeenNthCalledWith(1, 'milliseconds is not a number')
		})
	})

	describe('Error Handling', () => {
		test('handles a standard Error rejection', async () => {
			const error = new Error('Mocked Failure')
			action.mockClear().mockRejectedValueOnce(error)

			await expect(run()).resolves.toBeUndefined()
			expect(core.setFailed).toHaveBeenNthCalledWith(1, error.message)
		})

		test('handles an Error rejection with a cause', async () => {
			const error = new Error('Mocked Failure', { cause: 'Root cause' })
			action.mockClear().mockRejectedValueOnce(error)

			await expect(run()).resolves.toBeUndefined()
			expect(core.setFailed).toHaveBeenNthCalledWith(1, `${error.message}: ${error.cause}`)
		})

		test('handles a non-Error rejection in the else branch', async () => {
			const error = 'Mocked Failure'
			action.mockClear().mockRejectedValueOnce(error)

			await expect(run()).resolves.toBeUndefined()
			expect(core.setFailed).toHaveBeenNthCalledWith(1, error)
			expect(process.exitCode).toBe(1)
		})
	})
})
