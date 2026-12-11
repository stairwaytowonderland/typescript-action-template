[**Toolkit**](../README.md)

***

[Toolkit](../README.md) / #toolkit/types

# #toolkit/types

Toolkit types for the GitHub Action.

## Type Aliases

### AnyFunction

```ts
type AnyFunction = (...args) => unknown;
```

Defined in: [types.ts:132](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L132)

Represents any function type.

Useful as a type constraint or conditional check without using `any`.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`args` | `never`[] |

#### Returns

`unknown`

#### Example

```ts
const fn1: AnyFunction = () => "hello";            // Valid
const fn2: AnyFunction = (a: number, b: string) => a + b.length; // Valid

type IsFn<T> = T extends AnyFunction ? true : false;
type Check = IsFn<(x: number) => boolean>; // true
```

***

### DataOnly

```ts
type DataOnly<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: T[K] };
```

Defined in: [types.ts:167](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L167)

Extracts only the data properties (non-function properties) from a type.

Use when you want to transform an existing type (like a class instance)
into a new type containing only its non-function properties.

> [!TIP]
>
> Using NonNullable (e.g. `NonNullable<T[K]>`) ensures that optional function properties
(e.g. `onSuccess?: () => void`) are also excluded.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

#### Example

```ts
interface Mixed {
  a: string;
  b?: number;
  fn: () => void;
  onSuccess?: () => void;
}

type Data = DataOnly<Mixed>;
// Result: { a: string; b?: number }

const example: Data = { a: "hello", b: 42 }; // Valid
```

#### Remarks

**See also:**

