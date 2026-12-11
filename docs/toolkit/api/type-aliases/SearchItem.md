[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / SearchItem

# Type Alias: SearchItem\<E\>

```ts
type SearchItem<E> = Pick<SearchItemMap, Extract<keyof SearchItemMap, keyof RawSearchItem<E>>> & RawSearchItem<E>;
```

Defined in: [src/toolkit/api.ts:249](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L249)

Represents a search result item for a specific search endpoint.
See [SearchItemMap](../interfaces/SearchItemMap.md) for the derived result item attributes.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](SearchEndpoint.md) |

## Remarks

**See also:** [RawSearchItem](RawSearchItem.md)

**See also:**

- [SearchEndpoint](SearchEndpoint.md)
- [RawSearchItem](RawSearchItem.md)
- [SearchItemMap](../interfaces/SearchItemMap.md)
