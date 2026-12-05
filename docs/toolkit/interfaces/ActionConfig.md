[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ActionConfig

# Interface: ActionConfig

Defined in: [src/toolkit/action.ts:44](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L44)

Represents the base configuration for a GitHub Actions run.

## Extends

- [`DryRun`](DryRun.md)

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:26](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L26)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](DryRun.md).[`dryRun`](DryRun.md#dryrun)

***

### context

```ts
context: Context;
```

Defined in: [src/toolkit/action.ts:46](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L46)

The GitHub context object.

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:48](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L48)

The actor (user) who triggered the GitHub Action.

***

### repo

```ts
repo: SimpleRepository;
```

Defined in: [src/toolkit/action.ts:50](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L50)

The repository associated with the GitHub Action.
