[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/action](../README.md) / FlatAction

# Interface: FlatAction

Defined in: [src/toolkit/action.ts:82](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L82)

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

## Remarks

**See also:**

- [FlatObject](../../types/type-aliases/FlatObject.md)
- [ActionConfig](ActionConfig.md)
- [ActionRepository](../classes/ActionRepository.md)

## Extends

- [`DataOnly`](../../types/type-aliases/DataOnly.md)\<`Omit`\<[`ActionConfig`](ActionConfig.md), `"context"` \| `"repo"`\> & [`ActionRepository`](../classes/ActionRepository.md) & [`FlatObject`](../../types/type-aliases/FlatObject.md)\>

## Extended by

- [`ActionInfo`](../../../action/interfaces/ActionInfo.md)

## Indexable

```ts
[key: string]: Primitive
```

## Properties

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](DryRun.md).[`dryRun`](DryRun.md#dryrun)

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L118)

The actor (user) who triggered the GitHub Action.

#### Inherited from

[`ActionConfig`](ActionConfig.md).[`actor`](ActionConfig.md#actor)

***

### repo?

```ts
repo?: string;
```

Defined in: [src/toolkit/action.ts:290](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L290)

The repository name.

#### Inherited from

[`ActionRepository`](../classes/ActionRepository.md).[`repo`](../classes/ActionRepository.md#repo)

***

### owner?

```ts
owner?: string;
```

Defined in: [src/toolkit/action.ts:292](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L292)

The repository owner.

#### Inherited from

[`ActionRepository`](../classes/ActionRepository.md).[`owner`](../classes/ActionRepository.md#owner)

***

### fullName

```ts
fullName: string | undefined;
```

Defined in: [src/toolkit/action.ts:297](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L297)

#### Inherited from

`DataOnly.fullName`
