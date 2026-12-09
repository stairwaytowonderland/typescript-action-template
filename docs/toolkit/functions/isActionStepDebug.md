[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / isActionStepDebug

# Function: isActionStepDebug()

```ts
function isActionStepDebug(): boolean;
```

Defined in: [src/toolkit/utils.ts:39](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/utils.ts#L39)

Checks if the step debug mode is enabled.

## Returns

`boolean`

True if `ACTIONS_STEP_DEBUG` environment variable is set to 'true', false otherwise.

## Example

```ts
isActionStepDebug() // true or false depending on the environment variable
```
