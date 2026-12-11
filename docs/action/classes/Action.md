[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / Action

# Class: Action

Defined in: [src/action.ts:314](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L314)

Main action class for the GitHub Action.

Provides the main configuration and execution logic for the GitHub Action.

## Implements

- [`ActionConfig`](../../toolkit/action/interfaces/ActionConfig.md)
- [`ActionRun`](../../toolkit/action/interfaces/ActionRun.md)

## Constructors

### Constructor

```ts
new Action(
   context, 
   inputs?, 
   dryRun?
): Action;
```

Defined in: [src/action.ts:357](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L357)

Creates a new instance of the Action class.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub context object. |
| `inputs?` | [`Inputs`](Inputs.md) | Optional action inputs. |
| `dryRun?` | `boolean` | Optional flag indicating if the action should run in dry-run mode. |

#### Returns

`Action`

## Properties

### context

```ts
context: Context;
```

Defined in: [src/action.ts:316](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L316)

The GitHub context object.

#### Implementation of

[`ActionConfig`](../../toolkit/action/interfaces/ActionConfig.md).[`context`](../../toolkit/action/interfaces/ActionConfig.md#context)

***

### inputs?

```ts
inputs?: Inputs;
```

Defined in: [src/action.ts:318](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L318)

The action inputs provided to the GitHub Action.

***

### dryRun

```ts
dryRun: boolean = false;
```

Defined in: [src/action.ts:320](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L320)

Indicates if the action should run in dry-run mode.

#### Implementation of

[`ActionRun`](../../toolkit/action/interfaces/ActionRun.md).[`dryRun`](../../toolkit/action/interfaces/ActionRun.md#dryrun)

## Accessors

### actor

#### Get Signature

```ts
get actor(): string;
```

Defined in: [src/action.ts:366](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L366)

Returns the actor (user) who triggered the GitHub Action.

##### Returns

`string`

The actor (user) who triggered the GitHub Action.

#### Implementation of

[`ActionConfig`](../../toolkit/action/interfaces/ActionConfig.md).[`actor`](../../toolkit/action/interfaces/ActionConfig.md#actor)

***

### repo

#### Get Signature

```ts
get repo(): SimpleRepository;
```

Defined in: [src/action.ts:372](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L372)

Returns the repository associated with the GitHub Action.

##### Returns

[`SimpleRepository`](../../toolkit/action/interfaces/SimpleRepository.md)

The repository associated with the GitHub Action.

#### See

[SimpleRepository](../../toolkit/action/interfaces/SimpleRepository.md)

#### Implementation of

[`ActionConfig`](../../toolkit/action/interfaces/ActionConfig.md).[`repo`](../../toolkit/action/interfaces/ActionConfig.md#repo)

## Methods

### run()

```ts
run(): Promise<string | void>;
```

Defined in: [src/action.ts:328](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L328)

Executes the main logic of the GitHub Action.

Runs the main function of the action with the current configuration.

#### Returns

`Promise`\<`string` \| `void`\>

A promise that resolves when the action has completed its run.

#### Implementation of

[`ActionRun`](../../toolkit/action/interfaces/ActionRun.md).[`run`](../../toolkit/action/interfaces/ActionRun.md#run)
