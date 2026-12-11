[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / ValueOfUnion

# Type Alias: ValueOfUnion\<T, K\>

```ts
type ValueOfUnion<T, K> = T extends unknown ? K extends keyof T ? T[K] : never : never;
```

Defined in: [src/toolkit/types.ts:295](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L295)

Extracts the value of a specific key from a union type.

Extracts all possible value types for key `K` across a union of object types `T`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |
| <a id="type-parameter-k"></a> `K` *extends* `PropertyKey` |

## Example

```ts
type Union = { a: string; b: number } | { b: boolean; c: number };

type A = ValueOfUnion<Union, "a">; // string
type B = ValueOfUnion<Union, "b">; // number | boolean

const a: A = "hello"; // Valid
const b: B = 42;      // Valid (number or boolean)

// long form example
const example: ValueOfUnion<Union, "b"> = 42; // Valid (number or boolean)
```
