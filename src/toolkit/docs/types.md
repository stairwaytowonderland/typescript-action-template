[**Toolkit**](README.md)

***

[Toolkit](README.md) / types

# types

Toolkit types for the GitHub Action.

## Type Aliases

### AnyFunction

```ts
type AnyFunction = (...args) => unknown;
```

Defined in: [src/toolkit/types.ts:75](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L75)

Represents any function type.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`args` | `never`[] |

#### Returns

`unknown`

***

### DataOnly

```ts
type DataOnly<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: T[K] };
```

Defined in: [src/toolkit/types.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L88)

Extracts only the data properties (non-function properties) from a type.

Use when you want to transform an existing type (like a class instance)
into a new type containing only its non-function properties.

Using NonNullable ensures that optional function properties
(e.g. `onSuccess?: () => void`) are also excluded.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### DataOnlyAllRequired

```ts
type DataOnlyAllRequired<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]-?: T[K] };
```

Defined in: [src/toolkit/types.ts:99](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L99)

Extracts only the data properties (non-function properties) from a type and makes them non-optional.

Similar to [DataOnly](#dataonly), but also removes optional modifiers from the properties (i.e. makes them required).

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` |

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### DataOnlyNonNullable

```ts
type DataOnlyNonNullable<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: NonNullable<T[K]> };
```

Defined in: [src/toolkit/types.ts:121](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L121)

Extracts only the data properties (non-function properties) from a type, and makes them non-nullable.

Similar to [DataOnly](#dataonly), but also ensures that all properties are non-nullable.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` |

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### DataOnlyNonUndefined

```ts
type DataOnlyNonUndefined<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: Exclude<T[K], undefined> };
```

Defined in: [src/toolkit/types.ts:110](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L110)

Extracts only the data properties (non-function properties) from a type, and excludes undefined values.

Similar to [DataOnly](#dataonly), but excludes `undefined` from the property types.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` |

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### FlatObject

```ts
type FlatObject = Record<string, Primitive>;
```

Defined in: [src/toolkit/types.ts:64](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L64)

Represents a flat object with string keys and primitive values.

#### Remarks

**See also:** [Primitive](#primitive)

***

### FlatObjectNonNullable

```ts
type FlatObjectNonNullable = Record<string, NonNullable<Primitive>>;
```

Defined in: [src/toolkit/types.ts:71](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L71)

Represents a flat object with string keys and non-nullable primitive values.

#### Remarks

**See also:** [Primitive](#primitive)

***

### GitHubContext

```ts
type GitHubContext = typeof Context;
```

Defined in: [src/toolkit/types.ts:12](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L12)

Represents the GitHub context object provided by the `@actions/github` library.

***

### GitHubRepo

```ts
type GitHubRepo = Partial<GitHubContext["repo"]>;
```

Defined in: [src/toolkit/types.ts:16](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L16)

Represents the GitHub context object provided by the `@actions/github` library.

***

### Identity

```ts
type Identity<T> = T;
```

Defined in: [src/toolkit/types.ts:24](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L24)

Identity type that returns the type itself.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-4"></a> `T` |

***

### KnownKeys

```ts
type KnownKeys<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
```

Defined in: [src/toolkit/types.ts:127](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L127)

Extracts the known keys from a type, excluding index signatures.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-5"></a> `T` |

***

### OctokitClient

```ts
type OctokitClient = ReturnType<typeof getOctokit>;
```

Defined in: [src/toolkit/types.ts:20](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L20)

Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library.

***

### Primitive

```ts
type Primitive = string | number | boolean | bigint | symbol | null | undefined;
```

Defined in: [src/toolkit/types.ts:57](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L57)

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

Defined in: [src/toolkit/types.ts:137](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L137)

Maps a union type to an object type where each key corresponds to a property of the union members.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-6"></a> `T` |

***

### ValueOfUnion

```ts
type ValueOfUnion<T, K> = T extends unknown ? K extends keyof T ? T[K] : never : never;
```

Defined in: [src/toolkit/types.ts:133](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L133)

Extracts the value of a specific key from a union type.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-7"></a> `T` |
| <a id="type-parameter-k"></a> `K` *extends* `PropertyKey` |
