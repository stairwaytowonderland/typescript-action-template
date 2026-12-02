/**
 * Action logic
 *
 * Contains the main logic for the GitHub Action
 *
 * @packageDocumentation
 * @category Main Logic
 */

import * as core from '@actions/core'
import type { ActionRun, ActionConfig, GitHubContext, SimpleRepository } from '#toolkit'
import { ActionRepository, ActionInputs } from '#toolkit'
import { getAuth, type OctokitClient } from '#toolkit'
import { sleep } from './utils.js'

// * STEP 1: Retrieve raw inputs from the GitHub Action
/**
 * Represents the sanitized action inputs.
 *
 * Converts the input labels from kebab-case to camelCase and returns an object containing the corresponding input values.
 */
export class Inputs extends ActionInputs {
	// * STEP 1a: Define individual action inputs as class properties
	/** The number of milliseconds to wait as a string input. */
	milliseconds: string

	/**
	 * Constructs an instance of the Inputs class with sanitized action inputs.
	 *
	 * @param inputs The raw action inputs to be sanitized and stored.
	 */
	constructor(inputs?: Partial<Inputs>, sensitiveKeys: string[] = ['token']) {
		// Initialize the base ActionInputs class with sanitized token and dryRun values
		super(
			{
				// * STEP 1b: Uncomment the following if using a 'token' input
				/* token: inputs?.token || core.getInput('github-token', { required: true }), */
				dryRun: inputs?.dryRun || core.getBooleanInput('dry-run'),
			},
			// * STEP 1c: List of sensitive action inputs to be sanitized
			sensitiveKeys
		)

		// * STEP 1d: Initialize additional action inputs
		this.milliseconds = inputs?.milliseconds || core.getInput('milliseconds')
	}
}

// * STEP 2: Implement the main action logic using the defined configuration and inputs
/**
 * Waits for the specified number of milliseconds as defined in the action's inputs.
 *
 * @param action The instance of the Action class containing the configuration and inputs.
 * @returns Resolves with a string indicating the result of the action.
 */
export const main = async (
	action: Action,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	octokit?: OctokitClient
): Promise<string | void> => {
	// Main logic for the action begins here ...
	const ms: number = parseInt(action.inputs?.milliseconds)

	// Consider gathering action information into a single object
	// for reporting purposes
	const actionInfo: ActionInfo = {
		milliseconds: ms,
		...(action as ActionConfig),
	}

	core.debug(`Waiting ${actionInfo.milliseconds} milliseconds ...`)

	const result = await delay(actionInfo.milliseconds)

	core.debug(`Result after waiting: ${result}`)

	core.setOutput('time', new Date().toTimeString())

	return result
}

// * STEP 3: Define additional helper functions for the action

/**
 * Waits for a number of milliseconds.
 *
 * @param milliseconds The number of milliseconds to wait.
 * @returns Resolves with 'done!' after the wait is over.
 */
export async function delay(milliseconds: number): Promise<string> {
	return (await sleep(milliseconds, 'done!').then((msg) => msg)) as string
}

// * STEP 4: Define an optional flat configuration interface for persisting action information
/**
 * Represents a flat configuration for the GitHub Action.
 *
 * Customize this interface to include any additional configuration options required for your action.
 */
interface ActionInfo extends NonNullable<Inputs['safeInputs']> {
	/** The number of milliseconds to wait during the action execution. */
	milliseconds: number
}

// * STEP 5: Define the main action class
// * =======================================================
// * The main action configuration class doesn't need to be modified,
// * as it's the base configuration class for setting up the GitHub Action.
/**
 * Main action class for the GitHub Action.
 *
 * Provides the main configuration and execution logic for the GitHub Action.
 */
export class Action implements ActionConfig, ActionRun {
	/** The GitHub context object. */
	context: GitHubContext
	/** The action inputs provided to the GitHub Action. */
	inputs: Inputs
	/** Indicates if the action should run in dry-run mode. */
	dryRun: boolean = false

	/**
	 * Executes the main logic of the GitHub Action.
	 *
	 * Runs the main function of the action with the current configuration.
	 *
	 * @returns A promise that resolves when the action has completed its run.
	 */
	async run(): Promise<unknown> {
		// Shows a warning if no token is provided but there should be (indicated by Inputs having a token key)
		// const octokit = this.inputs?.token === '' ? await getAuth(this.inputs?.token as string) : undefined
		const octokit = await getAuth(this.inputs?.token)

		if (this.inputs?.token === '' && !octokit) {
			const authFailedMsg = 'Failed to obtain an authenticated Octokit instance.'
			core.setFailed(authFailedMsg)
			return
		}
		return main(this, octokit as OctokitClient)
	}

	/**
	 * Creates a new instance of the Action class.
	 *
	 * @param context The GitHub context object.
	 * @param inputs Optional action inputs.
	 * @param dryRun Optional flag indicating if the action should run in dry-run mode.
	 */
	constructor(context: GitHubContext, inputs: Inputs, dryRun?: boolean) {
		this.context = context
		this.inputs = inputs
		this.dryRun = dryRun ?? this.inputs?.dryRun
		core.debug(`Initializing Action with dryRun: ${this.dryRun}`)
	}

	/**
	 * Returns the actor (user) who triggered the GitHub Action.
	 */
	get actor(): string {
		return this.context.actor
	}

	/**
	 * Returns the repository associated with the GitHub Action.
	 */
	get repo(): SimpleRepository {
		return new ActionRepository(this.context.repo) as SimpleRepository
	}
}

// * Export the main action function as the default export.
export default main
