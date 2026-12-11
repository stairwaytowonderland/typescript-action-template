/// <reference types="jest" />

/* Import Jest testing utilities */
import { jest } from '@jest/globals'

/* Import mocked GitHub module from fixtures */
import * as github from './__fixtures__/github.js'
import { MockActionInputs } from './__fixtures__/action.js'

/*
 * Import the source to be tested
 */

import { ActionRepository, type SimpleRepository, type GitHubContext } from './action.js'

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

describe('Action Setup', () => {
	describe('ActionInputs', () => {
		beforeEach(() => {
			MockActionInputs.DEFAULT_SENSITIVE_KEYS = ['token']
		})

		test('initializes with sensitive keys only', () => {
			const inputs = new MockActionInputs(['token'])
			expect(inputs).toBeInstanceOf(MockActionInputs)
		})

		test('initializes with inputs and sensitive keys', () => {
			const inputs = new MockActionInputs({ token: 'mock-token' }, ['token'])
			expect(inputs).toBeInstanceOf(MockActionInputs)
		})

		test('returns a JSON string representation of safe inputs', () => {
			const inputs = new MockActionInputs({
				token: 'mock-token',
				dryRun: true,
			})

			expect(JSON.parse(inputs.toString())).toEqual({
				dryRun: true,
			})
		})

		describe('getSensitiveKeys instance method', () => {
			test('returns the list of sensitive keys', () => {
				const inputs = new MockActionInputs({ token: 'mock-token' }, ['token'])
				expect(inputs.getSensitiveKeys()).toEqual(['token'])
			})
		})

		describe('safe static method', () => {
			test('returns an empty object if input is undefined', () => {
				const safeInputs = MockActionInputs.safe(undefined, 'token')
				expect(safeInputs).toEqual({})
			})

			test('initializes without input values', () => {
				const inputs = new MockActionInputs()
				expect(inputs).toBeInstanceOf(MockActionInputs)
			})

			test('returns a shallow copy if no keys are specified', () => {
				const inputs = new MockActionInputs({ token: 'mock-token', dryRun: true })
				const safeInputs = MockActionInputs.safe(inputs)
				expect(safeInputs).toEqual(inputs)
			})
		})

		describe('safeInputs instance method', () => {
			test('returns default safe inputs', () => {
				const inputs = new MockActionInputs()
				const safeInputs = inputs.safeInputs()
				expect(safeInputs).toEqual({ dryRun: false })
			})

			test('contains inputs with specified keys removed', () => {
				const inputs = new MockActionInputs({ token: 'mock-token', dryRun: true })
				const safeInputs = inputs.safeInputs()
				expect(safeInputs).toEqual({ dryRun: true })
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
			expect(new ActionRepository({} as SimpleRepository).owner).toBeUndefined()
			expect(new ActionRepository({ repo: '/' } as SimpleRepository).owner).toBeUndefined()
			expect(new ActionRepository({ repo: '/' } as SimpleRepository).repo).toBeUndefined()
		})

		test('normalizes a full repo string when owner is omitted', () => {
			const repo = new ActionRepository({ repo: 'stairwaytowonderland/add-to-project' } as SimpleRepository)
			expect(repo).toEqual({
				owner: 'stairwaytowonderland',
				repo: 'add-to-project',
			})
			expect(repo.fullName).toBe('stairwaytowonderland/add-to-project')
		})

		test('normalizes owner-only repo input without duplicating the owner', async () => {
			const repo = new ActionRepository({ repo: 'stairwaytowonderland/' } as SimpleRepository) as SimpleRepository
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
