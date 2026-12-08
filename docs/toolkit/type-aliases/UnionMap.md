[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / UnionMap

# Type Alias: UnionMap\<T\>

```ts
type UnionMap<T> = { [K in T extends unknown ? keyof T : never]?: ValueOfUnion<T, K> };
```

Defined in: [src/toolkit/types.ts:137](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L137)

Maps a union type to an object type where each key corresponds to a property of the union members.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |
