[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / main

# Function: main()

```ts
function main(
   action, 
   info, 
   octokit?
): Promise<string | void>;
```

Defined in: [src/action.ts:90](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L90)

Waits for the specified number of milliseconds as defined in the action's inputs.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `action` | [`Action`](../classes/Action.md) | The instance of the Action class containing the configuration and inputs. |
| `info` | [`ActionInfo`](../interfaces/ActionInfo.md) | The object containing information about the current action run, including inputs and results. |
| `octokit?` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | Optional Octokit client for interacting with the GitHub API. |

## Returns

`Promise`\<`string` \| `void`\>

Resolves with a string indicating the result of the action.

## Remarks

**See also:** [OctokitClient](../../toolkit/api/type-aliases/OctokitClient.md)
