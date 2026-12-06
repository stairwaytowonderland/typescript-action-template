[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / searchIssuesAndPullRequests

# Function: searchIssuesAndPullRequests()

```ts
function searchIssuesAndPullRequests(query, octokit): Promise<SearchItem[]>;
```

Defined in: [src/toolkit/api.ts:123](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L123)

Searches for issues and pull requests based on the provided query using the GitHub REST API.
Returns a list of search result items matching the query.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `query` | `string` | The search query string used to find issues and pull requests. |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance used to interact with the GitHub REST API. |

## Returns

`Promise`\<[`SearchItem`](../interfaces/SearchItem.md)[]\>

A promise that resolves to an array of search result items matching the query.

## Remarks

**See also:**  https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10#search-issues-and-pull-requests
