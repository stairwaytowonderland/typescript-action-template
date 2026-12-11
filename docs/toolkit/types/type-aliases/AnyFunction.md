[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / AnyFunction

# Type Alias: AnyFunction

```ts
type AnyFunction = (...args) => unknown;
```

Defined in: [src/toolkit/types.ts:132](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L132)

Represents any function type.

Useful as a type constraint or conditional check without using `any`.

## Parameters

| Parameter | Type |
| ------ | ------ |
| ...`args` | `never`[] |

## Returns

`unknown`

## Example

```ts
const fn1: AnyFunction = () => "hello";            // Valid
const fn2: AnyFunction = (a: number, b: string) => a + b.length; // Valid

type IsFn<T> = T extends AnyFunction ? true : false;
type Check = IsFn<(x: number) => boolean>; // true
```
