[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / #toolkit/api

# #toolkit/api

GitHub API related helper functions and types for the toolkit.

Provides helper functions and types to interact with the GitHub API.

## Interfaces

| Interface | Description |
| ------ | ------ |
| [SearchParamsMap](interfaces/SearchParamsMap.md) | Query parameters accepted across GitHub search endpoints. |
| [SearchItemMap](interfaces/SearchItemMap.md) | Response item attributes returned across GitHub search endpoints. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [OctokitClient](type-aliases/OctokitClient.md) | Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library. |
| [SearchItemSimple](type-aliases/SearchItemSimple.md) | Represents a single (simple) search result item from the GitHub API. |
| [SearchEndpoint](type-aliases/SearchEndpoint.md) | Represents the available search endpoints in the GitHub REST API. |
| [RawSearchParams](type-aliases/RawSearchParams.md) | Represents the raw search parameters for a specific search endpoint, excluding common request parameters. |
| [RawSearchParamsClean](type-aliases/RawSearchParamsClean.md) | Similar to `RawSearchParams`, but explicitly omits deprecated properties from the search parameters. |
| [CombinedSearchParams](type-aliases/CombinedSearchParams.md) | Combines the raw search parameters for all search endpoints into a single type. |
| [CombinedSearchParamsClean](type-aliases/CombinedSearchParamsClean.md) | Similar to `CombinedSearchParams`, but uses `RawSearchParamsClean` to exclude deprecated properties. |
| [SearchParams](type-aliases/SearchParams.md) | Represents the search parameters for a specific search endpoint. |
| [RawSearchItem](type-aliases/RawSearchItem.md) | Represents the raw search item attributes for a specific search endpoint. |
| [SearchItem](type-aliases/SearchItem.md) | Represents a search result item for a specific search endpoint. See [SearchItemMap](interfaces/SearchItemMap.md) for the derived result item attributes. |

## Functions

| Function | Description |
| ------ | ------ |
| [isOctokitAuthenticated](functions/isOctokitAuthenticated.md) | Checks if the provided Octokit client is authenticated for the given repository action. |
| [getAuth](functions/getAuth.md) | Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs. |
| [getIssueFromContext](functions/getIssueFromContext.md) | Get the issue object from the GitHub context payload. |
| [getPrFromContext](functions/getPrFromContext.md) | Get the pull request object from the GitHub context payload. |
| [octokitRestSearch](functions/octokitRestSearch.md) | Executes a search query against the specified GitHub REST API search endpoint. |
