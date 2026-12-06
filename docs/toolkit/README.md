[**typescript-action-template**](../README.md)

***

[typescript-action-template](../README.md) / #toolkit

# #toolkit

Exports all the modules from the toolkit.

## Classes

| Class | Description |
| ------ | ------ |
| [ActionInputs](classes/ActionInputs.md) | Represents the non-nullable action inputs for the GitHub Action. |
| [ActionRepository](classes/ActionRepository.md) | Provides methods to parse and normalize repository information from various sources. |

## Interfaces

| Interface | Description |
| ------ | ------ |
| [DryRun](interfaces/DryRun.md) | Represents the dry-run configuration for a GitHub Action. |
| [ActionRun](interfaces/ActionRun.md) | Represents the configuration for a GitHub Action that includes a `run` method. |
| [ActionConfig](interfaces/ActionConfig.md) | Represents the base configuration for a GitHub Actions run. |
| [SimpleRepository](interfaces/SimpleRepository.md) | Represents basic information about a GitHub repository. |
| [FlatAction](interfaces/FlatAction.md) | Represents a flattened view of the GitHub Action configuration and repository information. |
| [SearchItem](interfaces/SearchItem.md) | Represents a single search result item from the GitHub API. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [GitHubContext](type-aliases/GitHubContext.md) | Represents the GitHub context object provided by the `@actions/github` library. |
| [GitHubRepo](type-aliases/GitHubRepo.md) | Represents the GitHub context object provided by the `@actions/github` library. |
| [OctokitClient](type-aliases/OctokitClient.md) | Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library. |
| [Primitive](type-aliases/Primitive.md) | Represents a primitive value in TypeScript. |
| [FlatObject](type-aliases/FlatObject.md) | Represents a flat object with string keys and primitive values. |
| [AnyFunction](type-aliases/AnyFunction.md) | Represents any function type. |
| [DataOnly](type-aliases/DataOnly.md) | Extracts only the data properties (non-function properties) from a type. |
| [DataOnlyAllRequired](type-aliases/DataOnlyAllRequired.md) | Extracts only the data properties (non-function properties) from a type and makes them non-optional. |

## Functions

| Function | Description |
| ------ | ------ |
| [isOctokitAuthenticated](functions/isOctokitAuthenticated.md) | Checks if the provided Octokit client is authenticated for the given repository action. |
| [getAuth](functions/getAuth.md) | Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs. |
| [getIssueFromContext](functions/getIssueFromContext.md) | Get the issue object from the GitHub context payload. |
| [getPrFromContext](functions/getPrFromContext.md) | Get the pull request object from the GitHub context payload. |
| [searchIssuesAndPullRequests](functions/searchIssuesAndPullRequests.md) | Searches for issues and pull requests based on the provided query using the GitHub REST API. Returns a list of search result items matching the query. |
| [normalizeOptional](functions/normalizeOptional.md) | Normalizes an optional string value. |
| [kebabToCamel](functions/kebabToCamel.md) | Converts a kebab-case string to camelCase. |
