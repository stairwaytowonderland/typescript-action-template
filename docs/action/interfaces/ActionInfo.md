[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [action](../README.md) / ActionInfo

# Interface: ActionInfo

Defined in: [src/action.ts:146](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L146)

Represents a flat configuration for the GitHub Action.

Customize this interface to include any additional configuration options required for your action.

## Remarks

**See also:** [FlatAction](../../toolkit/interfaces/FlatAction.md) for the base action configuration.

## Indexable

```ts
[key: string]: Primitive
```

## Properties

### milliseconds?

```ts
milliseconds?: number;
```

Defined in: [src/action.ts:149](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L149)

The number of milliseconds to wait during the action execution.

***

### result?

```ts
result?: string;
```

Defined in: [src/action.ts:153](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L153)

The return value of the action execution.

***

### time?

```ts
time?: string;
```

Defined in: [src/action.ts:155](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L155)

The time at which the action execution completed.

***

### issues?

```ts
issues?: number;
```

Defined in: [src/action.ts:157](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/action.ts#L157)

The list of issues found in the repository.

***

### dryRun

```ts
dryRun: boolean;
```

Defined in: [src/toolkit/action.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L21)

Indicates if the action should run in dry-run mode.

***

### actor

```ts
actor: string;
```

Defined in: [src/toolkit/action.ts:53](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L53)

The actor (user) who triggered the GitHub Action.

***

### repo

```ts
repo: string;
```

Defined in: [src/toolkit/action.ts:212](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L212)

The name of the repository.

***

### owner

```ts
owner: string;
```

Defined in: [src/toolkit/action.ts:214](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L214)

The owner of the repository.

***

### fullName

```ts
fullName: string | undefined;
```

Defined in: [src/toolkit/action.ts:220](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/action.ts#L220)

The full name of the repository (e.g., "owner/repo").
