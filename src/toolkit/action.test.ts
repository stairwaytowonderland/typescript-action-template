/// <reference types="jest" />

// Import mocked GitHub module from fixtures
import * as github from './__fixtures__/github.js'
import { Inputs } from './__fixtures__/action.js'

/**
 * Import the source to be tested
 */

// Import types
import type { SimpleRepository, GitHubContext } from './action.js'
// Import functions and classes
import { ActionRepository, getSafeInputs } from './action.js'

describe('Action Setup', () => {
	describe('ActionInputs', () => {
		describe('getSafeInputs', () => {
			test('returns an empty object if input is undefined', () => {
				const safeInputs = getSafeInputs(undefined, 'token')
				expect(safeInputs).toEqual({})
			})
		})

		describe('safeInputs (getter)', () => {
			test('returns default safe inputs', () => {
				const inputs = new Inputs()
				const safeInputs = inputs.safeInputs
				expect(safeInputs).toEqual({ dryRun: false })
			})

			test('contains inputs with specified keys removed', () => {
				const inputs = new Inputs({ token: 'mock-token', dryRun: true, milliseconds: '1000' }, ['token'])
				const safeInputs = inputs.safeInputs
				expect(safeInputs).toEqual({ dryRun: true, milliseconds: '1000' })
			})
		})
	})

	describe('ActionRepository', () => {
		test('parses repository information from a string', () => {
			const repo = new ActionRepository('owner/repo')
			expect(repo).toEqual({
				owner: 'owner',
				repo: 'repo',
			})
			expect(repo.fullName).toBe('owner/repo')
		})

		test('uses explicit owner argument when provided', () => {
			const repo = new ActionRepository('repo', 'explicit-owner')
			expect(repo).toEqual({
				owner: 'explicit-owner',
				repo: 'repo',
			})
			expect(repo.fullName).toBe('explicit-owner/repo')
		})

		test('handles repo names without an explicit owner', () => {
			const repo = new ActionRepository('repo')
			expect(repo).toEqual({
				owner: undefined,
				repo: 'repo',
			})
			expect(repo.fullName).toBeUndefined()
		})

		test('treats empty and slash-only inputs as unset', () => {
			expect(new ActionRepository('').owner).toBeUndefined()
			expect(new ActionRepository('').repo).toBeUndefined()
			expect(new ActionRepository('/').owner).toBeUndefined()
			expect(new ActionRepository('/').repo).toBeUndefined()
			expect(new ActionRepository({}).owner).toBeUndefined()
			expect(new ActionRepository({ repo: '/' }).owner).toBeUndefined()
			expect(new ActionRepository({ repo: '/' }).repo).toBeUndefined()
		})

		test('normalizes a full repo string when owner is omitted', () => {
			const repo = new ActionRepository({ repo: 'stairwaytowonderland/add-to-project' })
			expect(repo).toEqual({
				owner: 'stairwaytowonderland',
				repo: 'add-to-project',
			})
			expect(repo.fullName).toBe('stairwaytowonderland/add-to-project')
		})

		test('normalizes owner-only repo input without duplicating the owner', async () => {
			const repo = new ActionRepository({ repo: 'stairwaytowonderland/' }) as SimpleRepository
			expect(repo).toEqual({
				owner: 'stairwaytowonderland',
				repo: undefined,
			})
		})

		test('treats a trailing slash string as owner-only', () => {
			const repo = new ActionRepository('octocat/')
			expect(repo).toEqual({
				owner: 'octocat',
				repo: undefined,
			})
			expect(repo.fullName).toBeUndefined()
		})

		test('parses repository information from an API URL', () => {
			const repo = new ActionRepository().fromApiUrl('https://api.github.com/repos/owner/repo')
			expect(repo).toEqual({
				owner: 'owner',
				repo: 'repo',
			})
			expect(repo.fullName).toBe('owner/repo')
		})

		test('handles invalid API URL gracefully', () => {
			const repo = new ActionRepository().fromApiUrl('https://api.github.com/repos/owner')
			expect(repo).toEqual({
				owner: undefined,
				repo: undefined,
			})
			expect(repo.fullName).toBeUndefined()
		})

		test('parses repository information from the GitHub context', () => {
			github.context.repo = { owner: 'owner', repo: 'repo' }

			const repo = new ActionRepository().fromContextRepo(github.context as GitHubContext)
			expect(repo).toEqual({
				owner: 'owner',
				repo: 'repo',
			})
			expect(repo.fullName).toBe('owner/repo')
		})
	})
})
