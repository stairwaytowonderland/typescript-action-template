/// <reference types="node" />
/// <reference types="jest" />

/**
 * Unit tests for the utility functions, src/utils.ts
 */

// Import custom types and utilities from the project
import { sleep } from '../src/utils.js'

describe('Utilities', () => {
	describe('sleep', () => {
		test('should resolve after the specified time', async () => {
			const input = parseInt('500', 10)
			const start = new Date()
			await sleep(input)
			const end = new Date()
			const delta = Math.abs(end.getTime() - start.getTime())
			expect(delta).toBeGreaterThanOrEqual(input - 50)
		})
		test('should reject for invalid milliseconds', async () => {
			const input = parseInt('foo', 10)
			expect(isNaN(input)).toBe(true)
			await expect(sleep(input)).rejects.toThrow('milliseconds is not a number')
		})
	})
})
