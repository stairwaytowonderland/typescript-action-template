[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / KnownKeys

# Type Alias: KnownKeys\<T\>

```ts
type KnownKeys<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
```

Defined in: [src/toolkit/types.ts:273](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L273)

Extracts the known keys from a type, excluding index signatures.

> [!NOTE]
>
> Excludes index signatures from the resulting key set.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Example

```ts
interface ExampleObject {
  a: string;
  b: number;
  c?: boolean;
  [key: string]: any;
}

type Keys = KnownKeys<ExampleObject>;
// Result: "a" | "b" | "c"

const validKey: KnownKeys<ExampleObject> = "c";
// Valid: must be one of the known keys ("a", "b", or "c")
```
