[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / getSafeInputs

# Function: getSafeInputs()

```ts
function getSafeInputs<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [src/toolkit/action.ts:105](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L105)

Filters out specified keys from the action inputs object.

This is useful for removing sensitive information such as tokens from the inputs before logging or further processing.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k"></a> `K` *extends* keyof [`ActionInputs`](../classes/ActionInputs.md) |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | [`ActionInputs`](../classes/ActionInputs.md) | The action inputs object to filter. |
| ...`keys?` | `K`[] | The keys to remove from the inputs object. |

## Returns

`Omit`\<[`ActionInputs`](../classes/ActionInputs.md), `K`\>

A new object with the specified keys removed from the inputs.

## Example

```ts
const safeInputs = getSafeInputs(inputs, 'token', 'anotherKeyToRemove')
```
