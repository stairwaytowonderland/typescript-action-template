[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ActionConfig

# Interface: ActionConfig

Defined in: [src/toolkit/action.ts:101](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L101)

Represents the base configuration for a GitHub Actions run.

## Extends

- [`DryRun`](DryRun.md)

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](DryRun.md).[`dryRun`](DryRun.md#dryrun)

***

### context

```ts
context: Context;
```

Defined in: [src/toolkit/action.ts:107](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L107)

The GitHub context object.

#### See

[GitHubContext](../type-aliases/GitHubContext.md)

***

### repo

```ts
repo: SimpleRepository;
```

Defined in: [src/toolkit/action.ts:113](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L113)

The repository associated with the GitHub Action.

#### See

[SimpleRepository](SimpleRepository.md)

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:115](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L115)

The actor (user) who triggered the GitHub Action.
