[**Toolkit**](README.md)

***

[Toolkit](README.md) / action

# action

GitHub Action related classes, helper functions and types for the toolkit.

Provides types and classes to manage GitHub Action configuration and repository information.

## Classes

### `abstract` ActionInputs

Defined in: [src/toolkit/action.ts:120](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L120)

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

Defined in: [src/toolkit/action.ts:144](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L144)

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
| <a id="dryrun"></a> `dryRun` | `public` | `boolean` | `false` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:124](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L124) |
| <a id="token"></a> `token?` | `public` | `string` | `undefined` | The GitHub token for authentication. | [src/toolkit/action.ts:126](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L126) |
| <a id="default_sensitive_keys"></a> `DEFAULT_SENSITIVE_KEYS` | `static readonly` | `string`[] | `...` | The list of sensitive input keys that should be sanitized. | [src/toolkit/action.ts:132](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L132) |
| <a id="safe_input_behavior"></a> `SAFE_INPUT_BEHAVIOR` | `static readonly` | `"merge"` \| `"override"` | `'merge'` | Defines the behavior for handling safe input keys. - 'merge': Merge the provided sensitive keys with the default ones. - 'override': (Not implemented) Override the default sensitive keys with the provided ones. | [src/toolkit/action.ts:138](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L138) |

#### Methods

##### getSensitiveKeys()

```ts
getSensitiveKeys(): string[];
```

Defined in: [src/toolkit/action.ts:195](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L195)

###### Returns

`string`[]

An array of sensitive input keys for this instance.

##### safeInputs()

```ts
safeInputs<K>(...keys): ReturnType<typeof safe>;
```

Defined in: [src/toolkit/action.ts:165](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L165)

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

Defined in: [src/toolkit/action.ts:201](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L201)

###### Returns

`string`

A string representation of the action inputs with sensitive keys removed.

##### safe()

```ts
static safe<K>(inputs?, ...keys): Omit<ActionInputs, K>;
```

Defined in: [src/toolkit/action.ts:216](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L216)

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

Defined in: [src/toolkit/action.ts:275](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L275)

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

Defined in: [src/toolkit/action.ts:294](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L294)

Initializes an ActionRepository instance with default values.

###### Returns

[`ActionRepository`](#actionrepository)

##### Constructor

```ts
new ActionRepository(name?, owner?): ActionRepository;
```

Defined in: [src/toolkit/action.ts:301](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L301)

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

Defined in: [src/toolkit/action.ts:307](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L307)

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
| <a id="owner"></a> `owner?` | `string` | The repository owner. | [src/toolkit/action.ts:279](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L279) |
| <a id="repo"></a> `repo?` | `string` | The repository name. | [src/toolkit/action.ts:277](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L277) |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:284](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L284)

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

Defined in: [src/toolkit/action.ts:406](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L406)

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

Defined in: [src/toolkit/action.ts:421](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L421)

Updates the repository owner and name based on the provided GitHub Actions context.

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub Actions context containing repository information. |

###### Returns

`this`

## Interfaces

### ActionConfig

Defined in: [src/toolkit/action.ts:101](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L101)

Represents the base configuration for a GitHub Actions run.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="actor"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | - | [src/toolkit/action.ts:115](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L115) |
| <a id="context"></a> `context` | `Context` | The GitHub context object. **See** [GitHubContext](types.md#githubcontext) | - | [src/toolkit/action.ts:107](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L107) |
| <a id="dryrun-1"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85) |
| <a id="repo-1"></a> `repo` | [`SimpleRepository`](#simplerepository) | The repository associated with the GitHub Action. **See** [SimpleRepository](#simplerepository) | - | [src/toolkit/action.ts:113](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L113) |

***

### ActionRun

Defined in: [src/toolkit/action.ts:90](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L90)

Represents the configuration for a GitHub Action that includes a `run` method.

#### Extends

- [`DryRun`](#dryrun-3)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="dryrun-2"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85) |

#### Methods

##### run()

```ts
run(): Promise<unknown>;
```

Defined in: [src/toolkit/action.ts:96](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L96)

Executes the main logic of the GitHub Action.

###### Returns

`Promise`\<`unknown`\>

A promise that resolves when the action has completed its run.

***

### DryRun

Defined in: [src/toolkit/action.ts:83](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L83)

Represents the dry-run configuration for a GitHub Action.

#### Extended by

- [`ActionRun`](#actionrun)
- [`ActionConfig`](#actionconfig)

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="dryrun-4"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85) |

***

### FlatAction

Defined in: [src/toolkit/action.ts:70](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L70)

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

- [`DataOnly`](types.md#dataonly)\<`Omit`\<[`ActionConfig`](#actionconfig), `"context"` \| `"repo"`\> & `Omit`\<[`ActionRepository`](#actionrepository), `"fullName"`\> & [`FlatObject`](types.md#flatobject)\>

#### Indexable

```ts
[key: string]: Primitive
```

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="actor-1"></a> `actor` | `string` | The actor (user) who triggered the GitHub Action. | [`ActionConfig`](#actionconfig).[`actor`](#actor) | [src/toolkit/action.ts:115](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L115) |
| <a id="dryrun-5"></a> `dryRun` | `boolean` | Indicates if the action should run in dry-run mode. | [`DryRun`](#dryrun-3).[`dryRun`](#dryrun-4) | [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85) |
| <a id="fullname-1"></a> `fullName?` | `string` | The full repository name in the format 'owner/repo'. | - | [src/toolkit/action.ts:74](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L74) |
| <a id="owner-1"></a> `owner?` | `string` | The repository owner. | [`ActionRepository`](#actionrepository).[`owner`](#owner) | [src/toolkit/action.ts:279](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L279) |
| <a id="repo-2"></a> `repo?` | `string` | The repository name. | [`ActionRepository`](#actionrepository).[`repo`](#repo) | [src/toolkit/action.ts:277](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L277) |

***

### SimpleRepository

Defined in: [src/toolkit/action.ts:262](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L262)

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

| Property | Type | Inherited from | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="owner-2"></a> `owner?` | `string` | `GitHubRepo.owner` | node\_modules/@actions/github/lib/context.d.ts:30 |
| <a id="repo-3"></a> `repo?` | `string` | `GitHubRepo.repo` | node\_modules/@actions/github/lib/context.d.ts:31 |

#### Accessors

##### fullName

###### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:264](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L264)

The full repository name in the format "owner/repo".

###### Returns

`string` \| `undefined`
