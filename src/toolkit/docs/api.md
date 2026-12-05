[**Toolkit**](README.md)

***

[Toolkit](README.md) / api

# api

GitHub API related helper functions and types for the toolkit.

Provides helper functions and types to interact with the GitHub API.

## Interfaces

### SearchItem

Defined in: [src/toolkit/api.ts:101](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L101)

Represents a single search result item from the GitHub API.

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="created_at"></a> `created_at` | `Date` | The date and time when the issue or pull request was created. | [src/toolkit/api.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L118) |
| <a id="html_url"></a> `html_url` | `string` | The URL of the issue or pull request on GitHub. | [src/toolkit/api.ts:114](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L114) |
| <a id="labels"></a> `labels` | \{ `name`: `string`; \}[] | The labels associated with the issue or pull request. | [src/toolkit/api.ts:107](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L107) |
| <a id="node_id"></a> `node_id` | `string` | The unique node ID of the search result item. | [src/toolkit/api.ts:103](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L103) |
| <a id="number"></a> `number` | `number` | The issue or pull request number. | [src/toolkit/api.ts:105](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L105) |
| <a id="repository_url"></a> `repository_url` | `string` | The URL of the repository containing the issue or pull request. | [src/toolkit/api.ts:116](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L116) |
| <a id="title"></a> `title` | `string` | The title of the issue or pull request. | [src/toolkit/api.ts:112](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L112) |

## Type Aliases

### OctokitClient

```ts
type OctokitClient = ReturnType<typeof github.getOctokit>;
```

Defined in: [src/toolkit/api.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L21)

Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library.

## Functions

### getAuth()

```ts
function getAuth(token?): Promise<
  | Octokit & Api & {
  paginate: PaginateInterface;
}
| undefined>;
```

Defined in: [src/toolkit/api.ts:61](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L61)

Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs.

If the environment is set to 'test', the function will skip live GitHub API authentication and return a mock Octokit client.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `token?` | `string` | Optional GitHub token to use for authentication. If not provided, it will be read from the action inputs. |

#### Returns

`Promise`\<
  \| `Octokit` & `Api` & \{
  `paginate`: `PaginateInterface`;
\}
  \| `undefined`\>

A promise that resolves to an authenticated Octokit client instance, or undefined if authentication fails.

***

### getIssueFromContext()

```ts
function getIssueFromContext(context?): 
  | {
[key: string]: any;
  number: number;
  body?: string;
  html_url?: string;
}
  | undefined;
```

Defined in: [src/toolkit/api.ts:83](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L83)

Get the issue object from the GitHub context payload.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `context?` | `Context` | `github.context` | The GitHub context object containing the payload for the current action. |

#### Returns

  \| \{
\[`key`: `string`\]: `any`;
  `number`: `number`;
  `body?`: `string`;
  `html_url?`: `string`;
\}
  \| `undefined`

The issue object from the GitHub context payload, or undefined if not present.

***

### getPrFromContext()

```ts
function getPrFromContext(context?): 
  | {
[key: string]: any;
  number: number;
  body?: string;
  html_url?: string;
}
  | undefined;
```

Defined in: [src/toolkit/api.ts:91](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L91)

Get the pull request object from the GitHub context payload.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `context?` | `Context` | `github.context` | The GitHub context object containing the payload for the current action. |

#### Returns

  \| \{
\[`key`: `string`\]: `any`;
  `number`: `number`;
  `body?`: `string`;
  `html_url?`: `string`;
\}
  \| `undefined`

The pull request object from the GitHub context payload, or undefined if not present.

***

### isOctokitAuthenticated()

```ts
function isOctokitAuthenticated(octokit, failOnError?): Promise<boolean>;
```

Defined in: [src/toolkit/api.ts:35](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L35)

Checks if the provided Octokit client is authenticated for the given repository action.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | `undefined` | The Octokit client to check authentication for. |
| `failOnError?` | `boolean` | `false` | Whether to throw an error if authentication fails. Defaults to false. |

#### Returns

`Promise`\<`boolean`\>

A promise that resolves to true if authenticated, false otherwise.

#### Throws

Error if authentication fails and `failOnError` is set to true.

***

### searchIssuesAndPullRequests()

```ts
function searchIssuesAndPullRequests(query, octokit): Promise<SearchItem[]>;
```

Defined in: [src/toolkit/api.ts:131](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L131)

Searches for issues and pull requests based on the provided query using the GitHub REST API.
Returns a list of search result items matching the query.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `query` | `string` | The search query string used to find issues and pull requests. |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance used to interact with the GitHub REST API. |

#### Returns

`Promise`\<[`SearchItem`](#searchitem)[]\>

A promise that resolves to an array of search result items matching the query.

#### See

https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10#search-issues-and-pull-requests