- [AnyFunction](#anyfunction)
- [DataOnlyAllRequired](#dataonlyallrequired)
- [DataOnlyNonUndefined](#dataonlynonundefined)
- [DataOnlyNonNullable](#dataonlynonnullable)

***

### DataOnlyAllRequired

```ts
type DataOnlyAllRequired<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]-?: T[K] };
```

Defined in: [types.ts:193](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L193)

Extracts only the data properties (non-function properties) from a type and makes them non-optional.

Similar to [DataOnly](#dataonly), but also removes optional modifiers from the properties (i.e. makes them required).

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` |

#### Example

```ts
interface Mixed {
  a: string;
  b?: number | undefined;
  c?: boolean | null;
  fn?: () => void;
}

type RequiredData = DataOnlyAllRequired<Mixed>;
// Result: { a: string; b: number | undefined; c: boolean | null }

const example: RequiredData = { a: "hello", b: undefined, c: null }; // Valid (all keys required)
```

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### DataOnlyNonNullable

```ts
type DataOnlyNonNullable<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: NonNullable<T[K]> };
```

Defined in: [types.ts:247](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L247)

Extracts only the data properties (non-function properties) from a type, and makes them non-nullable.

Similar to [DataOnly](#dataonly), but also ensures that all properties are non-nullable.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` |

#### Example

```ts
interface Mixed {
  a: string;
  b?: number | null;
  c: boolean | null | undefined;
  fn?: () => void;
}

type NonNullableData = DataOnlyNonNullable<Mixed>;
// Result: { a: string; b?: number; c: boolean }

const example: NonNullableData = { a: "hello", c: true }; // Valid (`null` and `undefined` removed)
```

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### DataOnlyNonUndefined

```ts
type DataOnlyNonUndefined<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: Exclude<T[K], undefined> };
```

Defined in: [types.ts:220](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L220)

Extracts only the data properties (non-function properties) from a type, and excludes undefined values.

Similar to [DataOnly](#dataonly), but excludes `undefined` from the property types.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` |

#### Example

```ts
interface Mixed {
  a: string;
  b?: number | undefined;
  c: boolean | null | undefined;
  fn?: () => void;
}

type NonUndefinedData = DataOnlyNonUndefined<Mixed>;
// Result: { a: string; b?: number; c: boolean | null }

const example: NonUndefinedData = { a: "hello", c: null }; // Valid (`b` remains optional, `undefined` removed)
```

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### FlatObject

```ts
type FlatObject = Record<string, Primitive>;
```

Defined in: [types.ts:93](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L93)

Represents a flat object with string keys and primitive values.

#### Example

```ts
// Allowed: All values are primitives
const valid: FlatObject = {
  a: "hello",
  b: 42,
  c: true,
  d: null,
  e: undefined,
};

const invalid: FlatObject = {
  a: "hello",
  nested: { x: 1 }, // Error: Type '{ x: number; }' is not assignable to type 'Primitive'
  list: [1, 2, 3],  // Error: Type 'number[]' is not assignable to type 'Primitive'
  fn: () => {},     // Error: Type '() => void' is not assignable to type 'Primitive'
};

// Type Error: Nested object, array, or function is not assignable to 'Primitive'
const invalid: FlatObject = {
  a: "hello",
  nested: { x: 1 }, // Error: Type '{ x: number; }' is not assignable to type 'Primitive'
  list: [1, 2, 3],  // Error: Type 'number[]' is not assignable to type 'Primitive'
  fn: () => {},     // Error: Type '() => void' is not assignable to type 'Primitive'
};
```

#### Remarks

**See also:** [Primitive](#primitive)

***

### FlatObjectNonNullable

```ts
type FlatObjectNonNullable = Record<string, NonNullable<Primitive>>;
```

Defined in: [types.ts:117](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L117)

Represents a flat object with string keys and non-nullable primitive values.

Similar to [FlatObject](#flatobject), but ensures that all values are non-nullable.

#### Example

```ts
const valid: FlatObjectNonNullable = {
  a: "hello",
  b: 42,
  c: true,
};

const invalid: FlatObjectNonNullable = {
  a: "hello",
  b: null,       // Error: Type 'null' is not assignable to type 'NonNullable<Primitive>'
  c: undefined,  // Error: Type 'undefined' is not assignable to type 'NonNullable<Primitive>'
};
```

#### Remarks

**See also:** [Primitive](#primitive)

***

### Identity

```ts
type Identity<T> = T;
```

Defined in: [types.ts:22](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L22)

Identity type that returns the type itself.

Useful as a default type parameter or as a helper to force TypeScript
to expand intersection types for cleaner tooltip previews.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-4"></a> `T` |

#### Example

```ts
type Same = Identity<string>; // string

const example: Identity<number> = 42; // Valid
```

***

### KnownKeys

```ts
type KnownKeys<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
```

Defined in: [types.ts:273](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L273)

Extracts the known keys from a type, excluding index signatures.

> [!NOTE]
>
> Excludes index signatures from the resulting key set.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-5"></a> `T` |

#### Example

```ts
interface ExampleObject {
  a: string;
  b: number;
  c?: boolean;
  [key: string]: any;
}

type Keys = KnownKeys<ExampleObject>;
// Result: "a" | "b" | "c"

const validKey: KnownKeys<ExampleObject> = "c";
// Valid: must be one of the known keys ("a", "b", or "c")
```

***

### Primitive

```ts
type Primitive = string | number | boolean | bigint | symbol | null | undefined;
```

Defined in: [types.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L59)

Represents a primitive value in TypeScript.

#### Examples

```ts
const value: Primitive = 'hello'
const value2: Primitive = 42
const value3: Primitive = true
const value4: Primitive = null
const value5: Primitive = undefined
```

```ts
const obj: Record<string, Primitive> = {
  key1: 'value',
  key2: 123,
  key3: true
}
```

#### Remarks

> [!NOTE]
>
> Using `Record<string, Primitive>` (second example) is useful when you
> want to restrict values to only primitive types and avoid nested objects or arrays.

> [!TIP]
>
> To ensure that all the values are non-nullable (i.e. none of the values are null or undefined),
> instead of `Record<string, Primitive>` (second example), use the following:
>
> ```ts
> Record<string, NonNullable<Primitive>>
> ```

***

### UnionMap

```ts
type UnionMap<T> = { [K in T extends unknown ? keyof T : never]?: ValueOfUnion<T, K> };
```

Defined in: [types.ts:316](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L316)

Maps a union type to an object type where each key corresponds to a property of the union members.

Flattens a union of object types `T` into a single partial object type
containing all possible keys across the union and their combined value types.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-6"></a> `T` |

#### Example

```ts
type Union = { a: string; b: number } | { b: boolean; c: number };

type Flattened = UnionMap<Union>;
// Result: { a?: string; b?: number | boolean; c?: number }

const example1: Flattened = { a: "hello", b: 42 };  // Valid
const example2: Flattened = { b: true, c: 100 };    // Valid
```

#### Remarks

**See also:** [ValueOfUnion](#valueofunion)

***

### ValueOfUnion

```ts
type ValueOfUnion<T, K> = T extends unknown ? K extends keyof T ? T[K] : never : never;
```

Defined in: [types.ts:295](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L295)

Extracts the value of a specific key from a union type.

Extracts all possible value types for key `K` across a union of object types `T`.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-7"></a> `T` |
| <a id="type-parameter-k"></a> `K` *extends* `PropertyKey` |

#### Example

```ts
type Union = { a: string; b: number } | { b: boolean; c: number };

type A = ValueOfUnion<Union, "a">; // string
type B = ValueOfUnion<Union, "b">; // number | boolean

const a: A = "hello"; // Valid
const b: B = 42;      // Valid (number or boolean)

// long form example
const example: ValueOfUnion<Union, "b"> = 42; // Valid (number or boolean)
```
