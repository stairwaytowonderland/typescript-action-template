[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/action](../README.md) / ActionConfig

# Interface: ActionConfig

Defined in: [src/toolkit/action.ts:104](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L104)

Represents the base configuration for a GitHub Actions run.

## Extends

- [`DryRun`](DryRun.md)

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](DryRun.md).[`dryRun`](DryRun.md#dryrun)

***

### context

```ts
context: Context;
```

Defined in: [src/toolkit/action.ts:110](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L110)

The GitHub context object.

#### See

[GitHubContext](../type-aliases/GitHubContext.md)

***

### repo

```ts
repo: SimpleRepository;
```

Defined in: [src/toolkit/action.ts:116](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L116)

The repository associated with the GitHub Action.

#### See

[SimpleRepository](SimpleRepository.md)

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L118)

The actor (user) who triggered the GitHub Action.
