[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/utils](../README.md) / isActionStepDebug

# Function: isActionStepDebug()

```ts
function isActionStepDebug(): boolean;
```

Defined in: [src/toolkit/utils.ts:41](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/utils.ts#L41)

Checks if the step debug mode is enabled.

## Returns

`boolean`

True if `ACTIONS_STEP_DEBUG` environment variable is set to 'true', false otherwise.

## Example

```ts
isActionStepDebug() // true or false depending on the environment variable
```
