[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / DataOnlyNonUndefined

# Type Alias: DataOnlyNonUndefined\<T\>

```ts
type DataOnlyNonUndefined<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: Exclude<T[K], undefined> };
```

Defined in: [src/toolkit/types.ts:107](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L107)

Extracts only the data properties (non-function properties) from a type, and excludes undefined values.

Similar to [DataOnly](DataOnly.md), but excludes `undefined` from the property types.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
