[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / ActionRepository

# Class: ActionRepository

Defined in: [src/toolkit/action.ts:275](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L275)

Provides methods to parse and normalize repository information from various sources.

## Example

```ts
new ActionRepository('owner/repo') // => { owner: 'owner', repo: 'repo' }
new ActionRepository('repo') // => { owner: undefined, repo: 'repo' }
new ActionRepository('owner/') // => { owner: 'owner', repo: undefined }
new ActionRepository({ repo: 'owner/repo' }) // => { owner: 'owner', repo: 'repo' }
```

## Implements

- [`SimpleRepository`](../interfaces/SimpleRepository.md)

## Constructors

### Constructor

```ts
new ActionRepository(): ActionRepository;
```

Defined in: [src/toolkit/action.ts:294](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L294)

Initializes an ActionRepository instance with default values.

#### Returns

`ActionRepository`

### Constructor

```ts
new ActionRepository(name?, owner?): ActionRepository;
```

Defined in: [src/toolkit/action.ts:301](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L301)

Initializes an ActionRepository instance with the specified repository name and owner.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name?` | `string` | The repository name or a SimpleRepository object. |
| `owner?` | `string` | The repository owner (optional if name contains a slash). |

#### Returns

`ActionRepository`

### Constructor

```ts
new ActionRepository(repo): ActionRepository;
```

Defined in: [src/toolkit/action.ts:307](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L307)

Initializes an ActionRepository instance from an existing SimpleRepository object.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `repo` | [`SimpleRepository`](../interfaces/SimpleRepository.md) | The SimpleRepository object containing repository information. |

#### Returns

`ActionRepository`

## Properties

### repo?

```ts
repo?: string;
```

Defined in: [src/toolkit/action.ts:277](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L277)

The repository name.

#### Implementation of

[`SimpleRepository`](../interfaces/SimpleRepository.md).[`repo`](../interfaces/SimpleRepository.md#repo)

***

### owner?

```ts
owner?: string;
```

Defined in: [src/toolkit/action.ts:279](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L279)

The repository owner.

#### Implementation of

[`SimpleRepository`](../interfaces/SimpleRepository.md).[`owner`](../interfaces/SimpleRepository.md#owner)

## Accessors

### fullName

#### Get Signature

```ts
get fullName(): string | undefined;
```

Defined in: [src/toolkit/action.ts:284](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L284)

The full repository name in the format "owner/repo".
Dynamically updates if the name or owner changes.

##### Returns

`string` \| `undefined`

#### Implementation of

[`SimpleRepository`](../interfaces/SimpleRepository.md).[`fullName`](../interfaces/SimpleRepository.md#fullname)

## Methods

### fromApiUrl()

```ts
fromApiUrl(apiUrl): this;
```

Defined in: [src/toolkit/action.ts:406](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L406)

Parses the repository owner and name from a GitHub API URL and updates the instance accordingly.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `apiUrl` | `string` |

#### Returns

`this`

#### Remarks

**See also:** https://api.github.com/repos/owner/repo

***

### fromContextRepo()

```ts
fromContextRepo(context): this;
```

Defined in: [src/toolkit/action.ts:421](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L421)

Updates the repository owner and name based on the provided GitHub Actions context.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `context` | `Context` | The GitHub Actions context containing repository information. |

#### Returns

`this`
