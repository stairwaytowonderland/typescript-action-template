[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / SearchParamsMap

# Interface: SearchParamsMap

Defined in: [src/toolkit/api.ts:189](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L189)

Query parameters accepted across GitHub search endpoints.

## Extends

- [`CombinedSearchParams`](../type-aliases/CombinedSearchParams.md)

## Properties

### sort?

```ts
sort?: 
  | "comments"
  | "reactions"
  | "forks"
  | "followers"
  | "indexed"
  | "author-date"
  | "committer-date"
  | "reactions-+1"
  | "reactions--1"
  | "reactions-smile"
  | "reactions-thinking_face"
  | "reactions-heart"
  | "reactions-tada"
  | "interactions"
  | "created"
  | "updated"
  | "stars"
  | "help-wanted-issues"
  | "repositories"
  | "joined";
```

#### Inherited from

`CombinedSearchParams.sort`

***

### order?

```ts
order?: "desc" | "asc";
```

#### Inherited from

`CombinedSearchParams.order`

***

### per\_page?

```ts
per_page?: number;
```

#### Inherited from

`CombinedSearchParams.per_page`

***

### page?

```ts
page?: number;
```

#### Inherited from

`CombinedSearchParams.page`

***

### advanced\_search?

```ts
advanced_search?: string;
```

#### Inherited from

`CombinedSearchParams.advanced_search`

***

### repository\_id?

```ts
repository_id?: number;
```

#### Inherited from

`CombinedSearchParams.repository_id`

***

### q

```ts
q: string;
```

Defined in: [src/toolkit/api.ts:191](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L191)

The search query string.

#### Overrides

`CombinedSearchParams.q`
