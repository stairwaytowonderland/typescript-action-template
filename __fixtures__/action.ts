import { jest } from '@jest/globals'

import { createAsyncMock } from '#toolkit/__utils__/mocks.js'

/**
 * Mock for the asynchronous action function, used to simulate its behavior during tests.
 */
export const actionMock = createAsyncMock()

/**
 * Mock for the delay function, used to simulate delays during tests.
 */
export const delay = jest.fn<typeof import('../src/action.js').delay>()

/**
 * Default export for the action run mock
 *
 * Currently set to the default export version.
 */
export const actionRunMock = actionRunMockNamed

/**
 * Combined export for the action module mock, including the mocked Action class and utility functions.
 */
export const action = {
	...actionRunMock(),
	main: jest.fn<typeof import('../src/action.js').main>(),
	delay,
}

/**
 * Mock for the configuration module, used to replace the actual Action class with a controlled mock during tests.
 *
 * Simulates a default export of the Action class.
 *
 * @returns An object containing the mocked Action class.
 */
export function actionRunMockDefault() {
	return {
		default: class Action {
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
}

/**
 * Mock for the configuration module, used to replace the actual Action class with a controlled mock during tests.
 *
 * Simulates a named export of the Action class.
 *
 * @returns An object containing the mocked Action class.
 */
export function actionRunMockNamed() {
	return {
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
}
