[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/types](../README.md) / Identity

# Type Alias: Identity\<T\>

```ts
type Identity<T> = T;
```

Defined in: [src/toolkit/types.ts:22](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L22)

Identity type that returns the type itself.

Useful as a default type parameter or as a helper to force TypeScript
to expand intersection types for cleaner tooltip previews.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Example

```ts
type Same = Identity<string>; // string

const example: Identity<number> = 42; // Valid
```
