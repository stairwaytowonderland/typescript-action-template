[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ActionConfig

# Interface: ActionConfig

Defined in: [src/toolkit/action.ts:36](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L36)

Represents the base configuration for a GitHub Actions run.

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:38](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L38)

Indicates if the action should run in dry-run mode.

***

### context

```ts
context: Context;
```

Defined in: [src/toolkit/action.ts:41](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L41)

The GitHub context object.

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:44](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L44)

The actor (user) who triggered the GitHub Action.

***

### repo

```ts
repo: SimpleRepository;
```

Defined in: [src/toolkit/action.ts:47](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L47)

The repository associated with the GitHub Action.
