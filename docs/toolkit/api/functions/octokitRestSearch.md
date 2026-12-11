[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / octokitRestSearch

# Function: octokitRestSearch()

```ts
function octokitRestSearch<E>(
   endpoint, 
   params, 
   octokit
): Promise<SearchItem<E>[]>;
```

Defined in: [src/toolkit/api.ts:281](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L281)

Executes a search query against the specified GitHub REST API search endpoint.

The `params` parameter contains the search query options:

```ts
params: {
  q: string,
  sort?: "indexed" | undefined, // deprecated, use the default sorting order instead
  order?: "asc" | "desc" | undefined, // deprecated, use the default sorting order instead
  per_page?: number | undefined,
  page?: number | undefined
}
```

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* \| `"code"` \| `"commits"` \| `"issuesAndPullRequests"` \| `"labels"` \| `"repos"` \| `"topics"` \| `"users"` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `endpoint` | `E` | The name of the search endpoint to use (e.g. 'issuesAndPullRequests'). |
| `params` | [`SearchParams`](../type-aliases/SearchParams.md)\<`E`\> | The search query parameters used to find issues and pull requests. (e.g. `{ q: 'repo:owner/repo is:issue' }`) |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance used to interact with the GitHub REST API. |

## Returns

`Promise`\<[`SearchItem`](../type-aliases/SearchItem.md)\<`E`\>[]\>

A promise that resolves to an array of search result items matching the query.

## Remarks

**See also:**

- [SearchEndpoint](../type-aliases/SearchEndpoint.md) for the available search endpoints.
- [SearchParamsMap](../interfaces/SearchParamsMap.md) for the available query parameters.
- https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10
