/**
 * Toolkit types for the GitHub Action.
 *
 * @packageDocumentation
 * @module #toolkit/types
 * @category #toolkit
 */

/**
 * Identity type that returns the type itself.
 *
 * Useful as a default type parameter or as a helper to force TypeScript
 * to expand intersection types for cleaner tooltip previews.
 *
 * @example
 * ```ts
 * type Same = Identity<string>; // string
 *
 * const example: Identity<number> = 42; // Valid
 * ```
 */
export type Identity<T> = T
/**
 * Represents a primitive value in TypeScript.
 *
 * @example
 * ```ts
 * const value: Primitive = 'hello'
 * const value2: Primitive = 42
 * const value3: Primitive = true
 * const value4: Primitive = null
 * const value5: Primitive = undefined
 * ```
 *
 * @example
 * ```ts
 * const obj: Record<string, Primitive> = {
 *   key1: 'value',
 *   key2: 123,
 *   key3: true
 * }
 * ```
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
 * @example
 * ```ts
 * // Allowed: All values are primitives
 * const valid: FlatObject = {
 *   a: "hello",
 *   b: 42,
 *   c: true,
 *   d: null,
 *   e: undefined,
 * };
 *
 * const invalid: FlatObject = {
 *   a: "hello",
 *   nested: { x: 1 }, // Error: Type '{ x: number; }' is not assignable to type 'Primitive'
 *   list: [1, 2, 3],  // Error: Type 'number[]' is not assignable to type 'Primitive'
 *   fn: () => {},     // Error: Type '() => void' is not assignable to type 'Primitive'
 * };
 *
 * // Type Error: Nested object, array, or function is not assignable to 'Primitive'
 * const invalid: FlatObject = {
 *   a: "hello",
 *   nested: { x: 1 }, // Error: Type '{ x: number; }' is not assignable to type 'Primitive'
 *   list: [1, 2, 3],  // Error: Type 'number[]' is not assignable to type 'Primitive'
 *   fn: () => {},     // Error: Type '() => void' is not assignable to type 'Primitive'
 * };
 * ```
 *
 * @remarks
 * **See also:** {@link Primitive}
 */
export type FlatObject = Record<string, Primitive>
/**
 * Represents a flat object with string keys and non-nullable primitive values.
 *
 * Similar to {@link FlatObject}, but ensures that all values are non-nullable.
 *
 * @example
 * ```ts
 * const valid: FlatObjectNonNullable = {
 *   a: "hello",
 *   b: 42,
 *   c: true,
 * };
 *
 * const invalid: FlatObjectNonNullable = {
 *   a: "hello",
 *   b: null,       // Error: Type 'null' is not assignable to type 'NonNullable<Primitive>'
 *   c: undefined,  // Error: Type 'undefined' is not assignable to type 'NonNullable<Primitive>'
 * };
 * ```
 *
 * @remarks
 * **See also:** {@link Primitive}
 */
export type FlatObjectNonNullable = Record<string, NonNullable<Primitive>>
/**
 * Represents any function type.
 *
 * Useful as a type constraint or conditional check without using `any`.
 *
 * @example
 * ```ts
 * const fn1: AnyFunction = () => "hello";            // Valid
 * const fn2: AnyFunction = (a: number, b: string) => a + b.length; // Valid
 *
 * type IsFn<T> = T extends AnyFunction ? true : false;
 * type Check = IsFn<(x: number) => boolean>; // true
 * ```
 */
export type AnyFunction = (...args: never[]) => unknown
/**
 * Extracts only the data properties (non-function properties) from a type.
 *
 * Use when you want to transform an existing type (like a class instance)
 * into a new type containing only its non-function properties.
 *
 * > [!TIP]
 * >
 * > Using NonNullable (e.g. `NonNullable<T[K]>`) ensures that optional function properties
 * (e.g. `onSuccess?: () => void`) are also excluded.
 *
 * @example
 * ```ts
 * interface Mixed {
 *   a: string;
 *   b?: number;
 *   fn: () => void;
 *   onSuccess?: () => void;
 * }
 *
 * type Data = DataOnly<Mixed>;
 * // Result: { a: string; b?: number }
 *
 * const example: Data = { a: "hello", b: 42 }; // Valid
 * ```
 *
 * @remarks
 * **See also:**
 *
 * - {@link AnyFunction}
 * - {@link DataOnlyAllRequired}
 * - {@link DataOnlyNonUndefined}
 * - {@link DataOnlyNonNullable}
 */
