[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / SearchItem

# Interface: SearchItem

Defined in: [src/toolkit/api.ts:101](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L101)

Represents a single search result item from the GitHub API.

## Properties

### node\_id

```ts
node_id: string;
```

Defined in: [src/toolkit/api.ts:103](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L103)

The unique node ID of the search result item.

***

### number

```ts
number: number;
```

Defined in: [src/toolkit/api.ts:105](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L105)

The issue or pull request number.

***

### labels

```ts
labels: {
  name: string;
}[];
```

Defined in: [src/toolkit/api.ts:107](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L107)

The labels associated with the issue or pull request.

#### name

```ts
name: string;
```

The name of the label.

***

### title

```ts
title: string;
```

Defined in: [src/toolkit/api.ts:112](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L112)

The title of the issue or pull request.

***

### html\_url

```ts
html_url: string;
```

Defined in: [src/toolkit/api.ts:114](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L114)

The URL of the issue or pull request on GitHub.

***

### repository\_url

```ts
repository_url: string;
```

Defined in: [src/toolkit/api.ts:116](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L116)

The URL of the repository containing the issue or pull request.

***

### created\_at

```ts
created_at: Date;
```

Defined in: [src/toolkit/api.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L118)

The date and time when the issue or pull request was created.
