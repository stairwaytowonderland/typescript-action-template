/// <reference types="node" />
/// <reference types="jest" />

/**
 * Unit tests for the utility functions, src/utils.ts
 */

/* Import Jest testing utilities */
import { jest } from '@jest/globals'

/* Import custom types and utilities from the project */
import { sleep } from '../src/utils.js'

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
