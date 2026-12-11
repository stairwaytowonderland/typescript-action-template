[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / getAuth

# Function: getAuth()

```ts
function getAuth(token?): Promise<
  | Octokit & Api & {
  paginate: PaginateInterface;
}
| undefined>;
```

Defined in: [src/toolkit/api.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L59)

Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs.

If the environment is set to 'test', the function will skip live GitHub API authentication and return a mock Octokit client.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `token?` | `string` | Optional GitHub token to use for authentication. If not provided, it will be read from the action inputs. |

## Returns

`Promise`\<
  \| `Octokit` & `Api` & \{
  `paginate`: `PaginateInterface`;
\}
  \| `undefined`\>

A promise that resolves to an authenticated Octokit client instance, or undefined if authentication fails.
