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

Defined in: [src/toolkit/types.ts:42](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L42)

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

Defined in: [src/toolkit/types.ts:56](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L56)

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

Defined in: [src/toolkit/types.ts:68](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L68)

Extracts only the data properties (non-function properties) from a type and makes them non-optional.

Similar to [DataOnly](#dataonly), but also removes optional modifiers from the properties (i.e. makes them required).

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` |

#### Remarks

**See also:** [AnyFunction](#anyfunction)

***

### FlatObject

```ts
type FlatObject = Record<string, Primitive>;
```

Defined in: [src/toolkit/types.ts:37](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L37)

Represents a flat object with string keys and primitive values.

#### Remarks

**See also:** [Primitive](#primitive)

***

### GitHubContext

```ts
type GitHubContext = typeof Context;
```

Defined in: [src/toolkit/types.ts:14](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L14)

Represents the GitHub context object provided by the `@actions/github` library.

***

### GitHubRepo

```ts
type GitHubRepo = Partial<GitHubContext["repo"]>;
```

Defined in: [src/toolkit/types.ts:19](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L19)

Represents the GitHub context object provided by the `@actions/github` library.

***

### OctokitClient

```ts
type OctokitClient = ReturnType<typeof getOctokit>;
```

Defined in: [src/toolkit/types.ts:24](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L24)

Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library.

***

### Primitive

```ts
type Primitive = string | number | boolean | bigint | symbol | null | undefined;
```

Defined in: [src/toolkit/types.ts:29](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L29)

Represents a primitive value in TypeScript.
