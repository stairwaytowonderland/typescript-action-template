[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / #toolkit/action

# #toolkit/action

GitHub Action related classes, helper functions and types for the toolkit.

Provides types and classes to manage GitHub Action configuration and repository information.

## Classes

| Class | Description |
| ------ | ------ |
| [ActionInputs](classes/ActionInputs.md) | Represents the non-nullable action inputs for the GitHub Action. |
| [ActionRepository](classes/ActionRepository.md) | Provides methods to parse and normalize repository information from various sources. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [FlatAction](interfaces/FlatAction.md) | Represents a flattened view of the GitHub Action configuration and repository information. |
| [DryRun](interfaces/DryRun.md) | Represents the dry-run configuration for a GitHub Action. |
| [ActionRun](interfaces/ActionRun.md) | Represents the configuration for a GitHub Action that includes a `run` method. |
| [ActionConfig](interfaces/ActionConfig.md) | Represents the base configuration for a GitHub Actions run. |
| [SimpleRepository](interfaces/SimpleRepository.md) | Represents basic information about a GitHub repository. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [GitHubContext](type-aliases/GitHubContext.md) | Represents the GitHub context object provided by the `@actions/github` library. |
| [GitHubRepo](type-aliases/GitHubRepo.md) | Represents the GitHub context object provided by the `@actions/github` library. |
