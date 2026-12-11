[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / SearchEndpoint

# Type Alias: SearchEndpoint

```ts
type SearchEndpoint = keyof RestEndpointMethodTypes["search"];
```

Defined in: [src/toolkit/api.ts:140](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L140)

Represents the available search endpoints in the GitHub REST API.

> [!NOTE]
>
> Leveraging `@octokit/plugin-rest-endpoint-methods`:
>
> ```ts
> import type { RestEndpointMethodTypes } from '@octokit/plugin-rest-endpoint-methods'
> ```
