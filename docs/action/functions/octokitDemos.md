[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / octokitDemos

# Function: octokitDemos()

```ts
function octokitDemos(
   action, 
   info, 
   octokit?
): Promise<void>;
```

Defined in: [src/action.ts:204](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L204)

Demonstrates various Octokit API calls and updates the provided ActionInfo object with the results.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `action` | [`Action`](../classes/Action.md) | The action context. |
| `info` | [`ActionInfo`](../interfaces/ActionInfo.md) | The ActionInfo object to update with results. |
| `octokit?` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance. |

## Returns

`Promise`\<`void`\>
