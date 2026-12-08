[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / RawSearchParamsClean

# Type Alias: RawSearchParamsClean\<E\>

```ts
type RawSearchParamsClean<E> = Omit<KnownKeys<RestEndpointMethodTypes["search"][E]["parameters"]>, keyof KnownKeys<RequestParameters>>;
```

Defined in: [src/toolkit/api.ts:144](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L144)

Similar to `RawSearchParams`, but explicitly omits deprecated properties from the search parameters.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](SearchEndpoint.md) |

## Remarks

**See also:**

- [SearchEndpoint](SearchEndpoint.md)
- [KnownKeys](KnownKeys.md)
