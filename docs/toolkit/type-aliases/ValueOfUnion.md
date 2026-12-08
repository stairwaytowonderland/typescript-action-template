[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ValueOfUnion

# Type Alias: ValueOfUnion\<T, K\>

```ts
type ValueOfUnion<T, K> = T extends unknown ? K extends keyof T ? T[K] : never : never;
```

Defined in: [src/toolkit/types.ts:133](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/types.ts#L133)

Extracts the value of a specific key from a union type.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |
| <a id="type-parameter-k"></a> `K` *extends* `PropertyKey` |
