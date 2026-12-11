[**Toolkit**](../README.md)

***

[Toolkit](../README.md) / #toolkit/action

# #toolkit/action

GitHub Action related classes, helper functions and types for the toolkit.

Provides types and classes to manage GitHub Action configuration and repository information.

## Classes

### `abstract` ActionInputs

Defined in: [action.ts:123](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L123)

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
new ActionInputs(sensitiveKeys?): ActionInputs;
```

Defined in: [action.ts:147](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L147)

Constructs an instance of the ActionInputs class with the provided raw inputs.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sensitiveKeys?` | `string`[] | The list of sensitive input keys that should be sanitized. |

###### Returns

[`ActionInputs`](#abstract-actioninputs)

##### Constructor

```ts
new ActionInputs(inputs?, sensitiveKeys?): ActionInputs;
```

Defined in: [action.ts:154](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L154)

Constructs an instance of the ActionInputs class with the provided raw inputs.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inputs?` | `Record`\<`string`, `unknown`\> | The raw action inputs to be sanitized and stored. |
| `sensitiveKeys?` | `string`[] | The list of sensitive input keys that should be sanitized. |

###### Returns

[`ActionInputs`](#abstract-actioninputs)

#### Properties

| Property | Modifier | Type | Default value | Description | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun"></a> `dryRun` | `public` | `boolean` | `false` | Indicates if the action should run in dry-run mode. | [action.ts:127](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L127) |
| <a id="token"></a> `token?` | `public` | `string` | `undefined` | The GitHub token for authentication. | [action.ts:129](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L129) |
| <a id="default_sensitive_keys"></a> `DEFAULT_SENSITIVE_KEYS` | `static readonly` | `string`[] | `...` | The list of sensitive input keys that should be sanitized. | [action.ts:135](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L135) |
| <a id="safe_input_behavior"></a> `SAFE_INPUT_BEHAVIOR` | `static readonly` | `"merge"` \| `"override"` | `'merge'` | Defines the behavior for handling safe input keys. - 'merge': Merge the provided sensitive keys with the default ones. - 'override': (Not implemented) Override the default sensitive keys with the provided ones. | [action.ts:141](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L141) |

#### Methods

##### getSensitiveKeys()

```ts
getSensitiveKeys(): string[];
```

Defined in: [action.ts:204](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L204)

###### Returns

`string`[]

An array of sensitive input keys for this instance.

##### safeInputs()

```ts
safeInputs<K>(...keys): ReturnType<typeof safe>;
```

Defined in: [action.ts:174](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L174)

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

Defined in: [action.ts:210](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L210)

###### Returns

`string`

A string representation of the action inputs with sensitive keys removed.

##### safe()

```ts
static safe<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [action.ts:227](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L227)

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

Defined in: [action.ts:288](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L288)

Provides methods to parse and normalize repository information from various sources.

#### Example

```ts
new ActionRepository('owner/repo') // => { owner: 'owner', repo: 'repo' }
new ActionRepository('repo') // => { owner: undefined, repo: 'repo' }
new ActionRepository('owner/') // => { owner: 'owner', repo: undefined }
new ActionRepository({ repo: 'owner/repo' }) // => { owner: 'owner', repo: 'repo' }
```

#### Implements

- [`SimpleRepository`](#simplerepository)

#### Constructors

##### Constructor

```ts
new ActionRepository(): ActionRepository;
```

Defined in: [action.ts:307](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L307)

Initializes an ActionRepository instance with default values.

###### Returns

[`ActionRepository`](#actionrepository)

##### Constructor

```ts
new ActionRepository(name?, owner?): ActionRepository;
```

Defined in: [action.ts:314](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L314)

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

Defined in: [action.ts:320](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L320)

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
| <a id="owner"></a> `owner?` | `string` | The repository owner. | [action.ts:292](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L292) |
| <a id="repo"></a> `repo?` | `string` | The repository name. | [action.ts:290](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L290) |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [action.ts:297](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L297)

The full repository name in the format "owner/repo".
Dynamically updates if the name or owner changes.

###### Returns

`string` \| `undefined`

###### Implementation of

[`SimpleRepository`](#simplerepository).[`fullName`](#fullname-2)

#### Methods

##### fromApiUrl()

```ts
fromApiUrl(apiUrl): this;
```

Defined in: [action.ts:419](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L419)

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

Defined in: [action.ts:434](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L434)

Updates the repository owner and name based on the provided GitHub Actions context.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub Actions context containing repository information. |

###### Returns

`this`

## Interfaces

### ActionConfig

Defined in: [action.ts:104](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L104)

Represents the base configuration for a GitHub Actions run.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="actor"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | - | [action.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L118) |
| <a id="context"></a> `context` | `Context` | The GitHub context object. **See** [GitHubContext](#githubcontext) | - | [action.ts:110](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L110) |
| <a id="dryrun-1"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88) |
| <a id="repo-1"></a> `repo` | [`SimpleRepository`](#simplerepository) | The repository associated with the GitHub Action. **See** [SimpleRepository](#simplerepository) | - | [action.ts:116](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L116) |

***

### ActionRun

Defined in: [action.ts:93](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L93)

Represents the configuration for a GitHub Action that includes a `run` method.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun-2"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88) |

#### Methods

##### run()

```ts
run(): Promise<unknown>;
```

Defined in: [action.ts:99](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L99)

Executes the main logic of the GitHub Action.

###### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.

***

### DryRun

Defined in: [action.ts:86](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L86)

Represents the dry-run configuration for a GitHub Action.

#### Extended by

- [`ActionRun`](#actionrun)
- [`ActionConfig`](#actionconfig)

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="dryrun-4"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88) |

***

### FlatAction

Defined in: [action.ts:82](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L82)

Represents a flattened view of the GitHub Action configuration and repository information.

Combines the action configuration, repository information, and flattened object structure into a single type.

> [!NOTE]
>
> The full *extends* clause of `FlatAction` ...
>
> ```ts
> DataOnly<
>   Omit<ActionConfig, 'context' | 'repo'> & Omit<ActionRepository, 'fullName'> & FlatObject
> >
> ```
>
> > [!TIP]
> >
> > To ensure all values are non-nullable, either:
> > 1. use `DataOnlyNonNullable<FlatAction>` to ensure all data properties are non-nullable.
> >     ```ts
> >     type FlatActionNonNullable = DataOnlyNonNullable<FlatAction>
> >     ```
> > 1. use `FlatObjectNonNullable` (instead of, or in conjunction with `FlatObject`)
> >     ```ts
> >     interface FlatActionNonNullable extends FlatAction & FlatObjectNonNullable {
> >       fullName?: string
> >     }
> >     ```
> > 1. add `& Record<string, NonNullable<Primitive>>` to the *extends* clause.
> >     ```ts
> >     interface FlatActionNonNullable extends FlatAction & Record<string, NonNullable<Primitive>> {
> >       fullName?: string
> >     }
> >     ```
> > 1. create a new derived type (or interface) that enforces non-nullable values:
> >     ```ts
> >     // Type alias
> >     type FlatActionNonNullable = FlatAction & FlatObjectNonNullable & {
> >       fullName?: string
> >     }
> >
> >     // Interface approach using Record<string, NonNullable<Primitive>>
> >     interface FlatActionNonNullableAlt extends FlatAction {
> >       [key: string]: NonNullable<Primitive>
> >       fullName?: string
> >     }
> >     ```

#### Remarks

**See also:**

- [FlatObject](types.md#flatobject)
- [ActionConfig](#actionconfig)
- [ActionRepository](#actionrepository)

#### Extends

- [`DataOnly`](types.md#dataonly)\<`Omit`\<[`ActionConfig`](#actionconfig), `"context"` \| `"repo"`\> & [`ActionRepository`](#actionrepository) & [`FlatObject`](types.md#flatobject)\>

#### Indexable

```ts
[key: string]: Primitive
```

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="actor-1"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | [`ActionConfig`](#actionconfig).[`actor`](#actor) | [action.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L118) |
| <a id="dryrun-5"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88) |
| <a id="fullname-1"></a> `fullName` | `string` \| `undefined` | - | `DataOnly.fullName` | [action.ts:297](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L297) |
| <a id="owner-1"></a> `owner?` | `string` | The repository owner. | [`ActionRepository`](#actionrepository).[`owner`](#owner) | [action.ts:292](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L292) |
| <a id="repo-2"></a> `repo?` | `string` | The repository name. | [`ActionRepository`](#actionrepository).[`repo`](#repo) | [action.ts:290](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L290) |

***

### SimpleRepository

Defined in: [action.ts:273](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L273)

Represents basic information about a GitHub repository.

Extends the Partial type to allow optional repository properties.

#### Remarks

**See also:**

- [GitHubContext](#githubcontext)

**More information:**
- https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype
- https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#mapped-types

#### Extends

- [`GitHubRepo`](#githubrepo)

#### Properties

| Property | Type | Inherited from | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="owner-2"></a> `owner?` | `string` | `GitHubRepo.owner` | ../../node\_modules/@actions/github/lib/context.d.ts:30 |
| <a id="repo-3"></a> `repo?` | `string` | `GitHubRepo.repo` | ../../node\_modules/@actions/github/lib/context.d.ts:31 |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [action.ts:275](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L275)

The full repository name in the format "owner/repo".

###### Returns

`string` \| `undefined`

## Type Aliases

### GitHubContext

```ts
type GitHubContext = typeof Context;
```

Defined in: [action.ts:18](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L18)

Represents the GitHub context object provided by the `@actions/github` library.

***

### GitHubRepo

```ts
type GitHubRepo = Partial<GitHubContext["repo"]>;
```

Defined in: [action.ts:22](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L22)

Represents the GitHub context object provided by the `@actions/github` library.
