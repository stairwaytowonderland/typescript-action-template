[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / SearchItem

# Type Alias: SearchItem

```ts
type SearchItem = {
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

Defined in: [src/toolkit/api.ts:93](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L93)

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

Defined in: [src/toolkit/api.ts:95](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L95)

The unique node ID of the search result item.

***

### number

```ts
number: number;
```

Defined in: [src/toolkit/api.ts:97](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L97)

The issue or pull request number.

***

### labels

```ts
labels: {
  name: string;
}[];
```

Defined in: [src/toolkit/api.ts:99](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L99)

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

Defined in: [src/toolkit/api.ts:104](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L104)

The title of the issue or pull request.

***

### html\_url

```ts
html_url: string;
```

Defined in: [src/toolkit/api.ts:106](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L106)

The URL of the issue or pull request on GitHub.

***

### repository\_url

```ts
repository_url: string;
```

Defined in: [src/toolkit/api.ts:108](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L108)

The URL of the repository containing the issue or pull request.

***

### created\_at

```ts
created_at: Date;
```

Defined in: [src/toolkit/api.ts:110](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L110)

The date and time when the issue or pull request was created.
