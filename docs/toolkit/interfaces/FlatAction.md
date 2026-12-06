[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / FlatAction

# Interface: FlatAction

Defined in: [src/toolkit/action.ts:383](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L383)

Represents a flattened view of the GitHub Action configuration and repository information.

Combines the action configuration, repository information, and flattened object structure into a single type.

Defined alongside [ActionConfig](ActionConfig.md) and [ActionRepository](../classes/ActionRepository.md) to avoid circular references.

## Remarks

**See also:**
- [FlatObject](../type-aliases/FlatObject.md)
- [GitHubContext](../type-aliases/GitHubContext.md)
- [DataOnlyAllRequired](../type-aliases/DataOnlyAllRequired.md)

## Indexable

```ts
[key: string]: Primitive
```

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L21)

Indicates if the action should run in dry-run mode.

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:53](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L53)

The actor (user) who triggered the GitHub Action.

***

### repo

```ts
repo: string;
```

Defined in: [src/toolkit/action.ts:212](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L212)

The name of the repository.

***

### owner

```ts
owner: string;
```

Defined in: [src/toolkit/action.ts:214](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L214)

The owner of the repository.

***

### fullName

```ts
fullName: string | undefined;
```

Defined in: [src/toolkit/action.ts:220](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L220)

The full name of the repository (e.g., "owner/repo").
