[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ActionInputs

# Abstract Class: ActionInputs

Defined in: [src/toolkit/action.ts:53](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L53)

Represents the non-nullable action inputs for the GitHub Action.

## Extended by

- [`Inputs`](../../action/classes/Inputs.md)

## Indexable

```ts
[key: string]: unknown
```

The action input key-value pairs.

## Constructors

### Constructor

```ts
new ActionInputs(inputs?, sensitiveKeys?): ActionInputs;
```

Defined in: [src/toolkit/action.ts:69](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L69)

Constructs an instance of the ActionInputs class with the provided raw inputs.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Record`\<`string`, `unknown`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | - |

#### Returns

`ActionInputs`

## Properties

### dryRun

```ts
dryRun: boolean = false;
```

Defined in: [src/toolkit/action.ts:57](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L57)

Indicates if the action should run in dry-run mode.

***

### token?

```ts
token?: string;
```

Defined in: [src/toolkit/action.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L59)

The GitHub token for authentication.

## Accessors

### safeInputs

#### Get Signature

```ts
get safeInputs(): Omit<ActionInputs, string>;
```

Defined in: [src/toolkit/action.ts:84](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L84)

Returns the action inputs with sensitive keys removed.

##### Returns

`Omit`\<`ActionInputs`, `string`\>
