[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/action](../README.md) / ActionInputs

# Abstract Class: ActionInputs

Defined in: [src/toolkit/action.ts:123](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L123)

Represents the non-nullable action inputs for the GitHub Action.

## Extended by

- [`Inputs`](../../../action/classes/Inputs.md)

## Implements

- [`DryRun`](../interfaces/DryRun.md)

## Indexable

```ts
[key: string]: unknown
```

The action input key-value pairs.

## Constructors

### Constructor

```ts
new ActionInputs(sensitiveKeys?): ActionInputs;
```

Defined in: [src/toolkit/action.ts:147](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L147)

Constructs an instance of the ActionInputs class with the provided raw inputs.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sensitiveKeys?` | `string`[] | The list of sensitive input keys that should be sanitized. |

#### Returns

`ActionInputs`

### Constructor

```ts
new ActionInputs(inputs?, sensitiveKeys?): ActionInputs;
```

Defined in: [src/toolkit/action.ts:154](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L154)

Constructs an instance of the ActionInputs class with the provided raw inputs.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Record`\<`string`, `unknown`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | The list of sensitive input keys that should be sanitized. |

#### Returns

`ActionInputs`

## Properties

### dryRun

```ts
dryRun: boolean = false;
```

Defined in: [src/toolkit/action.ts:127](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L127)

Indicates if the action should run in dry-run mode.

#### Implementation of

[`DryRun`](../interfaces/DryRun.md).[`dryRun`](../interfaces/DryRun.md#dryrun)

***

### token?

```ts
token?: string;
```

Defined in: [src/toolkit/action.ts:129](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L129)

The GitHub token for authentication.

***

### DEFAULT\_SENSITIVE\_KEYS

```ts
readonly static DEFAULT_SENSITIVE_KEYS: string[];
```

Defined in: [src/toolkit/action.ts:135](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L135)

The list of sensitive input keys that should be sanitized.

***

### SAFE\_INPUT\_BEHAVIOR

```ts
readonly static SAFE_INPUT_BEHAVIOR: "merge" | "override" = 'merge';
```

Defined in: [src/toolkit/action.ts:141](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L141)

Defines the behavior for handling safe input keys.
- 'merge': Merge the provided sensitive keys with the default ones.
- 'override': (Not implemented) Override the default sensitive keys with the provided ones.

## Methods

### safeInputs()

```ts
safeInputs<K>(...keys): ReturnType<typeof safe>;
```

Defined in: [src/toolkit/action.ts:174](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L174)

Returns the action inputs with the specified keys removed.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k"></a> `K` *extends* keyof `ActionInputs` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`keys` | `K`[] | The keys to remove from the action inputs. |

#### Returns

`ReturnType`\<*typeof* [`safe`](../../../action/classes/Inputs.md#safe)\>

A new object with the specified keys removed.

***

### getSensitiveKeys()

```ts
getSensitiveKeys(): string[];
```

Defined in: [src/toolkit/action.ts:204](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L204)

#### Returns

`string`[]

An array of sensitive input keys for this instance.

***

### toString()

```ts
toString(): string;
```

Defined in: [src/toolkit/action.ts:210](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L210)

#### Returns

`string`

A string representation of the action inputs with sensitive keys removed.

***

### safe()

```ts
static safe<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [src/toolkit/action.ts:227](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L227)

Filters out specified keys from the action inputs object.

This is useful for removing sensitive information such as tokens from the inputs before logging or further processing.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k-1"></a> `K` *extends* keyof `ActionInputs` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `ActionInputs` | The action inputs object to filter. |
| ...`keys?` | `K`[] | The keys to remove from the inputs object. |

#### Returns

`Omit`\<`ActionInputs`, `K`\>

A new object with the specified keys removed from the inputs.

#### Example

```ts
const safeInputs = ActionInputs.safe(inputs, 'token', 'anotherKeyToRemove')
```
