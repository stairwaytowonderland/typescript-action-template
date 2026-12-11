[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / RawSearchParamsClean

# Type Alias: RawSearchParamsClean\<E\>

```ts
type RawSearchParamsClean<E> = Omit<KnownKeys<RestEndpointMethodTypes["search"][E]["parameters"]>, keyof KnownKeys<RequestParameters>>;
```

Defined in: [src/toolkit/api.ts:162](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L162)

Similar to `RawSearchParams`, but explicitly omits deprecated properties from the search parameters.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](SearchEndpoint.md) |

## Remarks

**See also:**

- [SearchEndpoint](SearchEndpoint.md)
- [KnownKeys](../../types/type-aliases/KnownKeys.md)
