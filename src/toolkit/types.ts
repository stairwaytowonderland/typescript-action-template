/**
 * Toolkit types for the GitHub Action.
 *
 * @packageDocumentation
 */

import type { context as Context, getOctokit } from '@actions/github'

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
 * Identity type that returns the type itself.
 */
export type Identity<T> = T
/**
 * Represents a primitive value in TypeScript.
 *
 * @example
 * const value: Primitive = 'hello'
 * const value2: Primitive = 42
 * const value3: Primitive = true
 * const value4: Primitive = null
 * const value5: Primitive = undefined
 *
 * @example
 * const obj: Record<string, Primitive> = {
 *   key1: 'value',
 *   key2: 123,
 *   key3: true
 * }
 *
 * @remarks
 * > [!NOTE]
 * >
 * > Using `Record<string, Primitive>` (second example) is useful when you
 * > want to restrict values to only primitive types and avoid nested objects or arrays.
 *
 * > [!TIP]
 * >
 * > To ensure that all the values are non-nullable (i.e. none of the values are null or undefined),
 * > instead of `Record<string, Primitive>` (second example), use the following:
 * >
 * > ```ts
 * > Record<string, NonNullable<Primitive>>
 * > ```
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
 * Represents a flat object with string keys and non-nullable primitive values.
 *
 * @remarks
 * **See also:** {@link Primitive}
 */
export type FlatObjectNonNullable = Record<string, NonNullable<Primitive>>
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
/**
 * Extracts only the data properties (non-function properties) from a type, and excludes undefined values.
 *
 * Similar to {@link DataOnly}, but excludes `undefined` from the property types.
 *
 * @remarks
 * **See also:** {@link AnyFunction}
 */
export type DataOnlyNonUndefined<T> = {
	[K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: Exclude<T[K], undefined>
}
/**
 * Extracts only the data properties (non-function properties) from a type, and makes them non-nullable.
 *
 * Similar to {@link DataOnly}, but also ensures that all properties are non-nullable.
 *
 * @remarks
 * **See also:** {@link AnyFunction}
 */
export type DataOnlyNonNullable<T> = {
	[K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: NonNullable<T[K]>
}
/**
 * Extracts the known keys from a type, excluding index signatures.
 */
export type KnownKeys<T> = {
	[K in keyof T as string extends K ? never : number extends K ? never : K]: T[K]
}
/**
 * Extracts the value of a specific key from a union type.
 */
export type ValueOfUnion<T, K extends PropertyKey> = T extends unknown ? (K extends keyof T ? T[K] : never) : never
/**
 * Maps a union type to an object type where each key corresponds to a property of the union members.
 */
export type UnionMap<T> = {
	[K in T extends unknown ? keyof T : never]?: ValueOfUnion<T, K>
}
