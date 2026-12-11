[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / UnionMap

# Type Alias: UnionMap\<T\>

```ts
type UnionMap<T> = { [K in T extends unknown ? keyof T : never]?: ValueOfUnion<T, K> };
```

Defined in: [src/toolkit/types.ts:316](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L316)

Maps a union type to an object type where each key corresponds to a property of the union members.

Flattens a union of object types `T` into a single partial object type
containing all possible keys across the union and their combined value types.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Example

```ts
type Union = { a: string; b: number } | { b: boolean; c: number };

type Flattened = UnionMap<Union>;
// Result: { a?: string; b?: number | boolean; c?: number }

const example1: Flattened = { a: "hello", b: 42 };  // Valid
const example2: Flattened = { b: true, c: 100 };    // Valid
```

## Remarks

**See also:** [ValueOfUnion](ValueOfUnion.md)