export type DataOnly<T> = {
	[K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: T[K]
}
/**
 * Extracts only the data properties (non-function properties) from a type and makes them non-optional.
 *
 * Similar to {@link DataOnly}, but also removes optional modifiers from the properties (i.e. makes them required).
 *
 * @example
 * ```ts
 * interface Mixed {
 *   a: string;
 *   b?: number | undefined;
 *   c?: boolean | null;
 *   fn?: () => void;
 * }
 *
 * type RequiredData = DataOnlyAllRequired<Mixed>;
 * // Result: { a: string; b: number | undefined; c: boolean | null }
 *
 * const example: RequiredData = { a: "hello", b: undefined, c: null }; // Valid (all keys required)
 * ```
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
 * @example
 * ```ts
 * interface Mixed {
 *   a: string;
 *   b?: number | undefined;
 *   c: boolean | null | undefined;
 *   fn?: () => void;
 * }
 *
 * type NonUndefinedData = DataOnlyNonUndefined<Mixed>;
 * // Result: { a: string; b?: number; c: boolean | null }
 *
 * const example: NonUndefinedData = { a: "hello", c: null }; // Valid (`b` remains optional, `undefined` removed)
 * ```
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
 * @example
 * ```ts
 * interface Mixed {
 *   a: string;
 *   b?: number | null;
 *   c: boolean | null | undefined;
 *   fn?: () => void;
 * }
 *
 * type NonNullableData = DataOnlyNonNullable<Mixed>;
 * // Result: { a: string; b?: number; c: boolean }
 *
 * const example: NonNullableData = { a: "hello", c: true }; // Valid (`null` and `undefined` removed)
 * ```
 *
 * @remarks
 * **See also:** {@link AnyFunction}
 */
export type DataOnlyNonNullable<T> = {
	[K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: NonNullable<T[K]>
}
/**
 * Extracts the known keys from a type, excluding index signatures.
 *
 * > [!NOTE]
 * >
 * > Excludes index signatures from the resulting key set.
 *
 * @example
 * ```ts
 * interface ExampleObject {
 *   a: string;
 *   b: number;
 *   c?: boolean;
 *   [key: string]: any;
 * }
 *
 * type Keys = KnownKeys<ExampleObject>;
 * // Result: "a" | "b" | "c"
 *
 * const validKey: KnownKeys<ExampleObject> = "c";
 * // Valid: must be one of the known keys ("a", "b", or "c")
 * ```
 */
export type KnownKeys<T> = {
	[K in keyof T as string extends K ? never : number extends K ? never : K]: T[K]
}
/**
 * Extracts the value of a specific key from a union type.
 *
 * Extracts all possible value types for key `K` across a union of object types `T`.
 *
 * @example
 * ```ts
 * type Union = { a: string; b: number } | { b: boolean; c: number };
 *
 * type A = ValueOfUnion<Union, "a">; // string
 * type B = ValueOfUnion<Union, "b">; // number | boolean
 *
 * const a: A = "hello"; // Valid
 * const b: B = 42;      // Valid (number or boolean)
 *
 * // long form example
 * const example: ValueOfUnion<Union, "b"> = 42; // Valid (number or boolean)
 * ```
 */
export type ValueOfUnion<T, K extends PropertyKey> = T extends unknown ? (K extends keyof T ? T[K] : never) : never
/**
 * Maps a union type to an object type where each key corresponds to a property of the union members.
 *
 * Flattens a union of object types `T` into a single partial object type
 * containing all possible keys across the union and their combined value types.
 *
 * @example
 * ```ts
 * type Union = { a: string; b: number } | { b: boolean; c: number };
 *
 * type Flattened = UnionMap<Union>;
 * // Result: { a?: string; b?: number | boolean; c?: number }
 *
 * const example1: Flattened = { a: "hello", b: 42 };  // Valid
 * const example2: Flattened = { b: true, c: 100 };    // Valid
 * ```
 *
 * @remarks
 * **See also:** {@link ValueOfUnion}
 */
export type UnionMap<T> = {
	[K in T extends unknown ? keyof T : never]?: ValueOfUnion<T, K>
}
