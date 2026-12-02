[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / Inputs

# Class: Inputs

Defined in: [src/action.ts:22](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L22)

Represents the sanitized action inputs.

Converts the input labels from kebab-case to camelCase and returns an object containing the corresponding input values.

## Extends

- [`ActionInputs`](../../toolkit/classes/ActionInputs.md)

## Indexable

```ts
[key: string]: unknown
```

The action input key-value pairs.

## Constructors

### Constructor

```ts
new Inputs(inputs?, sensitiveKeys?): Inputs;
```

Defined in: [src/action.ts:32](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L32)

Constructs an instance of the Inputs class with sanitized action inputs.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Partial`\<`Inputs`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | - |

#### Returns

`Inputs`

#### Overrides

[`ActionInputs`](../../toolkit/classes/ActionInputs.md).[`constructor`](../../toolkit/classes/ActionInputs.md#constructor)

## Properties

### milliseconds

```ts
milliseconds: string;
```

Defined in: [src/action.ts:25](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L25)

The number of milliseconds to wait as a string input.

***

### dryRun

```ts
dryRun: boolean = false;
```

Defined in: [src/toolkit/action.ts:57](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L57)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`ActionInputs`](../../toolkit/classes/ActionInputs.md).[`dryRun`](../../toolkit/classes/ActionInputs.md#dryrun)

***

### token?

```ts
token?: string;
```

Defined in: [src/toolkit/action.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L59)

The GitHub token for authentication.

#### Inherited from

[`ActionInputs`](../../toolkit/classes/ActionInputs.md).[`token`](../../toolkit/classes/ActionInputs.md#token)

## Accessors

### safeInputs

#### Get Signature

```ts
get safeInputs(): Omit<ActionInputs, string>;
```

Defined in: [src/toolkit/action.ts:84](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L84)

Returns the action inputs with sensitive keys removed.

##### Returns

`Omit`\<[`ActionInputs`](../../toolkit/classes/ActionInputs.md), `string`\>

#### Inherited from

[`ActionInputs`](../../toolkit/classes/ActionInputs.md).[`safeInputs`](../../toolkit/classes/ActionInputs.md#safeinputs)
