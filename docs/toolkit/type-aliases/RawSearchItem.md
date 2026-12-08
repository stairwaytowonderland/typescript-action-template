[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / RawSearchItem

# Type Alias: RawSearchItem\<E\>

```ts
type RawSearchItem<E> = KnownKeys<RestEndpointMethodTypes["search"][E]["response"]["data"]["items"][number]>;
```

Defined in: [src/toolkit/api.ts:195](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L195)

Represents the raw search item attributes for a specific search endpoint.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](SearchEndpoint.md) |

## Remarks

**See also:**

- [SearchEndpoint](SearchEndpoint.md)
- [KnownKeys](KnownKeys.md)
