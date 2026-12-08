[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ActionRun

# Interface: ActionRun

Defined in: [src/toolkit/action.ts:90](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L90)

Represents the configuration for a GitHub Action that includes a `run` method.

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

## Methods

### run()

```ts
run(): Promise<unknown>;
```

Defined in: [src/toolkit/action.ts:96](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L96)

Executes the main logic of the GitHub Action.

#### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.
