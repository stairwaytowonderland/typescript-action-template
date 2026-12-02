[**Toolkit**](README.md)

***

[Toolkit](README.md) / action

# action

GitHub Action related classes, helper functions and types for the toolkit.

Provides types and classes to manage GitHub Action configuration and repository information.

## Classes

### `abstract` ActionInputs

Defined in: [src/toolkit/action.ts:53](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L53)

Represents the non-nullable action inputs for the GitHub Action.

#### Indexable

```ts
[key: string]: unknown
```

The action input key-value pairs.

#### Constructors

##### Constructor

```ts
new ActionInputs(inputs?, sensitiveKeys?): ActionInputs;
```

Defined in: [src/toolkit/action.ts:69](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L69)

Constructs an instance of the ActionInputs class with the provided raw inputs.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Record`\<`string`, `unknown`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | - |

###### Returns

[`ActionInputs`](#abstract-actioninputs)

#### Properties

| Property | Type | Default value | Description | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun"></a> `dryRun` | `boolean` | `false` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:57](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L57) |
| <a id="token"></a> `token?` | `string` | `undefined` | The GitHub token for authentication. | [src/toolkit/action.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L59) |

#### Accessors

##### safeInputs

###### Get Signature

```ts
get safeInputs(): Omit<ActionInputs, string>;
```

Defined in: [src/toolkit/action.ts:84](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L84)

Returns the action inputs with sensitive keys removed.

###### Returns

`Omit`\<[`ActionInputs`](#abstract-actioninputs), `string`\>

***

### ActionRepository

Defined in: [src/toolkit/action.ts:173](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L173)

Provides methods to parse and normalize repository information from various sources.

#### Implements

- [`SimpleRepository`](#simplerepository)

#### Constructors

##### Constructor

```ts
new ActionRepository(): ActionRepository;
```

Defined in: [src/toolkit/action.ts:191](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L191)

Initializes an ActionRepository instance with default values.

###### Returns

[`ActionRepository`](#actionrepository)

##### Constructor

```ts
new ActionRepository(name?, owner?): ActionRepository;
```

Defined in: [src/toolkit/action.ts:199](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L199)

Initializes an ActionRepository instance with the specified repository name and owner.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name?` | `string` | The repository name or a SimpleRepository object. |
| `owner?` | `string` | The repository owner (optional if name contains a slash). |

###### Returns

[`ActionRepository`](#actionrepository)

##### Constructor

```ts
new ActionRepository(repo): ActionRepository;
```

Defined in: [src/toolkit/action.ts:206](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L206)

Initializes an ActionRepository instance from an existing SimpleRepository object.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `repo` | [`SimpleRepository`](#simplerepository) | The SimpleRepository object containing repository information. |

###### Returns

[`ActionRepository`](#actionrepository)

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="owner"></a> `owner?` | `string` | The repository owner. | [src/toolkit/action.ts:178](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L178) |
| <a id="repo"></a> `repo?` | `string` | The repository name. | [src/toolkit/action.ts:175](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L175) |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:184](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L184)

The full repository name in the format "owner/repo".
Dynamically updates if the name or owner changes.

###### Returns

`string` \| `undefined`

The full repository name in the format "owner/repo".

###### Implementation of

[`SimpleRepository`](#simplerepository).[`fullName`](#fullname-1)

#### Methods

##### fromApiUrl()

```ts
fromApiUrl(apiUrl): this;
```

Defined in: [src/toolkit/action.ts:293](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L293)

Parses the repository owner and name from a GitHub API URL and updates the instance accordingly.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `apiUrl` | `string` |

###### Returns

`this`

###### See

https://api.github.com/repos/owner/repo

##### fromContextRepo()

```ts
fromContextRepo(context): this;
```

Defined in: [src/toolkit/action.ts:309](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L309)

Updates the repository owner and name based on the provided GitHub Actions context.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub Actions context containing repository information. |

###### Returns

`this`

## Interfaces

### ActionConfig

Defined in: [src/toolkit/action.ts:36](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L36)

Represents the base configuration for a GitHub Actions run.

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="actor"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | [src/toolkit/action.ts:44](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L44) |
| <a id="context"></a> `context` | `Context` | The GitHub context object. | [src/toolkit/action.ts:41](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L41) |
| <a id="dryrun-1"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:38](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L38) |
| <a id="repo-1"></a> `repo` | [`SimpleRepository`](#simplerepository) | The repository associated with the GitHub Action. | [src/toolkit/action.ts:47](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L47) |

***

### ActionRun

Defined in: [src/toolkit/action.ts:24](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L24)

Represents the configuration for a GitHub Action that includes a `run` method.

#### Methods

##### run()

```ts
run(): Promise<unknown>;
```

Defined in: [src/toolkit/action.ts:30](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L30)

Executes the main logic of the GitHub Action.

###### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.

***

### SimpleRepository

Defined in: [src/toolkit/action.ts:165](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L165)

Represents basic information about a GitHub repository.

Extends the Partial type to allow optional repository properties.

**References**
- https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype
- https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#mapped-types

#### Extends

- `Partial`\<[`GitHubContext`](#githubcontext)\[`"repo"`\]\>

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="fullname-1"></a> `fullName?` | `string` | The full repository name in the format "owner/repo". | - | [src/toolkit/action.ts:167](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L167) |
| <a id="owner-1"></a> `owner?` | `string` | - | `Partial.owner` | node\_modules/@actions/github/lib/context.d.ts:30 |
| <a id="repo-2"></a> `repo?` | `string` | - | `Partial.repo` | node\_modules/@actions/github/lib/context.d.ts:31 |

## Type Aliases

### GitHubContext

```ts
type GitHubContext = typeof Context;
```

Defined in: [src/toolkit/action.ts:19](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L19)

Represents the GitHub context object provided by the `@actions/github` library.

## Functions

### getSafeInputs()

```ts
function getSafeInputs<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [src/toolkit/action.ts:105](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L105)

Filters out specified keys from the action inputs object.

This is useful for removing sensitive information such as tokens from the inputs before logging or further processing.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k"></a> `K` *extends* keyof [`ActionInputs`](#abstract-actioninputs) |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | [`ActionInputs`](#abstract-actioninputs) | The action inputs object to filter. |
| ...`keys?` | `K`[] | The keys to remove from the inputs object. |

#### Returns

`Omit`\<[`ActionInputs`](#abstract-actioninputs), `K`\>

A new object with the specified keys removed from the inputs.

#### Example

```ts
const safeInputs = getSafeInputs(inputs, 'token', 'anotherKeyToRemove')
```
