[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / ActionInfo

# Interface: ActionInfo

Defined in: [src/action.ts:161](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L161)

Represents a flat configuration for the GitHub Action.

Customize this interface to include any additional configuration options required for your action.

> [!NOTE]
>
> `ActionInfo` **needs to be an interface** (i.e. not a type alias) so [FlatAction](../../toolkit/action/interfaces/FlatAction.md) behavior is properly enforced.

## Remarks

**See also:** [FlatAction](../../toolkit/action/interfaces/FlatAction.md)

## Extends

- [`FlatAction`](../../toolkit/action/interfaces/FlatAction.md)

## Indexable

```ts
[key: string]: Primitive
```

## Properties

### milliseconds

```ts
milliseconds: number;
```

Defined in: [src/action.ts:166](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L166)

The number of milliseconds to wait during the action execution.

***

### result

```ts
result: string;
```

Defined in: [src/action.ts:171](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L171)

The return value of the action execution.

***

### time

```ts
time: string;
```

Defined in: [src/action.ts:173](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L173)

The time at which the action execution completed.

***

### issues

```ts
issues: number;
```

Defined in: [src/action.ts:175](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L175)

The list of issues found in the repository.

***

### pullRequests

```ts
pullRequests: number;
```

Defined in: [src/action.ts:177](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L177)

The list of pull requests found in the repository.

***

### labeledItems

```ts
labeledItems: number;
```

Defined in: [src/action.ts:179](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L179)

The number of labeled items found in the repository.

***

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:88](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L88)

Indicates if the action should run in dry-run mode.

#### Inherited from

[`DryRun`](../../toolkit/action/interfaces/DryRun.md).[`dryRun`](../../toolkit/action/interfaces/DryRun.md#dryrun)

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:118](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L118)

The actor (user) who triggered the GitHub Action.

#### Inherited from

[`ActionConfig`](../../toolkit/action/interfaces/ActionConfig.md).[`actor`](../../toolkit/action/interfaces/ActionConfig.md#actor)

***

### repo?

```ts
repo?: string;
```

Defined in: [src/toolkit/action.ts:290](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L290)

The name of the repository.

#### Inherited from

[`ActionRepository`](../../toolkit/action/classes/ActionRepository.md).[`repo`](../../toolkit/action/classes/ActionRepository.md#repo)

***

### owner?

```ts
owner?: string;
```

Defined in: [src/toolkit/action.ts:292](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L292)

The owner of the repository.

#### Inherited from

[`ActionRepository`](../../toolkit/action/classes/ActionRepository.md).[`owner`](../../toolkit/action/classes/ActionRepository.md#owner)

***

### fullName

```ts
fullName: string | undefined;
```

Defined in: [src/toolkit/action.ts:297](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L297)

The full name of the repository (e.g. "owner/repo").

#### Inherited from

[`FlatAction`](../../toolkit/action/interfaces/FlatAction.md).[`fullName`](../../toolkit/action/interfaces/FlatAction.md#fullname)
