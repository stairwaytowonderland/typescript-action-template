[**Toolkit**](README.md)

***

[Toolkit](README.md) / action

# action

GitHub Action related classes, helper functions and types for the toolkit.

Provides types and classes to manage GitHub Action configuration and repository information.

## Classes

### `abstract` ActionInputs

Defined in: [src/toolkit/action.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L59)

Represents the non-nullable action inputs for the GitHub Action.

#### Implements

- [`DryRun`](#dryrun-3)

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

Defined in: [src/toolkit/action.ts:87](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L87)

Constructs an instance of the ActionInputs class with the provided raw inputs.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Record`\<`string`, `unknown`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | - |

###### Returns

[`ActionInputs`](#abstract-actioninputs)

#### Properties

| Property | Modifier | Type | Default value | Description | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun"></a> `dryRun` | `public` | `boolean` | `false` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:63](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L63) |
| <a id="token"></a> `token?` | `public` | `string` | `undefined` | The GitHub token for authentication. | [src/toolkit/action.ts:65](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L65) |
| <a id="default_sensitive_keys"></a> `DEFAULT_SENSITIVE_KEYS` | `static readonly` | `string`[] | `...` | The list of sensitive input keys that should be sanitized. | [src/toolkit/action.ts:73](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L73) |
| <a id="safe_input_behavior"></a> `SAFE_INPUT_BEHAVIOR` | `static readonly` | `"merge"` \| `"override"` | `'merge'` | Defines the behavior for handling safe input keys. - 'merge': Merge the provided sensitive keys with the default ones. - 'override': (Not implemented) Override the default sensitive keys with the provided ones. | [src/toolkit/action.ts:80](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L80) |

#### Methods

##### getSensitiveKeys()

```ts
getSensitiveKeys(): string[];
```

Defined in: [src/toolkit/action.ts:138](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L138)

###### Returns

`string`[]

An array of sensitive input keys for this instance.

##### safeInputs()

```ts
safeInputs<K>(...keys): ReturnType<typeof safe>;
```

Defined in: [src/toolkit/action.ts:105](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L105)

Returns the action inputs with the specified keys removed.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k"></a> `K` *extends* keyof [`ActionInputs`](#abstract-actioninputs) |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`keys` | `K`[] | The keys to remove from the action inputs. |

###### Returns

`ReturnType`\<*typeof* [`safe`](#safe)\>

A new object with the specified keys removed.

##### toString()

```ts
toString(): string;
```

Defined in: [src/toolkit/action.ts:145](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L145)

###### Returns

`string`

A string representation of the action inputs with sensitive keys removed.

##### safe()

```ts
static safe<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [src/toolkit/action.ts:161](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L161)

Filters out specified keys from the action inputs object.

This is useful for removing sensitive information such as tokens from the inputs before logging or further processing.

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-k-1"></a> `K` *extends* keyof [`ActionInputs`](#abstract-actioninputs) |

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | [`ActionInputs`](#abstract-actioninputs) | The action inputs object to filter. |
| ...`keys?` | `K`[] | The keys to remove from the inputs object. |

###### Returns

`Omit`\<[`ActionInputs`](#abstract-actioninputs), `K`\>

A new object with the specified keys removed from the inputs.

###### Example

```ts
const safeInputs = ActionInputs.safe(inputs, 'token', 'anotherKeyToRemove')
```

***

### ActionRepository

Defined in: [src/toolkit/action.ts:210](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L210)

Provides methods to parse and normalize repository information from various sources.

#### Implements

- [`SimpleRepository`](#simplerepository)

#### Constructors

##### Constructor

```ts
new ActionRepository(): ActionRepository;
```

Defined in: [src/toolkit/action.ts:231](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L231)

Initializes an ActionRepository instance with default values.

###### Returns

[`ActionRepository`](#actionrepository)

##### Constructor

```ts
new ActionRepository(name?, owner?): ActionRepository;
```

Defined in: [src/toolkit/action.ts:239](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L239)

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

Defined in: [src/toolkit/action.ts:246](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L246)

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
| <a id="owner"></a> `owner?` | `string` | The repository owner. | [src/toolkit/action.ts:214](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L214) |
| <a id="repo"></a> `repo?` | `string` | The repository name. | [src/toolkit/action.ts:212](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L212) |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:220](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L220)

The full repository name in the format "owner/repo".
Dynamically updates if the name or owner changes.

###### Returns

`string` \| `undefined`

The full repository name in the format "owner/repo".

###### Implementation of

[`SimpleRepository`](#simplerepository).[`fullName`](#fullname-2)

#### Methods

##### fromApiUrl()

```ts
fromApiUrl(apiUrl): this;
```

Defined in: [src/toolkit/action.ts:334](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L334)

Parses the repository owner and name from a GitHub API URL and updates the instance accordingly.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `apiUrl` | `string` |

###### Returns

`this`

###### Remarks

**See also:** https://api.github.com/repos/owner/repo

##### fromContextRepo()

```ts
fromContextRepo(context): this;
```

Defined in: [src/toolkit/action.ts:350](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L350)

Updates the repository owner and name based on the provided GitHub Actions context.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub Actions context containing repository information. |

###### Returns

`this`

## Interfaces

### ActionConfig

Defined in: [src/toolkit/action.ts:39](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L39)

Represents the base configuration for a GitHub Actions run.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="actor"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | - | [src/toolkit/action.ts:53](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L53) |
| <a id="context"></a> `context` | `Context` | The GitHub context object. **See** [GitHubContext](types.md#githubcontext) | - | [src/toolkit/action.ts:45](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L45) |
| <a id="dryrun-1"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L21) |
| <a id="repo-1"></a> `repo` | [`SimpleRepository`](#simplerepository) | The repository associated with the GitHub Action. **See** [SimpleRepository](#simplerepository) | - | [src/toolkit/action.ts:51](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L51) |

***

### ActionRun

Defined in: [src/toolkit/action.ts:27](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L27)

Represents the configuration for a GitHub Action that includes a `run` method.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun-2"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L21) |

#### Methods

##### run()

```ts
run(): Promise<unknown>;
```

Defined in: [src/toolkit/action.ts:33](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L33)

Executes the main logic of the GitHub Action.

###### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.

***

### DryRun

Defined in: [src/toolkit/action.ts:19](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L19)

Represents the dry-run configuration for a GitHub Action.

#### Extended by

- [`ActionRun`](#actionrun)
- [`ActionConfig`](#actionconfig)

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="dryrun-4"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L21) |

***

### FlatAction

Defined in: [src/toolkit/action.ts:383](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L383)

Represents a flattened view of the GitHub Action configuration and repository information.

Combines the action configuration, repository information, and flattened object structure into a single type.

Defined alongside [ActionConfig](#actionconfig) and [ActionRepository](#actionrepository) to avoid circular references.

#### Remarks

**See also:**
- [FlatObject](types.md#flatobject)
- [GitHubContext](types.md#githubcontext)
- [DataOnlyAllRequired](types.md#dataonlyallrequired)

#### Indexable

```ts
[key: string]: Primitive
```

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="actor-1"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | [src/toolkit/action.ts:53](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L53) |
| <a id="dryrun-5"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L21) |
| <a id="fullname-1"></a> `fullName` | `string` \| `undefined` | The full name of the repository (e.g., "owner/repo"). | [src/toolkit/action.ts:220](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L220) |
| <a id="owner-1"></a> `owner` | `string` | The owner of the repository. | [src/toolkit/action.ts:214](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L214) |
| <a id="repo-2"></a> `repo` | `string` | The name of the repository. | [src/toolkit/action.ts:212](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L212) |

***

### SimpleRepository

Defined in: [src/toolkit/action.ts:202](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L202)

Represents basic information about a GitHub repository.

Extends the Partial type to allow optional repository properties.

#### Remarks

**See also:**
- [GitHubContext](types.md#githubcontext)

**More information:**
- https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype
- https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#mapped-types

#### Extends

- [`GitHubRepo`](types.md#githubrepo)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="fullname-2"></a> `fullName?` | `string` | The full repository name in the format "owner/repo". | - | [src/toolkit/action.ts:204](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L204) |
| <a id="owner-2"></a> `owner?` | `string` | - | `GitHubRepo.owner` | node\_modules/@actions/github/lib/context.d.ts:30 |
| <a id="repo-3"></a> `repo?` | `string` | - | `GitHubRepo.repo` | node\_modules/@actions/github/lib/context.d.ts:31 |
