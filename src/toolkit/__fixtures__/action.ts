import { ActionInputs } from '../action.js'

export class Inputs extends ActionInputs {
	constructor(inputs?: Record<string, unknown>, sensitiveKeys?: string[]) {
		super(inputs, sensitiveKeys)
	}
}
