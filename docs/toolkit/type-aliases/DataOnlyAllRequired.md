[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / DataOnlyAllRequired

# Type Alias: DataOnlyAllRequired\<T\>

```ts
type DataOnlyAllRequired<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]-?: T[K] };
```

Defined in: [src/toolkit/types.ts:96](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L96)

Extracts only the data properties (non-function properties) from a type and makes them non-optional.

Similar to [DataOnly](DataOnly.md), but also removes optional modifiers from the properties (i.e. makes them required).

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
