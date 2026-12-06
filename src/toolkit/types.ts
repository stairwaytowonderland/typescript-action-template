/**
 * Toolkit types for the GitHub Action.
 *
 * @packageDocumentation
 * @category Types
 */

import type { context as Context } from '@actions/github'
import type { getOctokit } from '@actions/github'

/**
 * Represents the GitHub context object provided by the `@actions/github` library.
 */
export type GitHubContext = typeof Context

/**
 * Represents the GitHub context object provided by the `@actions/github` library.
 */
export type GitHubRepo = Partial<GitHubContext['repo']>

/**
 * Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library.
 */
export type OctokitClient = ReturnType<typeof getOctokit>

/**
 * Represents a primitive value in TypeScript.
 */
export type Primitive = string | number | boolean | bigint | symbol | null | undefined

/**
 * Represents a flat object with string keys and primitive values.
 *
 * @remarks
 * **See also:** {@link Primitive}
 */
export type FlatObject = Record<string, Primitive>

/**
 * Represents any function type.
 */
export type AnyFunction = (...args: never[]) => unknown

/**
 * Extracts only the data properties (non-function properties) from a type.
 *
 * Use when you want to transform an existing type (like a class instance)
 * into a new type containing only its non-function properties.
 *
 * Using NonNullable ensures that optional function properties
 * (e.g. `onSuccess?: () => void`) are also excluded.
 *
 * @remarks
 * **See also:** {@link AnyFunction}
 */
export type DataOnly<T> = {
	[K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: T[K]
}

/**
 * Extracts only the data properties (non-function properties) from a type and makes them non-optional.
 *
 * Similar to {@link DataOnly}, but also removes optional modifiers from the properties (i.e. makes them required).
 *
 * @remarks
 * **See also:** {@link AnyFunction}
 */
export type DataOnlyAllRequired<T> = {
	[K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]-?: T[K]
}
