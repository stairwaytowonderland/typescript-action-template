[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / SearchItemSimple

# Type Alias: SearchItemSimple

```ts
type SearchItemSimple = {
  node_id: string;
  number: number;
  labels: {
     name: string;
  }[];
  title: string;
  html_url: string;
  repository_url: string;
  created_at: Date;
};
```

Defined in: [src/toolkit/api.ts:92](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L92)

Represents a single (simple) search result item from the GitHub API.

> [!NOTE]
>
> Not all fields from the GitHub API search result item are included; only the essential ones are represented,
> e.g. node ID, number, labels, title, URLs, and creation date.

## Properties

### node\_id

```ts
node_id: string;
```

Defined in: [src/toolkit/api.ts:94](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L94)

The unique node ID of the search result item.

***

### number

```ts
number: number;
```

Defined in: [src/toolkit/api.ts:96](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L96)

The issue or pull request number.

***

### labels

```ts
labels: {
  name: string;
}[];
```

Defined in: [src/toolkit/api.ts:98](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L98)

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

Defined in: [src/toolkit/api.ts:103](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L103)

The title of the issue or pull request.

***

### html\_url

```ts
html_url: string;
```

Defined in: [src/toolkit/api.ts:105](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L105)

The URL of the issue or pull request on GitHub.

***

### repository\_url

```ts
repository_url: string;
```

Defined in: [src/toolkit/api.ts:107](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L107)

The URL of the repository containing the issue or pull request.

***

### created\_at

```ts
created_at: Date;
```

Defined in: [src/toolkit/api.ts:109](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L109)

The date and time when the issue or pull request was created.
