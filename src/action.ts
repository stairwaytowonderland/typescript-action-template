/**
 * Action logic
 *
 * Contains the main logic for the GitHub Action
 *
 * @packageDocumentation
 * @category Main Logic
 */

import * as core from '@actions/core'
import type { ActionRun, ActionConfig, GitHubContext, SimpleRepository, FlatAction } from '#toolkit'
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
	// Add public override behavior for the default sensitive keys if desired
	// static override DEFAULT_SENSITIVE_KEYS: string[] = ['token']

	// * STEP 1a: Define sensitive inputs (if applicable)
	// ------------------------------------------------------------
	// Uncomment the following if using a 'token' input
	// token: string = core.getInput('github-token', { required: true })
	// ------------------------------------------------------------

	// * STEP 1b: Override default action inputs
	// ------------------------------------------------------------
	/** Indicates if the action should run in dry-run mode. */
	dryRun: boolean = core.getBooleanInput('dry-run')
	// ------------------------------------------------------------

	// * STEP 1c: Define additional action inputs as class properties
	// ------------------------------------------------------------
	/** The number of milliseconds to wait as a string input. */
	milliseconds: number = parseInt(core.getInput('milliseconds'))
	// ------------------------------------------------------------
}

// * STEP 2: Implement the main action logic using the defined configuration and inputs
/**
 * Waits for the specified number of milliseconds as defined in the action's inputs.
 *
 * @remarks
 * **See also:** {@link OctokitClient}
 *
 * @param action The instance of the Action class containing the configuration and inputs.
 * @param info The object containing information about the current action run, including inputs and results.
 * @param octokit Optional Octokit client for interacting with the GitHub API.
 * @returns Resolves with a string indicating the result of the action.
 */
export const main = async (action: Action, info: ActionInfo, octokit?: OctokitClient): Promise<string | void> => {
	// Main logic for the action begins here ...
	const ms: number = action.inputs?.milliseconds ?? 0

	if (octokit) {
		const response = await octokit?.paginate(octokit?.rest.issues.listForRepo, {
			owner: action.repo.owner as string,
			repo: action.repo.repo as string,
		})
		const issues = response ?? []
		core.debug(`Found ${issues.length} issues in the repository.`)
		info.issues = issues.length
	}

	core.debug(`Waiting ${info.milliseconds} milliseconds ...`)
	const result = await wait(ms)
	info.result = result
	core.debug(`Result after waiting: ${result}`)

	const endTime = new Date().toTimeString()
	core.setOutput('time', endTime)
	info.time = endTime

	writeJobSummary(info, action.context)

	return result
}

/**
 * Writes the job summary to the GitHub Actions summary.
 *
 * @param info The summary object containing action inputs and results.
 * @param context The GitHub context for the current action run.
 */
function writeJobSummary(info: ActionInfo, context: GitHubContext): void {
	core.debug(`Writing job summary with action info: ${JSON.stringify(info, null, 2)}`)

	core.summary.addRaw(`### Basic Info\n\n`)
	core.summary.addRaw(`| Property | Value |\n|----------|-------|\n`)
	core.summary.addRaw(`| Trigger | ${context.eventName} |\n`)
	core.summary.addRaw(`| Triggered by | @${info.actor} |\n`)

	core.summary.addRaw(`\n### Inputs\n\n`)
	core.summary.addRaw(`| Property | Value |\n|----------|-------|\n`)
	core.summary.addRaw(`| dry-run | ${info.dryRun} |\n`)
	core.summary.addRaw(`| milliseconds | ${info.milliseconds} |\n`)

	core.summary.addRaw(`\n### Results\n`)
	core.summary.addRaw(`\n**End time:** ${info.time}\n`)
	core.summary.addRaw(`\n**Waited for:** ${info.milliseconds} *milliseconds*.\n`)
	if (info.issues) {
		core.summary.addRaw(`\n**Found:** ${info.issues} *issue(s)* in the repository.\n`)
	}
	core.summary.addRaw(`\n**Return value:** ${info.result}\n`)
	core.summary.write({ overwrite: true })
}

// * STEP 3: Define additional helper functions for the action

/**
 * Waits for a number of milliseconds.
 *
 * @param milliseconds The number of milliseconds to wait.
 * @returns Resolves with 'done!' after the wait is over.
 */
export async function wait(milliseconds: number): Promise<string> {
	// milliseconds = 'foo' as unknown as number
	return (await sleep(milliseconds, 'done!').then((msg) => msg)) as string
}

// * STEP 4: Define an optional flat configuration interface for persisting action information
// Typedoc @property tags are used to document the derived properties of the action info.
// This helps prevent the derived type from having undocumented properties.
/**
 * Represents a flat configuration for the GitHub Action.
 *
 * Customize this interface to include any additional configuration options required for your action.
 *
 * @interface
 *
 * @remarks
 * **See also:** {@link FlatAction} for the base action configuration.
 *
 * @property {string} dryRun - Indicates if the action should run in dry-run mode.
 * @property {string} actor - The actor (user) who triggered the GitHub Action.
 * @property {string} owner - The owner of the repository.
 * @property {string} repo - The name of the repository.
 * @property {string} fullName - The full name of the repository (e.g., "owner/repo").
 */
export type ActionInfo = FlatAction & {
	// * Track the inputs
	/** The number of milliseconds to wait during the action execution. */
	milliseconds?: number

	// * Track additional results of the action execution
	/** The return value of the action execution. */
	result?: string
	/** The time at which the action execution completed. */
	time?: string
	/** The list of issues found in the repository. */
	issues?: number
}

// * STEP 5: Define the main action class and internal interfaces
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
	inputs?: Inputs
	/** Indicates if the action should run in dry-run mode. */
	dryRun: boolean = false

	/**
	 * Executes the main logic of the GitHub Action.
	 *
	 * Runs the main function of the action with the current configuration.
	 *
	 * @returns A promise that resolves when the action has completed its run.
	 */
	async run(): ReturnType<typeof main> {
		const octokit = (await getAuth(this.inputs?.token)) as OctokitClient

		if (this.inputs?.token === '' && !octokit) {
			const authFailedMsg = 'Failed to obtain an authenticated Octokit instance.'
			throw new Error(authFailedMsg)
			// core.setFailed(authFailedMsg)
			// return
		}

		const actionInfo = {
			...(({ context: _, inputs: __, ...config }) => config)(this), // eslint-disable-line @typescript-eslint/no-unused-vars
			...this.inputs?.safeInputs(),
			...this.repo,
			actor: this.actor,
		}

		return main(this, actionInfo as ActionInfo, octokit) as ReturnType<typeof main>
	}

	/**
	 * Creates a new instance of the Action class.
	 *
	 * @param context The GitHub context object.
	 * @param inputs Optional action inputs.
	 * @param dryRun Optional flag indicating if the action should run in dry-run mode.
	 */
	constructor(context: GitHubContext, inputs?: Inputs, dryRun?: boolean) {
		this.context = context
		this.inputs = inputs
		this.dryRun = dryRun ?? this.inputs?.dryRun ?? false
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
