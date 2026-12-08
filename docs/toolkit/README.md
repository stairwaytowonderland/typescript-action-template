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
| [FlatAction](interfaces/FlatAction.md) | Represents a flattened view of the GitHub Action configuration and repository information. |
| [DryRun](interfaces/DryRun.md) | Represents the dry-run configuration for a GitHub Action. |
| [ActionRun](interfaces/ActionRun.md) | Represents the configuration for a GitHub Action that includes a `run` method. |
| [ActionConfig](interfaces/ActionConfig.md) | Represents the base configuration for a GitHub Actions run. |
| [SimpleRepository](interfaces/SimpleRepository.md) | Represents basic information about a GitHub repository. |

## Type Aliases

| Type Alias | Description |
| ------ | ------ |
| [SearchItem](type-aliases/SearchItem.md) | Represents a single (simple) search result item from the GitHub API. |
| [GitHubContext](type-aliases/GitHubContext.md) | Represents the GitHub context object provided by the `@actions/github` library. |
| [GitHubRepo](type-aliases/GitHubRepo.md) | Represents the GitHub context object provided by the `@actions/github` library. |
| [OctokitClient](type-aliases/OctokitClient.md) | Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library. |
| [Primitive](type-aliases/Primitive.md) | Represents a primitive value in TypeScript. |
| [FlatObject](type-aliases/FlatObject.md) | Represents a flat object with string keys and primitive values. |
| [FlatObjectNonNullable](type-aliases/FlatObjectNonNullable.md) | Represents a flat object with string keys and non-nullable primitive values. |
| [AnyFunction](type-aliases/AnyFunction.md) | Represents any function type. |
| [DataOnly](type-aliases/DataOnly.md) | Extracts only the data properties (non-function properties) from a type. |
| [DataOnlyAllRequired](type-aliases/DataOnlyAllRequired.md) | Extracts only the data properties (non-function properties) from a type and makes them non-optional. |
| [DataOnlyNonUndefined](type-aliases/DataOnlyNonUndefined.md) | Extracts only the data properties (non-function properties) from a type, and excludes undefined values. |
| [DataOnlyNonNullable](type-aliases/DataOnlyNonNullable.md) | Extracts only the data properties (non-function properties) from a type, and makes them non-nullable. |

## Functions

| Function | Description |
| ------ | ------ |
| [isOctokitAuthenticated](functions/isOctokitAuthenticated.md) | Checks if the provided Octokit client is authenticated for the given repository action. |
| [getAuth](functions/getAuth.md) | Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs. |
| [getIssueFromContext](functions/getIssueFromContext.md) | Get the issue object from the GitHub context payload. |
| [getPrFromContext](functions/getPrFromContext.md) | Get the pull request object from the GitHub context payload. |
| [octokitRestSearch](functions/octokitRestSearch.md) | Executes a search query against the specified GitHub REST API search endpoint. |
| [normalizeOptional](functions/normalizeOptional.md) | Normalizes an optional string value. |
| [kebabToCamel](functions/kebabToCamel.md) | Converts a kebab-case string to camelCase. |
