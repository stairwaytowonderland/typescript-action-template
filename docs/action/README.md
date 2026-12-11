[**typescript-action-template**](../README.md)

***

[typescript-action-template](../README.md) / action

# action

Action logic

Contains the main logic for the GitHub Action

## Example

```ts
import { Action, Inputs } from './action.js'
const inputs = new Inputs()
const action = new Action({ inputs })
await action.run()
```

## Classes

| Class | Description |
| ------ | ------ |
| [Inputs](classes/Inputs.md) | Represents the sanitized action inputs. |
| [Action](classes/Action.md) | Main action class for the GitHub Action. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [ActionInfo](interfaces/ActionInfo.md) | Represents a flat configuration for the GitHub Action. |

## Functions

| Function | Description |
| ------ | ------ |
| [main](functions/main.md) | Waits for the specified number of milliseconds as defined in the action's inputs. |
| [wait](functions/wait.md) | Waits for a number of milliseconds. |
| [octokitDemos](functions/octokitDemos.md) | Demonstrates various Octokit API calls and updates the provided ActionInfo object with the results. |
| [writeJobSummary](functions/writeJobSummary.md) | Writes the job summary to the GitHub Actions summary. |
| [debug](functions/debug.md) | Debug function for the action. |
