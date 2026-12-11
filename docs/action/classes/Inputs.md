[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / Inputs

# Class: Inputs

Defined in: [src/action.ts:44](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L44)

Represents the sanitized action inputs.

Converts the input labels from kebab-case to camelCase and returns an object containing the corresponding input values.

## Extends

- [`ActionInputs`](../../toolkit/action/classes/ActionInputs.md)

## Indexable

```ts
[key: string]: unknown
```

The action input key-value pairs.

## Constructors

### Constructor

```ts
new Inputs(sensitiveKeys?): Inputs;
```

Defined in: [src/toolkit/action.ts:147](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L147)

Constructs an instance of the ActionInputs class with the provided raw inputs.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sensitiveKeys?` | `string`[] | The list of sensitive input keys that should be sanitized. |

#### Returns

`Inputs`

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`constructor`](../../toolkit/action/classes/ActionInputs.md#constructor)

### Constructor

```ts
new Inputs(inputs?, sensitiveKeys?): Inputs;
```

Defined in: [src/toolkit/action.ts:154](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L154)

Constructs an instance of the ActionInputs class with the provided raw inputs.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Record`\<`string`, `unknown`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | The list of sensitive input keys that should be sanitized. |

#### Returns

`Inputs`

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`constructor`](../../toolkit/action/classes/ActionInputs.md#constructor)

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/action.ts:64](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L64)

Indicates if the action should run in dry-run mode.

#### Overrides

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`dryRun`](../../toolkit/action/classes/ActionInputs.md#dryrun)

***

### milliseconds

```ts
milliseconds: number;
```

Defined in: [src/action.ts:72](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L72)

The number of milliseconds to wait as a string input.

***

### token?

```ts
token?: string;
```

Defined in: [src/toolkit/action.ts:129](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L129)

The GitHub token for authentication.

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`token`](../../toolkit/action/classes/ActionInputs.md#token)

***

### DEFAULT\_SENSITIVE\_KEYS

```ts
readonly static DEFAULT_SENSITIVE_KEYS: string[];
```

Defined in: [src/toolkit/action.ts:135](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L135)

The list of sensitive input keys that should be sanitized.

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`DEFAULT_SENSITIVE_KEYS`](../../toolkit/action/classes/ActionInputs.md#default_sensitive_keys)

***

### SAFE\_INPUT\_BEHAVIOR

```ts
readonly static SAFE_INPUT_BEHAVIOR: "merge" | "override" = 'merge';
```

Defined in: [src/toolkit/action.ts:141](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L141)

Defines the behavior for handling safe input keys.
- 'merge': Merge the provided sensitive keys with the default ones.
- 'override': (Not implemented) Override the default sensitive keys with the provided ones.

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`SAFE_INPUT_BEHAVIOR`](../../toolkit/action/classes/ActionInputs.md#safe_input_behavior)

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
| <a id="type-parameter-k"></a> `K` *extends* keyof [`ActionInputs`](../../toolkit/action/classes/ActionInputs.md) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`keys` | `K`[] | The keys to remove from the action inputs. |

#### Returns

`ReturnType`\<*typeof* [`safe`](#safe)\>

A new object with the specified keys removed.

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`safeInputs`](../../toolkit/action/classes/ActionInputs.md#safeinputs)

***

### getSensitiveKeys()

```ts
getSensitiveKeys(): string[];
```

Defined in: [src/toolkit/action.ts:204](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L204)

#### Returns

`string`[]

An array of sensitive input keys for this instance.

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`getSensitiveKeys`](../../toolkit/action/classes/ActionInputs.md#getsensitivekeys)

***

### toString()

```ts
toString(): string;
```

Defined in: [src/toolkit/action.ts:210](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L210)

#### Returns

`string`

A string representation of the action inputs with sensitive keys removed.

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`toString`](../../toolkit/action/classes/ActionInputs.md#tostring)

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
| <a id="type-parameter-k-1"></a> `K` *extends* keyof [`ActionInputs`](../../toolkit/action/classes/ActionInputs.md) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | [`ActionInputs`](../../toolkit/action/classes/ActionInputs.md) | The action inputs object to filter. |
| ...`keys?` | `K`[] | The keys to remove from the inputs object. |

#### Returns

`Omit`\<[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md), `K`\>

A new object with the specified keys removed from the inputs.

#### Example

```ts
const safeInputs = ActionInputs.safe(inputs, 'token', 'anotherKeyToRemove')
```

#### Inherited from

[`ActionInputs`](../../toolkit/action/classes/ActionInputs.md).[`safe`](../../toolkit/action/classes/ActionInputs.md#safe)
