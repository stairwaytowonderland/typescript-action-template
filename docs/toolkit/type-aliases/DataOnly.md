[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / DataOnly

# Type Alias: DataOnly\<T\>

```ts
type DataOnly<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: T[K] };
```

Defined in: [src/toolkit/types.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L88)

Extracts only the data properties (non-function properties) from a type.

Use when you want to transform an existing type (like a class instance)
into a new type containing only its non-function properties.

Using NonNullable ensures that optional function properties
(e.g. `onSuccess?: () => void`) are also excluded.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
