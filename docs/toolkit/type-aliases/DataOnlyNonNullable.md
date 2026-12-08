[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / DataOnlyNonNullable

# Type Alias: DataOnlyNonNullable\<T\>

```ts
type DataOnlyNonNullable<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: NonNullable<T[K]> };
```

Defined in: [src/toolkit/types.ts:121](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L121)

Extracts only the data properties (non-function properties) from a type, and makes them non-nullable.

Similar to [DataOnly](DataOnly.md), but also ensures that all properties are non-nullable.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
