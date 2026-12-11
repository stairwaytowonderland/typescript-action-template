[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / FlatObject

# Type Alias: FlatObject

```ts
type FlatObject = Record<string, Primitive>;
```

Defined in: [src/toolkit/types.ts:93](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L93)

Represents a flat object with string keys and primitive values.

## Example

```ts
// Allowed: All values are primitives
const valid: FlatObject = {
  a: "hello",
  b: 42,
  c: true,
  d: null,
  e: undefined,
};

const invalid: FlatObject = {
  a: "hello",
  nested: { x: 1 }, // Error: Type '{ x: number; }' is not assignable to type 'Primitive'
  list: [1, 2, 3],  // Error: Type 'number[]' is not assignable to type 'Primitive'
  fn: () => {},     // Error: Type '() => void' is not assignable to type 'Primitive'
};

// Type Error: Nested object, array, or function is not assignable to 'Primitive'
const invalid: FlatObject = {
  a: "hello",
  nested: { x: 1 }, // Error: Type '{ x: number; }' is not assignable to type 'Primitive'
  list: [1, 2, 3],  // Error: Type 'number[]' is not assignable to type 'Primitive'
  fn: () => {},     // Error: Type '() => void' is not assignable to type 'Primitive'
};
```

## Remarks

**See also:** [Primitive](Primitive.md)
