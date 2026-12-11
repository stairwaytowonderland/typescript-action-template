[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / RawSearchParams

# Type Alias: RawSearchParams\<E\>

```ts
type RawSearchParams<E> = E extends unknown ? Omit<KnownKeys<RestEndpointMethodTypes["search"][E]["parameters"]>, keyof KnownKeys<RequestParameters>> : never;
```

Defined in: [src/toolkit/api.ts:150](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L150)

Represents the raw search parameters for a specific search endpoint, excluding common request parameters.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](SearchEndpoint.md) |

## Remarks

**See also:**

- [SearchEndpoint](SearchEndpoint.md)
- [KnownKeys](../../types/type-aliases/KnownKeys.md)
