/// <reference types="jest" />

/* Import Jest testing utilities */
import { jest } from '@jest/globals'

/* Import mocked GitHub module from fixtures */
import * as core from './__fixtures__/core.js'
import * as github from './__fixtures__/github.js'

/* Import mocked Octokit utilities from the octokit.js module */
import { mockRateLimitGet, mockPaginate } from './__utils__/octokit.js'
/* Import utility function to create a mocked Octokit client */
import { mockOctokit } from './__utils__/mocks.js'

/*
 * Import the source to be tested
 */

import type { GitHubContext } from './action.js'
import {
	getAuth,
	isOctokitAuthenticated,
	octokitRestSearch,
	getIssueFromContext,
	getPrFromContext,
	type SearchItemSimple,
	type OctokitClient,
} from './api.js'

/*
 * Mock process.stdout.write to prevent actual console output during tests
 */
const writeSpy = jest.spyOn(process.stdout, 'write').mockImplementation(() => true)
/* Cleanup after all tests */
// prettier-ignore
afterAll(() => { // codespell:ignore afterall
	/*
	 * Restore the original process.stdout.write implementation after tests
	 */
	writeSpy.mockRestore()
})

describe('Octokit/API', () => {
	const mockToken: string = 'mock-token'

	afterEach(() => {
		/* Clear any previous mocks to ensure a clean state for each test */
		jest.clearAllMocks()
		/* Restore any mocks or spies that were set up during the tests */
		jest.restoreAllMocks()
	})

	describe('isOctokitAuthenticated', () => {
		it('returns true if Octokit is authenticated', async () => {
			const octokit = mockOctokit()
			const isAuthenticated = await isOctokitAuthenticated(octokit)
			expect(isAuthenticated).toBe(true)
		})

		it('returns false if Octokit is not authenticated', async () => {
			const octokit = mockOctokit()
			mockRateLimitGet.mockRejectedValueOnce({
				status: 403,
				message: 'API rate limit exceeded',
			})
			const isAuthenticated = await isOctokitAuthenticated(octokit)
			expect(isAuthenticated).toBe(false)
		})

		it('throws an error if failure occurs and failOnError is true', async () => {
			const octokit = mockOctokit()
			mockRateLimitGet.mockRejectedValueOnce({
				status: 500,
				message: 'Internal Server Error',
			})
			await expect(isOctokitAuthenticated(octokit, true)).rejects.toMatchObject({
				message: 'Octokit failed to authenticate with the GitHub API',
				cause: {
					message: expect.stringContaining('Internal Server Error'),
				},
			})
		})
	})

	describe('getAuth', () => {
		it('returns an authenticated Octokit instance', async () => {
			const authOctokit = await getAuth(mockToken)
			expect(authOctokit).toBeDefined()
		})

		it('should fail if token is missing', async () => {
			const result = await getAuth('')
			expect(result).toBeUndefined()
		})

		it('does not warn if token is undefined', async () => {
			const coreWarningSpy = jest.spyOn(core, 'warning').mockImplementation(() => {})
			const result = await getAuth(undefined)
			expect(coreWarningSpy).not.toHaveBeenCalled()
			expect(result).toBeUndefined()
			coreWarningSpy.mockRestore()
		})

		it('returns undefined if authentication fails', async () => {
			mockRateLimitGet.mockResolvedValueOnce({
				status: 403,
				data: { rate: { limit: 0 } }, // Forces isOctokitAuthenticated to evaluate to false
			})
			const result = await getAuth(mockToken as string)
			expect(result).toBeUndefined()
		})
	})
})

describe('Utilities', () => {
	describe('Context Payload', () => {
		describe('getIssueFromContext', () => {
			it('should return the issue using the default fallback context', () => {
				github.context.payload.issue = { number: 1 }
				const issue = getIssueFromContext()
				expect(issue).toEqual({ number: 1 })
			})

			it('should return the issue from the context payload', () => {
				github.context.payload.issue = { number: 1 }
				const issue = getIssueFromContext(github.context as GitHubContext)
				expect(issue).toEqual({ number: 1 })
			})
		})

		describe('getPrFromContext', () => {
			it('should return the pull request using the default fallback context', () => {
				github.context.payload.pull_request = { number: 2 }
				const pr = getPrFromContext()
				expect(pr).toEqual({ number: 2 })
			})

			it('should return the pull request from the context payload', () => {
				github.context.payload.pull_request = { number: 2 }
				const pr = getPrFromContext(github.context as GitHubContext)
				expect(pr).toEqual({ number: 2 })
			})
		})
	})

	describe('octokitRestSearch', () => {
		it('should return search results for a given query', async () => {
			mockPaginate.mockResolvedValueOnce([
				{
					node_id: '12345',
					number: 1,
					labels: [{ name: 'bug' }],
					title: 'Issue 1',
					html_url: 'https://github.com/owner/repo/issues/1',
					repository_url: 'https://api.github.com/repos/owner/repo',
					created_at: new Date(),
				},
			])

			const octokit = {
				...mockOctokit(),
				paginate: mockPaginate,
			} as unknown as OctokitClient

			const results = (await octokitRestSearch(
				'issuesAndPullRequests',
				{ q: 'repo:owner/repo is:issue' },
				octokit
			)) as unknown as SearchItemSimple[]

			expect(results).toHaveLength(1)
			expect(results[0].node_id).toBe('12345')
			expect(results[0].number).toBe(1)
			expect(results[0].labels).toEqual([{ name: 'bug' }])
			expect(results[0].title).toBe('Issue 1')
			expect(results[0].html_url).toBe('https://github.com/owner/repo/issues/1')
			expect(results[0].repository_url).toBe('https://api.github.com/repos/owner/repo')
		})
	})
})
