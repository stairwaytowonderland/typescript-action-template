[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / DataOnlyNonNullable

# Type Alias: DataOnlyNonNullable\<T\>

```ts
type DataOnlyNonNullable<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: NonNullable<T[K]> };
```

Defined in: [src/toolkit/types.ts:247](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L247)

Extracts only the data properties (non-function properties) from a type, and makes them non-nullable.

Similar to [DataOnly](DataOnly.md), but also ensures that all properties are non-nullable.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Example

```ts
interface Mixed {
  a: string;
  b?: number | null;
  c: boolean | null | undefined;
  fn?: () => void;
}

type NonNullableData = DataOnlyNonNullable<Mixed>;
// Result: { a: string; b?: number; c: boolean }

const example: NonNullableData = { a: "hello", c: true }; // Valid (`null` and `undefined` removed)
```

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
