[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / wait

# Function: wait()

```ts
function wait(milliseconds): Promise<string>;
```

Defined in: [src/action.ts:200](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L200)

Waits for a number of milliseconds.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `milliseconds` | `number` | The number of milliseconds to wait. |

## Returns

`Promise`\<`string`\>

Resolves with 'done!' after the wait is over.
