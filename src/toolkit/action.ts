/**
 * GitHub Action related classes, helper functions and types for the toolkit.
 *
 * Provides types and classes to manage GitHub Action configuration and repository information.
 *
 * @packageDocumentation
 * @module #toolkit/action
 * @category #toolkit
 */

import type { context as Context } from '@actions/github'
import type { DataOnly, FlatObject } from './types.js'
import { normalizeOptional } from './utils.js'

/**
 * Represents the GitHub context object provided by the `@actions/github` library.
 */
export type GitHubContext = typeof Context
/**
 * Represents the GitHub context object provided by the `@actions/github` library.
 */
export type GitHubRepo = Partial<GitHubContext['repo']>

/* ========================================================
 * Action related
 ======================================================= */
/**
 * Represents a flattened view of the GitHub Action configuration and repository information.
 *
 * Combines the action configuration, repository information, and flattened object structure into a single type.
 *
 * > [!NOTE]
 * >
 * > The full *extends* clause of `FlatAction` ...
 * >
 * > ```ts
 * > DataOnly<
 * >   Omit<ActionConfig, 'context' | 'repo'> & Omit<ActionRepository, 'fullName'> & FlatObject
 * > >
 * > ```
 * >
 * > > [!TIP]
 * > >
 * > > To ensure all values are non-nullable, either:
 * > > 1. use `DataOnlyNonNullable<FlatAction>` to ensure all data properties are non-nullable.
 * > >     ```ts
 * > >     type FlatActionNonNullable = DataOnlyNonNullable<FlatAction>
 * > >     ```
 * > > 1. use `FlatObjectNonNullable` (instead of, or in conjunction with `FlatObject`)
 * > >     ```ts
 * > >     interface FlatActionNonNullable extends FlatAction & FlatObjectNonNullable {
 * > >       fullName?: string
 * > >     }
 * > >     ```
 * > > 1. add `& Record<string, NonNullable<Primitive>>` to the *extends* clause.
 * > >     ```ts
 * > >     interface FlatActionNonNullable extends FlatAction & Record<string, NonNullable<Primitive>> {
 * > >       fullName?: string
 * > >     }
 * > >     ```
 * > > 1. create a new derived type (or interface) that enforces non-nullable values:
 * > >     ```ts
 * > >     // Type alias
 * > >     type FlatActionNonNullable = FlatAction & FlatObjectNonNullable & {
 * > >       fullName?: string
 * > >     }
 * > >
 * > >     // Interface approach using Record<string, NonNullable<Primitive>>
 * > >     interface FlatActionNonNullableAlt extends FlatAction {
 * > >       [key: string]: NonNullable<Primitive>
 * > >       fullName?: string
 * > >     }
 * > >     ```
 *
 * @remarks
 * **See also:**
 *
 * - {@link FlatObject}
 * - {@link ActionConfig}
 * - {@link ActionRepository}
 */
export interface FlatAction extends DataOnly<Omit<ActionConfig, 'context' | 'repo'> & ActionRepository & FlatObject> {} // eslint-disable-line @typescript-eslint/no-empty-object-type
/**
 * Represents the dry-run configuration for a GitHub Action.
 */
export interface DryRun {
	/** Indicates if the action should run in dry-run mode. */
	dryRun: boolean
}
/**
 * Represents the configuration for a GitHub Action that includes a `run` method.
 */
export interface ActionRun extends DryRun {
	/**
	 * Executes the main logic of the GitHub Action.
	 *
	 * @returns A promise that resolves when the action has completed its run.
	 */
	run(): Promise<unknown>
}
/**
 * Represents the base configuration for a GitHub Actions run.
 */
export interface ActionConfig extends DryRun {
	/**
	 * The GitHub context object.
	 *
	 * @see {@link GitHubContext}
	 */
	context: GitHubContext
	/**
	 * The repository associated with the GitHub Action.
	 *
	 * @see {@link SimpleRepository}
	 */
	repo: SimpleRepository
	/** The actor (user) who triggered the GitHub Action. */
	actor: string
}
/**
 * Represents the non-nullable action inputs for the GitHub Action.
 */
