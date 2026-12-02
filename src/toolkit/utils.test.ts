/// <reference types="jest" />

/**
 * Import the source to be tested
 */

// Import functions and classes
import { normalizeOptional, kebabToCamel } from './utils.js'

describe('Utilities', () => {
	describe('normalizeOptional', () => {
		test('converts empty string to undefined', () => {
			expect(normalizeOptional('')).toBeUndefined()
			expect(normalizeOptional(undefined)).toBeUndefined()
			expect(normalizeOptional('value')).toBe('value')
		})
	})

	describe('kebabToCamel', () => {
		test('converts kebab-case to camelCase', () => {
			expect(kebabToCamel('kebab-case-string')).toBe('kebabCaseString')
			expect(kebabToCamel('another-example')).toBe('anotherExample')
			expect(kebabToCamel('no-change')).toBe('noChange')
		})
	})
})
