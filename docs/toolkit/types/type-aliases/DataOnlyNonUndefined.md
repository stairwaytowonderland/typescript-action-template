[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / DataOnlyNonUndefined

# Type Alias: DataOnlyNonUndefined\<T\>

```ts
type DataOnlyNonUndefined<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]: Exclude<T[K], undefined> };
```

Defined in: [src/toolkit/types.ts:220](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L220)

Extracts only the data properties (non-function properties) from a type, and excludes undefined values.

Similar to [DataOnly](DataOnly.md), but excludes `undefined` from the property types.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Example

```ts
interface Mixed {
  a: string;
  b?: number | undefined;
  c: boolean | null | undefined;
  fn?: () => void;
}

type NonUndefinedData = DataOnlyNonUndefined<Mixed>;
// Result: { a: string; b?: number; c: boolean | null }

const example: NonUndefinedData = { a: "hello", c: null }; // Valid (`b` remains optional, `undefined` removed)
```

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
