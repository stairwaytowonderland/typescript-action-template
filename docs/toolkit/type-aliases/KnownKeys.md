[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / KnownKeys

# Type Alias: KnownKeys\<T\>

```ts
type KnownKeys<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
```

Defined in: [src/toolkit/types.ts:127](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L127)

Extracts the known keys from a type, excluding index signatures.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |
