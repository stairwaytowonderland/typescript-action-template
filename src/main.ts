/**
 * Main entry for the GitHub Action.
 *
 * This file contains the main entry for the GitHub Action,
 * which gathers inputs and invokes the run function.
 *
 * @packageDocumentation
 * @category Main Logic
 */

import * as core from '@actions/core'
import { context } from '@actions/github'
import { Action, Inputs } from './action.js'

/**
 * Retrieves the sanitized action inputs as an instance of the Inputs class.
 *
 * @returns An instance of the Inputs class containing the sanitized action inputs.
 */
export function getInputs(): Inputs {
	return new Inputs()
}

/**
 * Runs the main logic for the GitHub Action.
 *
 * Gathers inputs and invokes the run function.
 *
 * @returns Resolves when the action is complete.
 */
export const run = async (): Promise<void> => {
	try {
		core.debug('Starting your GitHub action...')
		const inputs = getInputs()
		const action = new Action(context, inputs)
		await action.run()

		core.debug('Your GitHub action completed successfully!')
		// process.exit(0)
	} catch (error) {
		if (error instanceof Error) {
			const message = error.cause ? `${error.message}: ${error.cause}` : `${error.message}`
			core.setFailed(message)
		} else {
			core.setFailed(String(error))
		}
		// process.exit(1)
	}
}

// Export the run function as the default export for external usage
export default run
