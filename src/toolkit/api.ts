/**
 * GitHub API related helper functions and types for the toolkit.
 *
 * Provides helper functions and types to interact with the GitHub API.
 *
 * @packageDocumentation
 * @module #toolkit/api
 * @category #toolkit
 */

import * as core from '@actions/core'
import * as github from '@actions/github'
import type { RequestParameters } from '@octokit/types'
import type { RestEndpointMethodTypes } from '@octokit/plugin-rest-endpoint-methods'
import type { KnownKeys, UnionMap } from './types.js'
import type { GitHubContext } from './action.js'

/**
 * Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library.
 */
export type OctokitClient = ReturnType<typeof github.getOctokit>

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
 * @example
 * ```ts
 * const issue = getIssueFromContext() // Retrieves the issue object from the context
 * ```
 *
 * @param context The GitHub context object containing the payload for the current action.
 * @returns The issue object from the GitHub context payload, or undefined if not present.
 */
export const getIssueFromContext = (context: GitHubContext = github.context) => context.payload.issue
/**
 * Get the pull request object from the GitHub context payload.
 *
 * @example
 * ```ts
 * const pr = getPrFromContext() // Retrieves the pull request object from the context
 * ```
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
export type SearchItemSimple = {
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
 * Represents the available search endpoints in the GitHub REST API.
 *
 * > [!NOTE]
 * >
 * > Leverages `@octokit/plugin-rest-endpoint-methods`:
 * >
 * > ```ts
 * > import type { RestEndpointMethodTypes } from '@octokit/plugin-rest-endpoint-methods'
 * > ```
 */
export type SearchEndpoint = keyof RestEndpointMethodTypes['search']
/**
 * Represents the raw search parameters for a specific search endpoint, excluding common request parameters.
 *
 * @remarks
 * **See also:**
 *
 * - {@link SearchEndpoint}
 * - {@link KnownKeys}
 */
export type RawSearchParams<E extends SearchEndpoint> = E extends unknown
	? Omit<KnownKeys<RestEndpointMethodTypes['search'][E]['parameters']>, keyof KnownKeys<RequestParameters>>
	: never
/**
 * Similar to `RawSearchParams`, but explicitly omits deprecated properties from the search parameters.
 *
 * @remarks
 * **See also:**
 *
 * - {@link SearchEndpoint}
 * - {@link KnownKeys}
 */
export type RawSearchParamsClean<E extends SearchEndpoint> = Omit<
	KnownKeys<RestEndpointMethodTypes['search'][E]['parameters']>,
	keyof KnownKeys<RequestParameters>
>
/**
 * Combines the raw search parameters for all search endpoints into a single type.
 *
 * @remarks
 * **See also:**
 *
 * - {@link RawSearchParams}
 * - {@link SearchEndpoint}
 * - {@link UnionMap}
 */
export type CombinedSearchParams = UnionMap<RawSearchParams<SearchEndpoint>>
/**
 * Similar to `CombinedSearchParams`, but uses `RawSearchParamsClean` to exclude deprecated properties.
 *
 * @remarks
 * **See also:**
 *
 * - {@link RawSearchParamsClean}
 * - {@link SearchEndpoint}
 * - {@link UnionMap}
 * - {@link CombinedSearchParams}
 */
export type CombinedSearchParamsClean = UnionMap<RawSearchParamsClean<SearchEndpoint>>
/**
 * Query parameters accepted across GitHub search endpoints.
 */
export interface SearchParamsMap extends CombinedSearchParams {
	/** The search query string. */
	q: string
}
/**
 * Represents the search parameters for a specific search endpoint.
 *
 * @remarks
 * See {@link SearchParamsMap} for the available query parameters.
 *
 * **See also:**
 *
 * - {@link SearchEndpoint}
 * - {@link RawSearchParams}
 */
export type SearchParams<E extends SearchEndpoint> = Pick<
	SearchParamsMap,
	Extract<keyof SearchParamsMap, keyof RawSearchParams<E>>
> &
	RawSearchParams<E>
/**
 * Represents the raw search item attributes for a specific search endpoint.
 *
 * @remarks
 * **See also:**
 *
 * - {@link SearchEndpoint}
 * - {@link KnownKeys}
 */
export type RawSearchItem<E extends SearchEndpoint> = KnownKeys<
	RestEndpointMethodTypes['search'][E]['response']['data']['items'][number]
>
/**
 * Response item attributes returned across GitHub search endpoints.
 *
 * @remarks
 * **See also:**
 *
 * - {@link SearchEndpoint}
 * - {@link RawSearchItem}
 * - {@link UnionMap}
 *
 */
export interface SearchItemMap extends UnionMap<RawSearchItem<SearchEndpoint>> {} // eslint-disable-line @typescript-eslint/no-empty-object-type
/**
 * Represents a search result item for a specific search endpoint.
 * See {@link SearchItemMap} for the derived result item attributes.
 *
 * @remarks
 * **See also:** {@link RawSearchItem}
 *
 * **See also:**
 *
 * - {@link SearchEndpoint}
 * - {@link RawSearchItem}
 * - {@link SearchItemMap}
 */
export type SearchItem<E extends SearchEndpoint> = Pick<
	SearchItemMap,
	Extract<keyof SearchItemMap, keyof RawSearchItem<E>>
> &
	RawSearchItem<E>
/**
 * Executes a search query against the specified GitHub REST API search endpoint.
 *
 * The `params` parameter contains the search query options:
 *
 * ```ts
 * params: {
 *   q: string,
 *   sort?: "indexed" | undefined, // deprecated, use the default sorting order instead
 *   order?: "asc" | "desc" | undefined, // deprecated, use the default sorting order instead
 *   per_page?: number | undefined,
 *   page?: number | undefined
 * }
 * ```
 *
 * @remarks
 * **See also:**
 *
 * - {@link SearchEndpoint} for the available search endpoints.
 * - {@link SearchParamsMap} for the available query parameters.
 * - https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10
 *
 * @param endpoint The name of the search endpoint to use (e.g. 'issuesAndPullRequests').
 * @param params The search query parameters used to find issues and pull requests. (e.g. `{ q: 'repo:owner/repo is:issue' }`)
 * @param octokit The Octokit client instance used to interact with the GitHub REST API.
 * @returns A promise that resolves to an array of search result items matching the query.
 */
export async function octokitRestSearch<E extends SearchEndpoint>(
	endpoint: E,
	params: SearchParams<E>,
	octokit: OctokitClient
): Promise<SearchItem<E>[]> {
	return (await octokit.paginate(
		octokit.rest.search[endpoint] as never,
		{
			...params,
			per_page: params.per_page ?? 100,
		} as never
	)) as SearchItem<E>[]
}

/* ========================================================
 * DEBUG
 ======================================================= */
/*
 * Raw query type for GitHub code search API
 */
// type _RawQuery = import('@octokit/openapi-types').operations['search/code']['parameters']['query']
