[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / Action

# Class: Action

Defined in: [src/action.ts:114](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L114)

Main action class for the GitHub Action.

Provides the main configuration and execution logic for the GitHub Action.

## Implements

- [`ActionConfig`](../../toolkit/interfaces/ActionConfig.md)
- [`ActionRun`](../../toolkit/interfaces/ActionRun.md)

## Constructors

### Constructor

```ts
new Action(
   context, 
   inputs, 
   dryRun?
): Action;
```

Defined in: [src/action.ts:149](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L149)

Creates a new instance of the Action class.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub context object. |
| `inputs` | [`Inputs`](Inputs.md) | Optional action inputs. |
| `dryRun?` | `boolean` | Optional flag indicating if the action should run in dry-run mode. |

#### Returns

`Action`

## Properties

### context

```ts
context: Context;
```

Defined in: [src/action.ts:116](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L116)

The GitHub context object.

#### Implementation of

[`ActionConfig`](../../toolkit/interfaces/ActionConfig.md).[`context`](../../toolkit/interfaces/ActionConfig.md#context)

***

### inputs

```ts
inputs: Inputs;
```

Defined in: [src/action.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L118)

The action inputs provided to the GitHub Action.

***

### dryRun

```ts
dryRun: boolean = false;
```

Defined in: [src/action.ts:120](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L120)

Indicates if the action should run in dry-run mode.

#### Implementation of

[`ActionConfig`](../../toolkit/interfaces/ActionConfig.md).[`dryRun`](../../toolkit/interfaces/ActionConfig.md#dryrun)

## Accessors

### actor

#### Get Signature

```ts
get actor(): string;
```

Defined in: [src/action.ts:159](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L159)

Returns the actor (user) who triggered the GitHub Action.

##### Returns

`string`

The actor (user) who triggered the GitHub Action.

#### Implementation of

[`ActionConfig`](../../toolkit/interfaces/ActionConfig.md).[`actor`](../../toolkit/interfaces/ActionConfig.md#actor)

***

### repo

#### Get Signature

```ts
get repo(): SimpleRepository;
```

Defined in: [src/action.ts:166](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L166)

Returns the repository associated with the GitHub Action.

##### Returns

[`SimpleRepository`](../../toolkit/interfaces/SimpleRepository.md)

The repository associated with the GitHub Action.

#### Implementation of

[`ActionConfig`](../../toolkit/interfaces/ActionConfig.md).[`repo`](../../toolkit/interfaces/ActionConfig.md#repo)

## Methods

### run()

```ts
run(): Promise<unknown>;
```

Defined in: [src/action.ts:129](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L129)

Executes the main logic of the GitHub Action.

Runs the main function of the action with the current configuration.

#### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.

#### Implementation of

[`ActionRun`](../../toolkit/interfaces/ActionRun.md).[`run`](../../toolkit/interfaces/ActionRun.md#run)
