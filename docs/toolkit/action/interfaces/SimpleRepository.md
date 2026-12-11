[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/action](../README.md) / SimpleRepository

# Interface: SimpleRepository

Defined in: [src/toolkit/action.ts:273](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L273)

Represents basic information about a GitHub repository.

Extends the Partial type to allow optional repository properties.

## Remarks

**See also:**

- [GitHubContext](../type-aliases/GitHubContext.md)

**More information:**
- https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype
- https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#mapped-types

## Extends

- [`GitHubRepo`](../type-aliases/GitHubRepo.md)

## Properties

### owner?

```ts
owner?: string;
```

Defined in: node\_modules/@actions/github/lib/context.d.ts:30

#### Inherited from

`GitHubRepo.owner`

***

### repo?

```ts
repo?: string;
```

Defined in: node\_modules/@actions/github/lib/context.d.ts:31

#### Inherited from

`GitHubRepo.repo`

## Accessors

### fullName

#### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:275](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L275)

The full repository name in the format "owner/repo".

##### Returns

`string` \| `undefined`
