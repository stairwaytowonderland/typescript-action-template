[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / SearchParams

# Type Alias: SearchParams\<E\>

```ts
type SearchParams<E> = Pick<SearchParamsMap, Extract<keyof SearchParamsMap, keyof RawSearchParams<E>>> & RawSearchParams<E>;
```

Defined in: [src/toolkit/api.ts:207](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L207)

Represents the search parameters for a specific search endpoint.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](SearchEndpoint.md) |

## Remarks

See [SearchParamsMap](../interfaces/SearchParamsMap.md) for the available query parameters.

**See also:**

- [SearchEndpoint](SearchEndpoint.md)
- [RawSearchParams](RawSearchParams.md)
