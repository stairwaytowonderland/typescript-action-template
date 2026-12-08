[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / ActionInfo

# Interface: ActionInfo

Defined in: [src/action.ts:162](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L162)

Represents a flat configuration for the GitHub Action.

Customize this interface to include any additional configuration options required for your action.

> [!NOTE]
>
> `ActionInfo` **needs to be an interface** (i.e. not a type alias) so [FlatAction](../../toolkit/interfaces/FlatAction.md) behavior is properly enforced.

## Remarks

**See also:** [FlatAction](../../toolkit/interfaces/FlatAction.md)

## Extends

- [`FlatAction`](../../toolkit/interfaces/FlatAction.md)

## Indexable

```ts
[key: string]: Primitive
```

## Properties

### milliseconds

```ts
milliseconds: number;
```

Defined in: [src/action.ts:167](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L167)

The number of milliseconds to wait during the action execution.

***

### result

```ts
result: string;
```

Defined in: [src/action.ts:172](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L172)

The return value of the action execution.

***

### time

```ts
time: string;
```

Defined in: [src/action.ts:174](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L174)

The time at which the action execution completed.

***

### issues

```ts
issues: number;
```

Defined in: [src/action.ts:176](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L176)

The list of issues found in the repository.

***

### pullRequests

```ts
pullRequests: number;
```

Defined in: [src/action.ts:178](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L178)

The list of pull requests found in the repository.

***

### labeledItems

```ts
labeledItems: number;
```

Defined in: [src/action.ts:180](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L180)

The number of labeled items found in the repository.

***

### fullName?

```ts
fullName?: string;
```

Defined in: [src/toolkit/action.ts:74](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L74)

The full name of the repository (e.g. "owner/repo").

#### Inherited from

[`FlatAction`](../../toolkit/interfaces/FlatAction.md).[`fullName`](../../toolkit/interfaces/FlatAction.md#fullname)

***

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:85](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L85)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](../../toolkit/interfaces/DryRun.md).[`dryRun`](../../toolkit/interfaces/DryRun.md#dryrun)

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:115](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L115)

The actor (user) who triggered the GitHub Action.

#### Inherited from

[`ActionConfig`](../../toolkit/interfaces/ActionConfig.md).[`actor`](../../toolkit/interfaces/ActionConfig.md#actor)

***

### repo?

```ts
repo?: string;
```

Defined in: [src/toolkit/action.ts:277](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L277)

The name of the repository.

#### Inherited from

[`ActionRepository`](../../toolkit/classes/ActionRepository.md).[`repo`](../../toolkit/classes/ActionRepository.md#repo)

***

### owner?

```ts
owner?: string;
```

Defined in: [src/toolkit/action.ts:279](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L279)

The owner of the repository.

#### Inherited from

[`ActionRepository`](../../toolkit/classes/ActionRepository.md).[`owner`](../../toolkit/classes/ActionRepository.md#owner)
