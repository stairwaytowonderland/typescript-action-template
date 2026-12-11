/**
 * Main entry for the GitHub Action.
 *
 * This file contains the main entry for the GitHub Action,
 * which gathers inputs and invokes the run function.
 *
 * @example
 * ```ts
 * import { run } from './main.js'
 * run()
 * ```
 *
 * @packageDocumentation
 * @category Application Logic
 */

import * as core from '@actions/core'
import { context } from '@actions/github'
import { Action, Inputs } from './action.js'

/**
 * Retrieves the sanitized action inputs as an instance of the Inputs class.
 *
 * @returns An instance of the Inputs class containing the sanitized action inputs.
 */
export function getInputs() {
	/* Define additional sensitive keys if needed */
	const sensitiveKeys: string[] = [] // [...Inputs.DEFAULT_SENSITIVE_KEYS]
	/*
	 * Gather inputs as an instance of the Inputs class.
	 */
	const inputs = new Inputs(sensitiveKeys)
	return inputs
}

/**
 * Runs the main logic for the GitHub Action.
 *
 * Gathers inputs and invokes the run function.
 *
 * @returns Resolves when the action is complete.
 */
export const run = async (): ReturnType<Action['run']> => {
	let result
	try {
		core.debug('Starting your GitHub action...')
		const inputs = getInputs()
		const action = new Action(context, inputs)
		result = await action.run()

		core.debug('Your GitHub action completed successfully!')
	} catch (error) {
		if (error instanceof Error) {
			const message = error.cause ? `${error.message}: ${error.cause}` : `${error.message}`
			core.setFailed(message)
		} else {
			core.setFailed(String(error))
		}

		core.debug('Your GitHub action failed.')

		// Set the exit code to indicate a command failure
		process.exitCode = 1
	} finally {
		core.debug(`Action run has finished (${process.exitCode ?? 0}).`)
	}

	return result
}

/*
 * Export the run function as the default export for external usage
 */
export default run