export abstract class ActionInputs implements DryRun {
	/** The action input key-value pairs. */
	[key: string]: unknown
	/** Indicates if the action should run in dry-run mode. */
	dryRun: boolean = false
	/** The GitHub token for authentication. */
	token?: string
	/** The list of sensitive input keys that should be sanitized. */
	readonly #_sensitiveKeys: string[] = []
	/**
	 * The list of sensitive input keys that should be sanitized.
	 */
	static readonly DEFAULT_SENSITIVE_KEYS: string[] = ['token']
	/**
	 * Defines the behavior for handling safe input keys.
	 * - 'merge': Merge the provided sensitive keys with the default ones.
	 * - 'override': (Not implemented) Override the default sensitive keys with the provided ones.
	 */
	static readonly SAFE_INPUT_BEHAVIOR: 'merge' | 'override' = 'merge'
	/**
	 * Constructs an instance of the ActionInputs class with the provided raw inputs.
	 *
	 * @param sensitiveKeys The list of sensitive input keys that should be sanitized.
	 */
	constructor(sensitiveKeys?: string[])
	/**
	 * Constructs an instance of the ActionInputs class with the provided raw inputs.
	 *
	 * @param inputs The raw action inputs to be sanitized and stored.
	 * @param sensitiveKeys The list of sensitive input keys that should be sanitized.
	 */
	constructor(inputs?: Record<string, unknown>, sensitiveKeys?: string[])
	/*
	 * Main constructor implementation handling all overloads.
	 */
	constructor(inputsOrSensitiveKeys?: Record<string, unknown> | string[], sensitiveKeys?: string[]) {
		if (typeof inputsOrSensitiveKeys === 'object' && !Array.isArray(inputsOrSensitiveKeys)) {
			Object.assign(this, inputsOrSensitiveKeys)
			if (sensitiveKeys) {
				this.#_sensitiveKeys.push(...sensitiveKeys)
			}
		} else if (Array.isArray(inputsOrSensitiveKeys)) {
			this.#_sensitiveKeys.push(...inputsOrSensitiveKeys)
		}
	}
	/**
	 * Returns the action inputs with the specified keys removed.
	 *
	 * @param keys The keys to remove from the action inputs.
	 * @returns A new object with the specified keys removed.
	 */
	safeInputs<K extends keyof ActionInputs>(...keys: K[]): ReturnType<typeof ActionInputs.safe> {
		const sensitiveKeys: (string | K)[] = []
		/**
		 * Merge the default sensitive keys, instance-specific sensitive keys, and the provided keys.
		 *
		 * * SAFE_INPUT_BEHAVIOR: merge
		 */
		const mergedKeys = [
			...new Set([
				...(this.constructor as typeof ActionInputs).DEFAULT_SENSITIVE_KEYS,
				...this.#_sensitiveKeys,
				...keys,
			]),
		]
		sensitiveKeys.push(...mergedKeys)
		/*
		 * SAFE_INPUT_BEHAVIOR: override
		 */
		/* const sensitiveKeys =
			keys.length > 0
				? keys
				: this.#_sensitiveKeys.length > 0
					? this.#_sensitiveKeys
					: (this.constructor as typeof ActionInputs).DEFAULT_SENSITIVE_KEYS */

		return ActionInputs.safe(this, ...sensitiveKeys)
	}
	/**
	 * @returns An array of sensitive input keys for this instance.
	 */
	getSensitiveKeys(): string[] {
		return [...new Set([...(this.constructor as typeof ActionInputs).DEFAULT_SENSITIVE_KEYS, ...this.#_sensitiveKeys])]
	}
	/**
	 * @returns A string representation of the action inputs with sensitive keys removed.
	 */
	toString() {
		return JSON.stringify(this.safeInputs())
	}
	/**
	 * Filters out specified keys from the action inputs object.
	 *
	 * This is useful for removing sensitive information such as tokens from the inputs before logging or further processing.
	 *
	 * @example
	 * ```ts
	 * const safeInputs = ActionInputs.safe(inputs, 'token', 'anotherKeyToRemove')
	 * ```
	 *
	 * @param inputs The action inputs object to filter.
	 * @param keys The keys to remove from the inputs object.
	 * @returns A new object with the specified keys removed from the inputs.
	 */
	static safe = <K extends keyof ActionInputs>(inputs?: ActionInputs, ...keys: K[]): Omit<ActionInputs, K> => {
		/*
		 * Fallback to an empty object right away
		 */
		const source = inputs ?? ({} as ActionInputs)

		/*
		 * Optimization: If no keys are passed, return the shallow copy immediately
		 */
		if (keys.length === 0) {
			return { ...source } as unknown as Omit<ActionInputs, K>
		}

		/*
		 * Filter keys linearly
		 */
		const cleanInputs = Object.keys(source).reduce(
			(acc, key) => {
				if (!keys.includes(key as K)) {
					acc[key] = source[key as keyof ActionInputs]
				}
				return acc
			},
			{} as Record<string, unknown>
		)

		return cleanInputs as unknown as Omit<ActionInputs, K>
	}
}
/* ========================================================
 * Repository related
 ======================================================= */
/**
 * Represents basic information about a GitHub repository.
 *
 * Extends the Partial type to allow optional repository properties.
 *
 * @remarks
 * **See also:**
 *
 * - {@link GitHubContext}
 *
 * **More information:**
 * - https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype
 * - https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#mapped-types
 */
export interface SimpleRepository extends GitHubRepo {
	/** The full repository name in the format "owner/repo". */
	get fullName(): string | undefined
}
/**
 * Provides methods to parse and normalize repository information from various sources.
 *
 * @example
 * ```ts
 * new ActionRepository('owner/repo') // => { owner: 'owner', repo: 'repo' }
 * new ActionRepository('repo') // => { owner: undefined, repo: 'repo' }
 * new ActionRepository('owner/') // => { owner: 'owner', repo: undefined }
 * new ActionRepository({ repo: 'owner/repo' }) // => { owner: 'owner', repo: 'repo' }
 * ```
 */
export class ActionRepository implements SimpleRepository {
	/** The repository name. */
	repo?: string
	/** The repository owner. */
	owner?: string
	/**
	 * The full repository name in the format "owner/repo".
	 * Dynamically updates if the name or owner changes.
	 */
	get fullName(): string | undefined {
		return this.owner && this.repo ? `${this.owner}/${this.repo}` : undefined
		// if (this.owner || this.repo) {
		// 	return `${this.owner ?? ''}/${this.repo ?? ''}`
		// }
		// return ''
	}
	/**
	 * Initializes an ActionRepository instance with default values.
	 */
	constructor()
	/**
	 * Initializes an ActionRepository instance with the specified repository name and owner.
	 *
	 * @param name The repository name or a SimpleRepository object.
	 * @param owner The repository owner (optional if name contains a slash).
	 */
	constructor(name?: string, owner?: string)
	/**
	 * Initializes an ActionRepository instance from an existing SimpleRepository object.
	 *
	 * @param repo The SimpleRepository object containing repository information.
	 */
	constructor(repo: SimpleRepository)
	/*
	 * Main constructor implementation handling all overloads.
	 */
	constructor(repoOrName?: string | SimpleRepository, owner?: string) {
		if (typeof repoOrName === 'string') {
			const repo = repoOrName.trim()

			/*
			 * Reject slash-only values before parsing so we do not interpret them as a valid
			 * owner/repo pair or repo name. A bare '/' is not a meaningful repository input.
			 */
			if (!repo || repo === '/') {
				this.owner = undefined
				this.repo = undefined
				return
			}

			const repoParts = repo.split('/').filter(Boolean)
			const explicitOwner = owner?.trim()

			/*
			 * 1. If an explicit owner argument is passed, it always wins.
			 * Example: new ActionRepository('repo', 'octocat') => { owner: 'octocat', repo: 'repo' }
			 */
			if (explicitOwner) {
				this.owner = explicitOwner
				this.repo = repoParts[0]
				return
			}

			/*
			 * 2. If the value ends with a trailing slash, treat it as owner-only.
			 * Example: new ActionRepository('octocat/') => { owner: 'octocat', repo: undefined }
			 */
			if (repo.endsWith('/')) {
				this.owner = repoParts[0]
				this.repo = undefined
				return
			}

			/*
			 * 3. If a slash exists in the middle of the value, split owner and repo.
			 * Example: new ActionRepository('octocat/hello-world') => { owner: 'octocat', repo: 'hello-world' }
			 */
			if (repoParts.length > 1) {
				this.owner = repoParts[0]
				this.repo = repoParts.slice(1).join('/')
				return
			}

			/*
			 * 4. Otherwise, the value is a repo name without an explicit owner.
			 * Example: new ActionRepository('hello-world') => { owner: undefined, repo: 'hello-world' }
			 */
			this.owner = undefined
			this.repo = repoParts[0]
		} else if (repoOrName) {
			const repoOwner = repoOrName.owner?.trim()
			const repoName = repoOrName.repo?.trim()

			/*
			 * Reject empty or slash-only values before any owner/repo splitting so '/' cannot be
			 * mistaken for a meaningful repository string. This keeps the later parsing logic
			 * focused on actual owner/repo pairs instead of placeholder values.
			 */
			if (!repoOwner && (!repoName || repoName === '/')) {
				this.owner = undefined
				this.repo = undefined
				return
			}

			/*
			 * If no owner is supplied and the repo string already contains an owner/repo pair,
			 * split it into the correct fields before later logic concatenates them again.
			 * Example: { repo: 'octocat/hello-world' } => { owner: 'octocat', repo: 'hello-world' }
			 */
			if (!repoOwner && repoName?.includes('/')) {
				const [parsedOwner, ...rest] = repoName.split('/').filter(Boolean)
				this.owner = normalizeOptional(parsedOwner?.trim())
				this.repo = normalizeOptional(rest.join('/').trim())
				return
			}

			/*
			 * If the repository string does not contain a slash or the owner is provided,
			 * assign the owner and repository name to the instance.
			 * Example: owner = 'octocat', repo = 'hello-world'
			 */
			this.owner = normalizeOptional(repoOwner)
			this.repo = normalizeOptional(repoName)
		}
	}
	/**
	 * Parses the repository owner and name from a GitHub API URL and updates the instance accordingly.
	 *
	 * @remarks
	 * **See also:** https://api.github.com/repos/owner/repo
	 */
	fromApiUrl(apiUrl: string): this {
		const match = apiUrl.match(/\/repos\/([^/]+)\/([^/]+)$/)

		if (match) {
			this.owner = match[1]
			this.repo = match[2]
		}

		return this
	}
	/**
	 * Updates the repository owner and name based on the provided GitHub Actions context.
	 *
	 * @param context The GitHub Actions context containing repository information.
	 */
	fromContextRepo(context: GitHubContext): this {
		this.owner = context.repo.owner
		this.repo = context.repo.repo

		return this
	}
}
