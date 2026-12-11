[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / FlatObjectNonNullable

# Type Alias: FlatObjectNonNullable

```ts
type FlatObjectNonNullable = Record<string, NonNullable<Primitive>>;
```

Defined in: [src/toolkit/types.ts:117](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L117)

Represents a flat object with string keys and non-nullable primitive values.

Similar to [FlatObject](FlatObject.md), but ensures that all values are non-nullable.

## Example

```ts
const valid: FlatObjectNonNullable = {
  a: "hello",
  b: 42,
  c: true,
};

const invalid: FlatObjectNonNullable = {
  a: "hello",
  b: null,       // Error: Type 'null' is not assignable to type 'NonNullable<Primitive>'
  c: undefined,  // Error: Type 'undefined' is not assignable to type 'NonNullable<Primitive>'
};
```

## Remarks

**See also:** [Primitive](Primitive.md)
