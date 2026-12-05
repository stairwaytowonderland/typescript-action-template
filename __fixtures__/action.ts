import { jest } from '@jest/globals'

import { createAsyncMock } from '#toolkit/__utils__/mocks.js'

/**
 * Mock for the main function, used to simulate its behavior during tests.
 */
export const main = jest.fn<typeof import('../src/action.js').main>()

/**
 * Mock for the wait function, used to simulate delays during tests.
 */
export const wait = jest.fn<typeof import('../src/action.js').wait>()

/**
 * Mock for the asynchronous action function, used to simulate its behavior during tests.
 */
export const actionMock = createAsyncMock()

/**
 * Mock for the configuration module, used to replace the actual Action class with a controlled mock during tests.
 *
 * Simulates a named export of the Action class.
 *
 * @returns An object containing the mocked Action class.
 */
export const actionRunMock = {
	// Use `default: class Action` if you want to mock the Action class
	// as a default export instead of a named export.
	Action: class {
		async run(): Promise<string> {
			return actionMock() as Promise<string>
		}
	},
	Inputs: class {
		constructor() {}
		safeInputs() {}
		toString() {
			return JSON.stringify({})
		}
	},
}

/**
 * Combined export for the action module mock, including the mocked Action class and utility functions.
 */
export const action = {
	...actionMock,
	...actionRunMock,
	main,
	wait,
}
