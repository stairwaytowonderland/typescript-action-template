import { jest } from '@jest/globals'

/**
 * Mocked get repository helper function for testing purposes.
 */
export const mockGetRepo = jest.fn<() => Promise<unknown>>().mockResolvedValue({
	status: 200,
	data: {
		id: 123456,
		name: 'mock-repo',
		full_name: 'mock-owner/mock-repo',
	},
})

/**
 * Mocked get rate limit helper function for testing purposes.
 */
export const mockRateLimitGet = jest.fn<() => Promise<unknown>>().mockResolvedValue({
	status: 200,
	data: {
		rate: {
			limit: 5000,
		},
	},
})

/**
 * Mocked search issues and pull requests helper function for testing purposes.
 */
export const mockIssuesAndPullRequests = jest.fn<() => Promise<unknown>>().mockResolvedValue([])

/**
 * Mocked paginate helper function for testing purposes.
 */
export const mockPaginate = jest.fn<() => Promise<unknown>>().mockResolvedValue([])

/**
 * Mocked Octokit instance for testing purposes.
 */
export const mockOctokitInstance = {
	rest: {
		rateLimit: {
			get: mockRateLimitGet,
		},
		repos: {
			get: mockGetRepo,
		},
		search: {
			issuesAndPullRequests: mockIssuesAndPullRequests,
		},
	},
	// If pagination helpers are needed ...
	paginate: mockPaginate,
}
