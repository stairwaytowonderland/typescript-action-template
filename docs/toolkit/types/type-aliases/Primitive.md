[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / Primitive

# Type Alias: Primitive

```ts
type Primitive = string | number | boolean | bigint | symbol | null | undefined;
```

Defined in: [src/toolkit/types.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L59)

Represents a primitive value in TypeScript.

## Examples

```ts
const value: Primitive = 'hello'
const value2: Primitive = 42
const value3: Primitive = true
const value4: Primitive = null
const value5: Primitive = undefined
```

```ts
const obj: Record<string, Primitive> = {
  key1: 'value',
  key2: 123,
  key3: true
}
```

## Remarks

> [!NOTE]
>
> Using `Record<string, Primitive>` (second example) is useful when you
> want to restrict values to only primitive types and avoid nested objects or arrays.

> [!TIP]
>
> To ensure that all the values are non-nullable (i.e. none of the values are null or undefined),
> instead of `Record<string, Primitive>` (second example), use the following:
>
> ```ts
> Record<string, NonNullable<Primitive>>
> ```
