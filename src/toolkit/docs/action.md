[**Toolkit**](README.md)

***

[Toolkit](README.md) / action

# action

GitHub Action related classes, helper functions and types for the toolkit.

Provides types and classes to manage GitHub Action configuration and repository information.

## Classes

### `abstract` ActionInputs

Defined in: [src/toolkit/action.ts:56](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L56)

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

Defined in: [src/toolkit/action.ts:84](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L84)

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
| <a id="dryrun"></a> `dryRun` | `public` | `boolean` | `false` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:60](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L60) |
| <a id="token"></a> `token?` | `public` | `string` | `undefined` | The GitHub token for authentication. | [src/toolkit/action.ts:62](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L62) |
| <a id="default_sensitive_keys"></a> `DEFAULT_SENSITIVE_KEYS` | `static readonly` | `string`[] | `...` | The list of sensitive input keys that should be sanitized. | [src/toolkit/action.ts:70](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L70) |
| <a id="safe_input_behavior"></a> `SAFE_INPUT_BEHAVIOR` | `static readonly` | `"merge"` \| `"override"` | `'merge'` | Defines the behavior for handling safe input keys. - 'merge': Merge the provided sensitive keys with the default ones. - 'override': (Not implemented) Override the default sensitive keys with the provided ones. | [src/toolkit/action.ts:77](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L77) |

#### Methods

##### safeInputs()

```ts
safeInputs<K>(...keys): ReturnType<typeof safe>;
```

Defined in: [src/toolkit/action.ts:102](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L102)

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

Defined in: [src/toolkit/action.ts:135](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L135)

###### Returns

`string`

A string representation of the action inputs with sensitive keys removed.

##### safe()

```ts
static safe<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [src/toolkit/action.ts:151](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L151)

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

Defined in: [src/toolkit/action.ts:238](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L238)

Provides methods to parse and normalize repository information from various sources.

#### Implements

- [`SimpleRepository`](#simplerepository)

#### Constructors

##### Constructor

```ts
new ActionRepository(): ActionRepository;
```

Defined in: [src/toolkit/action.ts:255](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L255)

Initializes an ActionRepository instance with default values.

###### Returns

[`ActionRepository`](#actionrepository)

##### Constructor

```ts
new ActionRepository(name?, owner?): ActionRepository;
```

Defined in: [src/toolkit/action.ts:263](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L263)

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

Defined in: [src/toolkit/action.ts:270](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L270)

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
| <a id="owner"></a> `owner?` | `string` | The repository owner. | [src/toolkit/action.ts:242](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L242) |
| <a id="repo"></a> `repo?` | `string` | The repository name. | [src/toolkit/action.ts:240](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L240) |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:248](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L248)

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

Defined in: [src/toolkit/action.ts:357](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L357)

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

Defined in: [src/toolkit/action.ts:373](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L373)

Updates the repository owner and name based on the provided GitHub Actions context.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub Actions context containing repository information. |

###### Returns

`this`

## Interfaces

### ActionConfig

Defined in: [src/toolkit/action.ts:44](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L44)

Represents the base configuration for a GitHub Actions run.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="actor"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | - | [src/toolkit/action.ts:48](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L48) |
| <a id="context"></a> `context` | `Context` | The GitHub context object. | - | [src/toolkit/action.ts:46](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L46) |
| <a id="dryrun-1"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:26](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L26) |
| <a id="repo-1"></a> `repo` | [`SimpleRepository`](#simplerepository) | The repository associated with the GitHub Action. | - | [src/toolkit/action.ts:50](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L50) |

***

### ActionRun

Defined in: [src/toolkit/action.ts:32](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L32)

Represents the configuration for a GitHub Action that includes a `run` method.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun-2"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:26](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L26) |

#### Methods

##### run()

```ts
run(): Promise<unknown>;
```

Defined in: [src/toolkit/action.ts:38](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L38)

Executes the main logic of the GitHub Action.

###### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.

***

### DryRun

Defined in: [src/toolkit/action.ts:24](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L24)

Represents the dry-run configuration for a GitHub Action.

#### Extended by

- [`ActionRun`](#actionrun)
- [`ActionConfig`](#actionconfig)

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="dryrun-4"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:26](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L26) |

***

### SimpleRepository

Defined in: [src/toolkit/action.ts:230](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L230)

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
| <a id="fullname-1"></a> `fullName?` | `string` | The full repository name in the format "owner/repo". | - | [src/toolkit/action.ts:232](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L232) |
| <a id="owner-1"></a> `owner?` | `string` | - | `Partial.owner` | node\_modules/@actions/github/lib/context.d.ts:30 |
| <a id="repo-2"></a> `repo?` | `string` | - | `Partial.repo` | node\_modules/@actions/github/lib/context.d.ts:31 |

## Type Aliases

### GitHubContext

```ts
type GitHubContext = typeof Context;
```

Defined in: [src/toolkit/action.ts:19](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L19)

Represents the GitHub context object provided by the `@actions/github` library.
