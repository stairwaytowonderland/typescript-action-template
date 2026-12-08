/**
 * Mock implementation for the ActionInputs class.
 */

import { ActionInputs } from '../action.js'

export class MockActionInputs extends ActionInputs {
	static override DEFAULT_SENSITIVE_KEYS: string[] = ['token']
}
