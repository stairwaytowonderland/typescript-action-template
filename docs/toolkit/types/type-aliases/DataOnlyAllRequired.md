[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / DataOnlyAllRequired

# Type Alias: DataOnlyAllRequired\<T\>

```ts
type DataOnlyAllRequired<T> = { [K in keyof T as NonNullable<T[K]> extends AnyFunction ? never : K]-?: T[K] };
```

Defined in: [src/toolkit/types.ts:193](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L193)

Extracts only the data properties (non-function properties) from a type and makes them non-optional.

Similar to [DataOnly](DataOnly.md), but also removes optional modifiers from the properties (i.e. makes them required).

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Example

```ts
interface Mixed {
  a: string;
  b?: number | undefined;
  c?: boolean | null;
  fn?: () => void;
}

type RequiredData = DataOnlyAllRequired<Mixed>;
// Result: { a: string; b: number | undefined; c: boolean | null }

const example: RequiredData = { a: "hello", b: undefined, c: null }; // Valid (all keys required)
```

## Remarks

**See also:** [AnyFunction](AnyFunction.md)
