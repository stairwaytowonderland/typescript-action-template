/**
 * GitHub API related helper functions and types for the toolkit.
 *
 * Provides helper functions and types to interact with the GitHub API.
 *
 * @packageDocumentation
 */

import * as core from '@actions/core'
import * as github from '@actions/github'
import type { operations } from '@octokit/openapi-types'
import type { RestEndpointMethodTypes } from '@octokit/plugin-rest-endpoint-methods'
import type { GitHubContext, OctokitClient } from './types.js'

/* ========================================================
 * Utility functions for GitHub API interactions
 ======================================================= */
/**
 * Checks if the provided Octokit client is authenticated for the given repository action.
 *
 * @param octokit The Octokit client to check authentication for.
 * @param failOnError Whether to throw an error if authentication fails. Defaults to false.
 * @returns A promise that resolves to true if authenticated, false otherwise.
 * @throws Error if authentication fails and `failOnError` is set to true.
 */
export async function isOctokitAuthenticated(octokit: OctokitClient, failOnError = false): Promise<boolean> {
	try {
		const { data, status } = await octokit.rest.rateLimit.get()
		const result = status === 200 && data?.rate?.limit !== undefined
		if (result) core.debug('Octokit successfully authenticated with the GitHub API.')
		return result
	} catch (err: unknown) {
		const msg = (err as Error).message
		const status = (err as Error & { status?: number }).status
		const causeMsg = `${JSON.stringify({ status, msg }, null, 2)}`
		const statusMsg = 'Octokit failed to authenticate with the GitHub API' as string
		;(err as Error).message = causeMsg
		if (failOnError) throw new Error(statusMsg, { cause: err })
		core.debug(statusMsg)
		return false
	}
}
/**
 * Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs.
 *
 * If the environment is set to 'test', the function will skip live GitHub API authentication and return a mock Octokit client.
 *
 * @param token Optional GitHub token to use for authentication. If not provided, it will be read from the action inputs.
 * @returns A promise that resolves to an authenticated Octokit client instance, or undefined if authentication fails.
 */
export async function getAuth(token?: string): Promise<OctokitClient | undefined> {
	if (!token?.trim()) {
		const noTokenMsg = 'GitHub token is empty or missing'
		if (token !== undefined) core.warning(noTokenMsg)
		return undefined
	}
	const octokit: OctokitClient = github.getOctokit(token)
	const isAuthenticated = await isOctokitAuthenticated(octokit, true)
	if (!isAuthenticated) return undefined
	return octokit
}
/* ==================================================
 * GitHub context payload utility functions.
 ================================================== */
/**
 * Get the issue object from the GitHub context payload.
 *
 * @param context The GitHub context object containing the payload for the current action.
 * @returns The issue object from the GitHub context payload, or undefined if not present.
 */
export const getIssueFromContext = (context: GitHubContext = github.context) => context.payload.issue
/**
 * Get the pull request object from the GitHub context payload.
 *
 * @param context The GitHub context object containing the payload for the current action.
 * @returns The pull request object from the GitHub context payload, or undefined if not present.
 */
export const getPrFromContext = (context: GitHubContext = github.context) => context.payload.pull_request

/* ========================================================
 * REST API related types and functions
 * Provides types and functions for interacting with
 * the GitHub REST API.
 ======================================================= */
/**
 * Represents a single (simple) search result item from the GitHub API.
 *
 * > [!NOTE]
 * >
 * > Not all fields from the GitHub API search result item are included; only the essential ones are represented,
 * > e.g. node ID, number, labels, title, URLs, and creation date.
 */
export type SearchItem = {
	/** The unique node ID of the search result item. */
	node_id: string
	/** The issue or pull request number. */
	number: number
	/** The labels associated with the issue or pull request. */
	labels: {
		/** The name of the label. */
		name: string
	}[]
	/** The title of the issue or pull request. */
	title: string
	/** The URL of the issue or pull request on GitHub. */
	html_url: string
	/** The URL of the repository containing the issue or pull request. */
	repository_url: string
	/** The date and time when the issue or pull request was created. */
	created_at: Date
}
/**
 * Executes a search query against the specified GitHub REST API search endpoint.
 *
 * The `opts` parameter contains the search query options:
 *
 * ```ts
 * opts: {
 *   q: string,
 *   sort?: "indexed" | undefined,
 *   order?: "asc" | "desc" | undefined,
 *   per_page?: number | undefined,
 *   page?: number | undefined
 * }
 * ```
 *
 * @remarks
 * **See also:** https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10
 *
 * @param endpoint The name of the search endpoint to use (e.g., 'issuesAndPullRequests').
 * @param opts The search query parameters used to find issues and pull requests. (e.g., `{ q: 'repo:owner/repo is:issue' }`)
 * @param octokit The Octokit client instance used to interact with the GitHub REST API.
 * @returns A promise that resolves to an array of search result items matching the query.
 */
export const octokitRestSearch = async (
	endpoint: keyof typeof octokit.rest.search,
	opts: operations['search/code']['parameters']['query'],
	octokit: OctokitClient
): Promise<RestEndpointMethodTypes['search'][typeof endpoint]['response']['data']['items']> => {
	core.debug(`Executing global search query: \x1b[37;7m${opts.q}\x1b[0m`)
	core.debug(`Search web url: \x1b[4mhttps://github.com/issues/search?q=${encodeURIComponent(opts.q)}\x1b[0m`)
	return await octokit.paginate(octokit.rest.search[endpoint], {
		...opts,
		q: opts.q,
		per_page: opts.per_page ?? 100,
	})
}
