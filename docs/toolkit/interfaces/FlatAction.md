[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / FlatAction

# Interface: FlatAction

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

## Remarks

**See also:**

- [FlatObject](../type-aliases/FlatObject.md)
- [ActionConfig](ActionConfig.md)
- [ActionRepository](../classes/ActionRepository.md)

## Extends

- [`DataOnly`](../type-aliases/DataOnly.md)\<`Omit`\<[`ActionConfig`](ActionConfig.md), `"context"` \| `"repo"`\> & `Omit`\<[`ActionRepository`](../classes/ActionRepository.md), `"fullName"`\> & [`FlatObject`](../type-aliases/FlatObject.md)\>

## Extended by

- [`ActionInfo`](../../action/interfaces/ActionInfo.md)

## Indexable

```ts
[key: string]: Primitive
```

## Properties

### fullName?

```ts
fullName?: string;
```

Defined in: [src/toolkit/action.ts:74](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L74)

The full repository name in the format 'owner/repo'.

***

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](DryRun.md).[`dryRun`](DryRun.md#dryrun)

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:115](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L115)

The actor (user) who triggered the GitHub Action.

#### Inherited from

[`ActionConfig`](ActionConfig.md).[`actor`](ActionConfig.md#actor)

***

### repo?

```ts
repo?: string;
```

Defined in: [src/toolkit/action.ts:277](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L277)

The repository name.

#### Inherited from

[`ActionRepository`](../classes/ActionRepository.md).[`repo`](../classes/ActionRepository.md#repo)

***

### owner?

```ts
owner?: string;
```

Defined in: [src/toolkit/action.ts:279](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L279)

The repository owner.

#### Inherited from

[`ActionRepository`](../classes/ActionRepository.md).[`owner`](../classes/ActionRepository.md#owner)
