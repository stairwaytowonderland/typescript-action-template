/// <reference types="jest" />

/* Import Jest testing utilities */
import { jest } from '@jest/globals'

/*
 * Import the source to be tested
 */

import { normalizeOptional, kebabToCamel } from './utils.js'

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

describe('Utilities', () => {
	describe('normalizeOptional', () => {
		it('should convert empty string to undefined', () => {
			expect(normalizeOptional('')).toBeUndefined()
			expect(normalizeOptional(undefined)).toBeUndefined()
			expect(normalizeOptional('value')).toBe('value')
		})
	})

	describe('kebabToCamel', () => {
		it('should convert kebab-case to camelCase', () => {
			expect(kebabToCamel('kebab-case-string')).toBe('kebabCaseString')
			expect(kebabToCamel('another-example')).toBe('anotherExample')
			expect(kebabToCamel('no-change')).toBe('noChange')
		})
	})
})
