[**Toolkit**](README.md)

***

[Toolkit](README.md) / api

# api

GitHub API related helper functions and types for the toolkit.

Provides helper functions and types to interact with the GitHub API.

## Type Aliases

### SearchItem

```ts
type SearchItem = {
  created_at: Date;
  html_url: string;
  labels: {
     name: string;
  }[];
  node_id: string;
  number: number;
  repository_url: string;
  title: string;
};
```

Defined in: [src/toolkit/api.ts:93](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L93)

Represents a single (simple) search result item from the GitHub API.

> [!NOTE]
>
> Not all fields from the GitHub API search result item are included; only the essential ones are represented,
> e.g. node ID, number, labels, title, URLs, and creation date.

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="created_at"></a> `created_at` | `Date` | The date and time when the issue or pull request was created. | [src/toolkit/api.ts:110](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L110) |
| <a id="html_url"></a> `html_url` | `string` | The URL of the issue or pull request on GitHub. | [src/toolkit/api.ts:106](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L106) |
| <a id="labels"></a> `labels` | \{ `name`: `string`; \}[] | The labels associated with the issue or pull request. | [src/toolkit/api.ts:99](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L99) |
| <a id="node_id"></a> `node_id` | `string` | The unique node ID of the search result item. | [src/toolkit/api.ts:95](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L95) |
| <a id="number"></a> `number` | `number` | The issue or pull request number. | [src/toolkit/api.ts:97](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L97) |
| <a id="repository_url"></a> `repository_url` | `string` | The URL of the repository containing the issue or pull request. | [src/toolkit/api.ts:108](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L108) |
| <a id="title"></a> `title` | `string` | The title of the issue or pull request. | [src/toolkit/api.ts:104](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L104) |

## Functions

### getAuth()

```ts
function getAuth(token?): Promise<
  | Octokit & Api & {
  paginate: PaginateInterface;
}
| undefined>;
```

Defined in: [src/toolkit/api.ts:51](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L51)

Retrieves an authenticated Octokit client using the provided GitHub token or the token from the action inputs.

If the environment is set to 'test', the function will skip live GitHub API authentication and return a mock Octokit client.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `token?` | `string` | Optional GitHub token to use for authentication. If not provided, it will be read from the action inputs. |

#### Returns

`Promise`\<
  \| `Octokit` & `Api` & \{
  `paginate`: `PaginateInterface`;
\}
  \| `undefined`\>

A promise that resolves to an authenticated Octokit client instance, or undefined if authentication fails.

***

### getIssueFromContext()

```ts
function getIssueFromContext(context?): 
  | {
[key: string]: any;
  number: number;
  body?: string;
  html_url?: string;
}
  | undefined;
```

Defined in: [src/toolkit/api.ts:71](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L71)

Get the issue object from the GitHub context payload.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `context?` | `Context` | `github.context` | The GitHub context object containing the payload for the current action. |

#### Returns

  \| \{
\[`key`: `string`\]: `any`;
  `number`: `number`;
  `body?`: `string`;
  `html_url?`: `string`;
\}
  \| `undefined`

The issue object from the GitHub context payload, or undefined if not present.

***

### getPrFromContext()

```ts
function getPrFromContext(context?): 
  | {
[key: string]: any;
  number: number;
  body?: string;
  html_url?: string;
}
  | undefined;
```

Defined in: [src/toolkit/api.ts:78](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L78)

Get the pull request object from the GitHub context payload.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `context?` | `Context` | `github.context` | The GitHub context object containing the payload for the current action. |

#### Returns

  \| \{
\[`key`: `string`\]: `any`;
  `number`: `number`;
  `body?`: `string`;
  `html_url?`: `string`;
\}
  \| `undefined`

The pull request object from the GitHub context payload, or undefined if not present.

***

### isOctokitAuthenticated()

```ts
function isOctokitAuthenticated(octokit, failOnError?): Promise<boolean>;
```

Defined in: [src/toolkit/api.ts:26](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L26)

Checks if the provided Octokit client is authenticated for the given repository action.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | `undefined` | The Octokit client to check authentication for. |
| `failOnError?` | `boolean` | `false` | Whether to throw an error if authentication fails. Defaults to false. |

#### Returns

`Promise`\<`boolean`\>

A promise that resolves to true if authenticated, false otherwise.

#### Throws

Error if authentication fails and `failOnError` is set to true.

***

### octokitRestSearch()

```ts
function octokitRestSearch(
   endpoint, 
   opts, 
   octokit
): Promise<
  | {
  git_url: string;
  html_url: string;
  name: string;
  path: string;
  repository: {
     archive_url: string;
     assignees_url: string;
     blobs_url: string;
     branches_url: string;
     collaborators_url: string;
     comments_url: string;
     commits_url: string;
     compare_url: string;
     contents_url: string;
     contributors_url: string;
     deployments_url: string;
     description: string | null;
     downloads_url: string;
     events_url: string;
     fork: boolean;
     forks_url: string;
     full_name: string;
     git_commits_url: string;
     git_refs_url: string;
     git_tags_url: string;
     hooks_url: string;
     html_url: string;
     id: number;
     issue_comment_url: string;
     issue_events_url: string;
     issues_url: string;
     keys_url: string;
     labels_url: string;
     languages_url: string;
     merges_url: string;
     milestones_url: string;
     name: string;
     node_id: string;
     notifications_url: string;
     owner: {
        avatar_url: string;
        events_url: string;
        followers_url: string;
        following_url: string;
        gists_url: string;
        gravatar_id: string | null;
        html_url: string;
        id: number;
        login: string;
        node_id: string;
        organizations_url: string;
        received_events_url: string;
        repos_url: string;
        site_admin: boolean;
        starred_url: string;
        subscriptions_url: string;
        type: string;
        url: string;
        email?: string | null;
        name?: string | null;
        starred_at?: string;
        user_view_type?: string;
     };
     private: boolean;
     pulls_url: string;
     releases_url: string;
     stargazers_url: string;
     statuses_url: string;
     subscribers_url: string;
     subscription_url: string;
     tags_url: string;
     teams_url: string;
     trees_url: string;
     url: string;
     allow_forking?: boolean;
     archived?: boolean;
     clone_url?: string;
     code_of_conduct?: {
        html_url: string | null;
        key: string;
        name: string;
        url: string;
        body?: string;
     };
     created_at?: string | null;
     custom_properties?: {
      [key: string]: unknown;
     };
     default_branch?: string;
     delete_branch_on_merge?: boolean;
     disabled?: boolean;
     forks?: number;
     forks_count?: number;
     git_url?: string;
     has_discussions?: boolean;
     has_downloads?: boolean;
     has_issues?: boolean;
     has_pages?: boolean;
     has_projects?: boolean;
     has_wiki?: boolean;
     homepage?: string | null;
     is_template?: boolean;
     language?: string | null;
     license?:   | {
        key?: string;
        name?: string;
        node_id?: string;
        spdx_id?: string;
        url?: string;
      }
        | null;
     mirror_url?: string | null;
     network_count?: number;
     open_issues?: number;
     open_issues_count?: number;
     permissions?: {
        admin?: boolean;
        maintain?: boolean;
        pull?: boolean;
        push?: boolean;
        triage?: boolean;
     };
     pushed_at?: string | null;
     role_name?: string;
     security_and_analysis?:   | {
        advanced_security?: {
           status?: "enabled" | "disabled";
        };
        code_security?: {
           status?: "enabled" | "disabled";
        };
        dependabot_security_updates?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_ai_detection?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_non_provider_patterns?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_push_protection?: {
           status?: "enabled" | "disabled";
        };
      }
        | null;
     size?: number;
     ssh_url?: string;
     stargazers_count?: number;
     subscribers_count?: number;
     svn_url?: string;
     temp_clone_token?: string;
     topics?: string[];
     updated_at?: string | null;
     visibility?: string;
     watchers?: number;
     watchers_count?: number;
     web_commit_signoff_required?: boolean;
  };
  score: number;
  sha: string;
  url: string;
  file_size?: number;
  language?: string | null;
  last_modified_at?: string;
  line_numbers?: string[];
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
}[]
  | {
  author:   | {
     avatar_url: string;
     events_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     gravatar_id: string | null;
     html_url: string;
     id: number;
     login: string;
     node_id: string;
     organizations_url: string;
     received_events_url: string;
     repos_url: string;
     site_admin: boolean;
     starred_url: string;
     subscriptions_url: string;
     type: string;
     url: string;
     email?: string | null;
     name?: string | null;
     starred_at?: string;
     user_view_type?: string;
   }
     | null;
  comments_url: string;
  commit: {
     author: {
        date: string;
        email: string;
        name: string;
     };
     comment_count: number;
     committer:   | {
        date?: string;
        email?: string;
        name?: string;
      }
        | null;
     message: string;
     tree: {
        sha: string;
        url: string;
     };
     url: string;
     verification?: {
        payload: string | null;
        reason: string;
        signature: string | null;
        verified: boolean;
        verified_at: string | null;
     };
  };
  committer:   | {
     date?: string;
     email?: string;
     name?: string;
   }
     | null;
  html_url: string;
  node_id: string;
  parents: {
     html_url?: string;
     sha?: string;
     url?: string;
  }[];
  repository: {
     archive_url: string;
     assignees_url: string;
     blobs_url: string;
     branches_url: string;
     collaborators_url: string;
     comments_url: string;
     commits_url: string;
     compare_url: string;
     contents_url: string;
     contributors_url: string;
     deployments_url: string;
     description: string | null;
     downloads_url: string;
     events_url: string;
     fork: boolean;
     forks_url: string;
     full_name: string;
     git_commits_url: string;
     git_refs_url: string;
     git_tags_url: string;
     hooks_url: string;
     html_url: string;
     id: number;
     issue_comment_url: string;
     issue_events_url: string;
     issues_url: string;
     keys_url: string;
     labels_url: string;
     languages_url: string;
     merges_url: string;
     milestones_url: string;
     name: string;
     node_id: string;
     notifications_url: string;
     owner: {
        avatar_url: string;
        events_url: string;
        followers_url: string;
        following_url: string;
        gists_url: string;
        gravatar_id: string | null;
        html_url: string;
        id: number;
        login: string;
        node_id: string;
        organizations_url: string;
        received_events_url: string;
        repos_url: string;
        site_admin: boolean;
        starred_url: string;
        subscriptions_url: string;
        type: string;
        url: string;
        email?: string | null;
        name?: string | null;
        starred_at?: string;
        user_view_type?: string;
     };
     private: boolean;
     pulls_url: string;
     releases_url: string;
     stargazers_url: string;
     statuses_url: string;
     subscribers_url: string;
     subscription_url: string;
     tags_url: string;
     teams_url: string;
     trees_url: string;
     url: string;
     allow_forking?: boolean;
     archived?: boolean;
     clone_url?: string;
     code_of_conduct?: {
        html_url: string | null;
        key: string;
        name: string;
        url: string;
        body?: string;
     };
     created_at?: string | null;
     custom_properties?: {
      [key: string]: unknown;
     };
     default_branch?: string;
     delete_branch_on_merge?: boolean;
     disabled?: boolean;
     forks?: number;
     forks_count?: number;
     git_url?: string;
     has_discussions?: boolean;
     has_downloads?: boolean;
     has_issues?: boolean;
     has_pages?: boolean;
     has_projects?: boolean;
     has_wiki?: boolean;
     homepage?: string | null;
     is_template?: boolean;
     language?: string | null;
     license?:   | {
        key?: string;
        name?: string;
        node_id?: string;
        spdx_id?: string;
        url?: string;
      }
        | null;
     mirror_url?: string | null;
     network_count?: number;
     open_issues?: number;
     open_issues_count?: number;
     permissions?: {
        admin?: boolean;
        maintain?: boolean;
        pull?: boolean;
        push?: boolean;
        triage?: boolean;
     };
     pushed_at?: string | null;
     role_name?: string;
     security_and_analysis?:   | {
        advanced_security?: {
           status?: "enabled" | "disabled";
        };
        code_security?: {
           status?: "enabled" | "disabled";
        };
        dependabot_security_updates?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_ai_detection?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_non_provider_patterns?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_push_protection?: {
           status?: "enabled" | "disabled";
        };
      }
        | null;
     size?: number;
     ssh_url?: string;
     stargazers_count?: number;
     subscribers_count?: number;
     svn_url?: string;
     temp_clone_token?: string;
     topics?: string[];
     updated_at?: string | null;
     visibility?: string;
     watchers?: number;
     watchers_count?: number;
     web_commit_signoff_required?: boolean;
  };
  score: number;
  sha: string;
  url: string;
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
}[]
  | {
  assignee:   | {
     avatar_url: string;
     events_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     gravatar_id: string | null;
     html_url: string;
     id: number;
     login: string;
     node_id: string;
     organizations_url: string;
     received_events_url: string;
     repos_url: string;
     site_admin: boolean;
     starred_url: string;
     subscriptions_url: string;
     type: string;
     url: string;
     email?: string | null;
     name?: string | null;
     starred_at?: string;
     user_view_type?: string;
   }
     | null;
  author_association:   | "COLLABORATOR"
     | "CONTRIBUTOR"
     | "FIRST_TIMER"
     | "FIRST_TIME_CONTRIBUTOR"
     | "MANNEQUIN"
     | "MEMBER"
     | "NONE"
     | "OWNER";
  closed_at: string | null;
  comments: number;
  comments_url: string;
  created_at: string;
  events_url: string;
  html_url: string;
  id: number;
  labels: {
     color?: string;
     default?: boolean;
     description?: string | null;
     id?: number;
     name?: string;
     node_id?: string;
     url?: string;
  }[];
  labels_url: string;
  locked: boolean;
  milestone:   | {
     closed_at: string | null;
     closed_issues: number;
     created_at: string;
     creator:   | {
        avatar_url: string;
        events_url: string;
        followers_url: string;
        following_url: string;
        gists_url: string;
        gravatar_id: string | null;
        html_url: string;
        id: number;
        login: string;
        node_id: string;
        organizations_url: string;
        received_events_url: string;
        repos_url: string;
        site_admin: boolean;
        starred_url: string;
        subscriptions_url: string;
        type: string;
        url: string;
        email?: string | null;
        name?: string | null;
        starred_at?: string;
        user_view_type?: string;
      }
        | null;
     description: string | null;
     due_on: string | null;
     html_url: string;
     id: number;
     labels_url: string;
     node_id: string;
     number: number;
     open_issues: number;
     state: "open" | "closed";
     title: string;
     updated_at: string;
     url: string;
   }
     | null;
  node_id: string;
  number: number;
  repository_url: string;
  score: number;
  state: string;
  title: string;
  updated_at: string;
  url: string;
  user:   | {
     avatar_url: string;
     events_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     gravatar_id: string | null;
     html_url: string;
     id: number;
     login: string;
     node_id: string;
     organizations_url: string;
     received_events_url: string;
     repos_url: string;
     site_admin: boolean;
     starred_url: string;
     subscriptions_url: string;
     type: string;
     url: string;
     email?: string | null;
     name?: string | null;
     starred_at?: string;
     user_view_type?: string;
   }
     | null;
  active_lock_reason?: string | null;
  assignees?:   | {
     avatar_url: string;
     events_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     gravatar_id: string | null;
     html_url: string;
     id: number;
     login: string;
     node_id: string;
     organizations_url: string;
     received_events_url: string;
     repos_url: string;
     site_admin: boolean;
     starred_url: string;
     subscriptions_url: string;
     type: string;
     url: string;
     email?: string | null;
     name?: string | null;
     starred_at?: string;
     user_view_type?: string;
   }[]
     | null;
  body?: string;
  body_html?: string;
  body_text?: string;
  draft?: boolean;
  issue_dependencies_summary?: {
     blocked_by: number;
     blocking: number;
     total_blocked_by: number;
     total_blocking: number;
  };
  issue_field_values?: {
     data_type: "number" | "text" | "single_select" | "date";
     issue_field_id: number;
     node_id: string;
     value: string | number | null;
     single_select_option?:   | {
        color: string;
        id: number;
        name: string;
      }
        | null;
  }[];
  performed_via_github_app?:   | {
     created_at: string;
     description: string | null;
     events: string[];
     external_url: string;
     html_url: string;
     id: number;
     name: string;
     node_id: string;
     owner:   | {
        avatar_url: string;
        events_url: string;
        followers_url: string;
        following_url: string;
        gists_url: string;
        gravatar_id: string | null;
        html_url: string;
        id: number;
        login: string;
        node_id: string;
        organizations_url: string;
        received_events_url: string;
        repos_url: string;
        site_admin: boolean;
        starred_url: string;
        subscriptions_url: string;
        type: string;
        url: string;
        email?: string | null;
        name?: string | null;
        starred_at?: string;
        user_view_type?: string;
      }
        | {
        avatar_url: string;
        created_at: string | null;
        html_url: string;
        id: number;
        name: string;
        node_id: string;
        slug: string;
        updated_at: string | null;
        description?: string | null;
        website_url?: string | null;
      };
     permissions: {
      [key: string]: string | undefined;
        checks?: string;
        contents?: string;
        deployments?: string;
        issues?: string;
        metadata?: string;
     };
     updated_at: string;
     client_id?: string;
     installations_count?: number;
     slug?: string;
   }
     | null;
  pull_request?: {
     diff_url: string | null;
     html_url: string | null;
     patch_url: string | null;
     url: string | null;
     merged_at?: string | null;
  };
  reactions?: {
     "-1": number;
     "+1": number;
     confused: number;
     eyes: number;
     heart: number;
     hooray: number;
     laugh: number;
     rocket: number;
     total_count: number;
     url: string;
  };
  repository?: {
     archive_url: string;
     archived: boolean;
     assignees_url: string;
     blobs_url: string;
     branches_url: string;
     clone_url: string;
     collaborators_url: string;
     comments_url: string;
     commits_url: string;
     compare_url: string;
     contents_url: string;
     contributors_url: string;
     created_at: string | null;
     default_branch: string;
     deployments_url: string;
     description: string | null;
     disabled: boolean;
     downloads_url: string;
     events_url: string;
     fork: boolean;
     forks: number;
     forks_count: number;
     forks_url: string;
     full_name: string;
     git_commits_url: string;
     git_refs_url: string;
     git_tags_url: string;
     git_url: string;
     has_downloads: boolean;
     has_issues: boolean;
     has_pages: boolean;
     has_projects: boolean;
     has_wiki: boolean;
     homepage: string | null;
     hooks_url: string;
     html_url: string;
     id: number;
     issue_comment_url: string;
     issue_events_url: string;
     issues_url: string;
     keys_url: string;
     labels_url: string;
     language: string | null;
     languages_url: string;
     license:   | {
        key: string;
        name: string;
        node_id: string;
        spdx_id: string | null;
        url: string | null;
        html_url?: string;
      }
        | null;
     merges_url: string;
     milestones_url: string;
     mirror_url: string | null;
     name: string;
     node_id: string;
     notifications_url: string;
     open_issues: number;
     open_issues_count: number;
     owner: {
        avatar_url: string;
        events_url: string;
        followers_url: string;
        following_url: string;
        gists_url: string;
        gravatar_id: string | null;
        html_url: string;
        id: number;
        login: string;
        node_id: string;
        organizations_url: string;
        received_events_url: string;
        repos_url: string;
        site_admin: boolean;
        starred_url: string;
        subscriptions_url: string;
        type: string;
        url: string;
        email?: string | null;
        name?: string | null;
        starred_at?: string;
        user_view_type?: string;
     };
     private: boolean;
     pulls_url: string;
     pushed_at: string | null;
     releases_url: string;
     size: number;
     ssh_url: string;
     stargazers_count: number;
     stargazers_url: string;
     statuses_url: string;
     subscribers_url: string;
     subscription_url: string;
     svn_url: string;
     tags_url: string;
     teams_url: string;
     trees_url: string;
     updated_at: string | null;
     url: string;
     watchers: number;
     watchers_count: number;
     allow_auto_merge?: boolean;
     allow_forking?: boolean;
     allow_merge_commit?: boolean;
     allow_rebase_merge?: boolean;
     allow_squash_merge?: boolean;
     allow_update_branch?: boolean;
     anonymous_access_enabled?: boolean;
     code_search_index_status?: {
        lexical_commit_sha?: string;
        lexical_search_ok?: boolean;
     };
     delete_branch_on_merge?: boolean;
     has_discussions?: boolean;
     is_template?: boolean;
     master_branch?: string;
     merge_commit_message?: "PR_TITLE" | "PR_BODY" | "BLANK";
     merge_commit_title?: "PR_TITLE" | "MERGE_MESSAGE";
     permissions?: {
        admin: boolean;
        pull: boolean;
        push: boolean;
        maintain?: boolean;
        triage?: boolean;
     };
     squash_merge_commit_message?: "PR_BODY" | "COMMIT_MESSAGES" | "BLANK";
     squash_merge_commit_title?: "PR_TITLE" | "COMMIT_OR_PR_TITLE";
     starred_at?: string;
     temp_clone_token?: string;
     topics?: string[];
     use_squash_pr_title_as_default?: boolean;
     visibility?: string;
     web_commit_signoff_required?: boolean;
  };
  state_reason?: string | null;
  sub_issues_summary?: {
     completed: number;
     percent_completed: number;
     total: number;
  };
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
  timeline_url?: string;
  type?:   | {
     description: string | null;
     id: number;
     name: string;
     node_id: string;
     color?:   | "gray"
        | "blue"
        | "green"
        | "yellow"
        | "orange"
        | "red"
        | "pink"
        | "purple"
        | null;
     created_at?: string;
     is_enabled?: boolean;
     updated_at?: string;
   }
     | null;
}[]
  | {
  color: string;
  default: boolean;
  description: string | null;
  id: number;
  name: string;
  node_id: string;
  score: number;
  url: string;
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
}[]
  | {
  archive_url: string;
  archived: boolean;
  assignees_url: string;
  blobs_url: string;
  branches_url: string;
  clone_url: string;
  collaborators_url: string;
  comments_url: string;
  commits_url: string;
  compare_url: string;
  contents_url: string;
  contributors_url: string;
  created_at: string;
  default_branch: string;
  deployments_url: string;
  description: string | null;
  disabled: boolean;
  downloads_url: string;
  events_url: string;
  fork: boolean;
  forks: number;
  forks_count: number;
  forks_url: string;
  full_name: string;
  git_commits_url: string;
  git_refs_url: string;
  git_tags_url: string;
  git_url: string;
  has_downloads: boolean;
  has_issues: boolean;
  has_pages: boolean;
  has_projects: boolean;
  has_wiki: boolean;
  homepage: string | null;
  hooks_url: string;
  html_url: string;
  id: number;
  issue_comment_url: string;
  issue_events_url: string;
  issues_url: string;
  keys_url: string;
  labels_url: string;
  language: string | null;
  languages_url: string;
  license:   | {
     key: string;
     name: string;
     node_id: string;
     spdx_id: string | null;
     url: string | null;
     html_url?: string;
   }
     | null;
  merges_url: string;
  milestones_url: string;
  mirror_url: string | null;
  name: string;
  node_id: string;
  notifications_url: string;
  open_issues: number;
  open_issues_count: number;
  owner:   | {
     avatar_url: string;
     events_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     gravatar_id: string | null;
     html_url: string;
     id: number;
     login: string;
     node_id: string;
     organizations_url: string;
     received_events_url: string;
     repos_url: string;
     site_admin: boolean;
     starred_url: string;
     subscriptions_url: string;
     type: string;
     url: string;
     email?: string | null;
     name?: string | null;
     starred_at?: string;
     user_view_type?: string;
   }
     | null;
  private: boolean;
  pulls_url: string;
  pushed_at: string;
  releases_url: string;
  score: number;
  size: number;
  ssh_url: string;
  stargazers_count: number;
  stargazers_url: string;
  statuses_url: string;
  subscribers_url: string;
  subscription_url: string;
  svn_url: string;
  tags_url: string;
  teams_url: string;
  trees_url: string;
  updated_at: string;
  url: string;
  watchers: number;
  watchers_count: number;
  allow_auto_merge?: boolean;
  allow_forking?: boolean;
  allow_merge_commit?: boolean;
  allow_rebase_merge?: boolean;
  allow_squash_merge?: boolean;
  delete_branch_on_merge?: boolean;
  has_discussions?: boolean;
  is_template?: boolean;
  master_branch?: string;
  permissions?: {
     admin: boolean;
     pull: boolean;
     push: boolean;
     maintain?: boolean;
     triage?: boolean;
  };
  temp_clone_token?: string;
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
  topics?: string[];
  visibility?: string;
  web_commit_signoff_required?: boolean;
}[]
  | {
  created_at: string;
  created_by: string | null;
  curated: boolean;
  description: string | null;
  display_name: string | null;
  featured: boolean;
  name: string;
  released: string | null;
  score: number;
  short_description: string | null;
  updated_at: string;
  aliases?:   | {
     topic_relation?: {
        id?: number;
        name?: string;
        relation_type?: string;
        topic_id?: number;
     };
   }[]
     | null;
  logo_url?: string | null;
  related?:   | {
     topic_relation?: {
        id?: number;
        name?: string;
        relation_type?: string;
        topic_id?: number;
     };
   }[]
     | null;
  repository_count?: number | null;
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
}[]
  | {
  avatar_url: string;
  events_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  gravatar_id: string | null;
  html_url: string;
  id: number;
  login: string;
  node_id: string;
  organizations_url: string;
  received_events_url: string;
  repos_url: string;
  score: number;
  site_admin: boolean;
  starred_url: string;
  subscriptions_url: string;
  type: string;
  url: string;
  bio?: string | null;
  blog?: string | null;
  company?: string | null;
  created_at?: string;
  email?: string | null;
  followers?: number;
  following?: number;
  hireable?: boolean | null;
  location?: string | null;
  name?: string | null;
  public_gists?: number;
  public_repos?: number;
  suspended_at?: string | null;
  text_matches?: {
     fragment?: string;
     matches?: {
        indices?: ... | ...;
        text?: ... | ...;
     }[];
     object_type?: string | null;
     object_url?: string;
     property?: string;
  }[];
  updated_at?: string;
  user_view_type?: string;
}[]>;
```

Defined in: [src/toolkit/api.ts:135](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L135)

Executes a search query against the specified GitHub REST API search endpoint.

The `opts` parameter contains the search query options:

```ts
opts: {
  q: string,
  sort?: "indexed" | undefined,
  order?: "asc" | "desc" | undefined,
  per_page?: number | undefined,
  page?: number | undefined
}
```

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `endpoint` | \| `"code"` \| `"commits"` \| `"issuesAndPullRequests"` \| `"labels"` \| `"repos"` \| `"topics"` \| `"users"` | The name of the search endpoint to use (e.g., 'issuesAndPullRequests'). |
| `opts` | \{ `q`: `string`; `order?`: `"desc"` \| `"asc"`; `page?`: `number`; `per_page?`: `number`; `sort?`: `"indexed"`; \} | The search query parameters used to find issues and pull requests. (e.g., `{ q: 'repo:owner/repo is:issue' }`) |
| `opts.q` | `string` | **Description** The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching code](https://docs.github.com/search-github/searching-on-github/searching-code)" for a detailed list of qualifiers. |
| `opts.order?` | `"desc"` \| `"asc"` | **Deprecated** **Description** **This field is closing down.** Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `opts.page?` | `number` | - |
| `opts.per_page?` | `number` | - |
| `opts.sort?` | `"indexed"` | **Deprecated** **Description** **This field is closing down.** Sorts the results of your query. Can only be `indexed`, which indicates how recently a file has been indexed by the GitHub search infrastructure. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results) |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance used to interact with the GitHub REST API. |

#### Returns

`Promise`\<
  \| \{
  `git_url`: `string`;
  `html_url`: `string`;
  `name`: `string`;
  `path`: `string`;
  `repository`: \{
     `archive_url`: `string`;
     `assignees_url`: `string`;
     `blobs_url`: `string`;
     `branches_url`: `string`;
     `collaborators_url`: `string`;
     `comments_url`: `string`;
     `commits_url`: `string`;
     `compare_url`: `string`;
     `contents_url`: `string`;
     `contributors_url`: `string`;
     `deployments_url`: `string`;
     `description`: `string` \| `null`;
     `downloads_url`: `string`;
     `events_url`: `string`;
     `fork`: `boolean`;
     `forks_url`: `string`;
     `full_name`: `string`;
     `git_commits_url`: `string`;
     `git_refs_url`: `string`;
     `git_tags_url`: `string`;
     `hooks_url`: `string`;
     `html_url`: `string`;
     `id`: `number`;
     `issue_comment_url`: `string`;
     `issue_events_url`: `string`;
     `issues_url`: `string`;
     `keys_url`: `string`;
     `labels_url`: `string`;
     `languages_url`: `string`;
     `merges_url`: `string`;
     `milestones_url`: `string`;
     `name`: `string`;
     `node_id`: `string`;
     `notifications_url`: `string`;
     `owner`: \{
        `avatar_url`: `string`;
        `events_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `html_url`: `string`;
        `id`: `number`;
        `login`: `string`;
        `node_id`: `string`;
        `organizations_url`: `string`;
        `received_events_url`: `string`;
        `repos_url`: `string`;
        `site_admin`: `boolean`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `type`: `string`;
        `url`: `string`;
        `email?`: `string` \| `null`;
        `name?`: `string` \| `null`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
     \};
     `private`: `boolean`;
     `pulls_url`: `string`;
     `releases_url`: `string`;
     `stargazers_url`: `string`;
     `statuses_url`: `string`;
     `subscribers_url`: `string`;
     `subscription_url`: `string`;
     `tags_url`: `string`;
     `teams_url`: `string`;
     `trees_url`: `string`;
     `url`: `string`;
     `allow_forking?`: `boolean`;
     `archived?`: `boolean`;
     `clone_url?`: `string`;
     `code_of_conduct?`: \{
        `html_url`: `string` \| `null`;
        `key`: `string`;
        `name`: `string`;
        `url`: `string`;
        `body?`: `string`;
     \};
     `created_at?`: `string` \| `null`;
     `custom_properties?`: \{
      \[`key`: `string`\]: `unknown`;
     \};
     `default_branch?`: `string`;
     `delete_branch_on_merge?`: `boolean`;
     `disabled?`: `boolean`;
     `forks?`: `number`;
     `forks_count?`: `number`;
     `git_url?`: `string`;
     `has_discussions?`: `boolean`;
     `has_downloads?`: `boolean`;
     `has_issues?`: `boolean`;
     `has_pages?`: `boolean`;
     `has_projects?`: `boolean`;
     `has_wiki?`: `boolean`;
     `homepage?`: `string` \| `null`;
     `is_template?`: `boolean`;
     `language?`: `string` \| `null`;
     `license?`:   \| \{
        `key?`: `string`;
        `name?`: `string`;
        `node_id?`: `string`;
        `spdx_id?`: `string`;
        `url?`: `string`;
      \}
        \| `null`;
     `mirror_url?`: `string` \| `null`;
     `network_count?`: `number`;
     `open_issues?`: `number`;
     `open_issues_count?`: `number`;
     `permissions?`: \{
        `admin?`: `boolean`;
        `maintain?`: `boolean`;
        `pull?`: `boolean`;
        `push?`: `boolean`;
        `triage?`: `boolean`;
     \};
     `pushed_at?`: `string` \| `null`;
     `role_name?`: `string`;
     `security_and_analysis?`:   \| \{
        `advanced_security?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `code_security?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `dependabot_security_updates?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_ai_detection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_non_provider_patterns?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_push_protection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
      \}
        \| `null`;
     `size?`: `number`;
     `ssh_url?`: `string`;
     `stargazers_count?`: `number`;
     `subscribers_count?`: `number`;
     `svn_url?`: `string`;
     `temp_clone_token?`: `string`;
     `topics?`: `string`[];
     `updated_at?`: `string` \| `null`;
     `visibility?`: `string`;
     `watchers?`: `number`;
     `watchers_count?`: `number`;
     `web_commit_signoff_required?`: `boolean`;
  \};
  `score`: `number`;
  `sha`: `string`;
  `url`: `string`;
  `file_size?`: `number`;
  `language?`: `string` \| `null`;
  `last_modified_at?`: `string`;
  `line_numbers?`: `string`[];
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
\}[]
  \| \{
  `author`:   \| \{
     `avatar_url`: `string`;
     `events_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `html_url`: `string`;
     `id`: `number`;
     `login`: `string`;
     `node_id`: `string`;
     `organizations_url`: `string`;
     `received_events_url`: `string`;
     `repos_url`: `string`;
     `site_admin`: `boolean`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `type`: `string`;
     `url`: `string`;
     `email?`: `string` \| `null`;
     `name?`: `string` \| `null`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `comments_url`: `string`;
  `commit`: \{
     `author`: \{
        `date`: `string`;
        `email`: `string`;
        `name`: `string`;
     \};
     `comment_count`: `number`;
     `committer`:   \| \{
        `date?`: `string`;
        `email?`: `string`;
        `name?`: `string`;
      \}
        \| `null`;
     `message`: `string`;
     `tree`: \{
        `sha`: `string`;
        `url`: `string`;
     \};
     `url`: `string`;
     `verification?`: \{
        `payload`: `string` \| `null`;
        `reason`: `string`;
        `signature`: `string` \| `null`;
        `verified`: `boolean`;
        `verified_at`: `string` \| `null`;
     \};
  \};
  `committer`:   \| \{
     `date?`: `string`;
     `email?`: `string`;
     `name?`: `string`;
   \}
     \| `null`;
  `html_url`: `string`;
  `node_id`: `string`;
  `parents`: \{
     `html_url?`: `string`;
     `sha?`: `string`;
     `url?`: `string`;
  \}[];
  `repository`: \{
     `archive_url`: `string`;
     `assignees_url`: `string`;
     `blobs_url`: `string`;
     `branches_url`: `string`;
     `collaborators_url`: `string`;
     `comments_url`: `string`;
     `commits_url`: `string`;
     `compare_url`: `string`;
     `contents_url`: `string`;
     `contributors_url`: `string`;
     `deployments_url`: `string`;
     `description`: `string` \| `null`;
     `downloads_url`: `string`;
     `events_url`: `string`;
     `fork`: `boolean`;
     `forks_url`: `string`;
     `full_name`: `string`;
     `git_commits_url`: `string`;
     `git_refs_url`: `string`;
     `git_tags_url`: `string`;
     `hooks_url`: `string`;
     `html_url`: `string`;
     `id`: `number`;
     `issue_comment_url`: `string`;
     `issue_events_url`: `string`;
     `issues_url`: `string`;
     `keys_url`: `string`;
     `labels_url`: `string`;
     `languages_url`: `string`;
     `merges_url`: `string`;
     `milestones_url`: `string`;
     `name`: `string`;
     `node_id`: `string`;
     `notifications_url`: `string`;
     `owner`: \{
        `avatar_url`: `string`;
        `events_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `html_url`: `string`;
        `id`: `number`;
        `login`: `string`;
        `node_id`: `string`;
        `organizations_url`: `string`;
        `received_events_url`: `string`;
        `repos_url`: `string`;
        `site_admin`: `boolean`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `type`: `string`;
        `url`: `string`;
        `email?`: `string` \| `null`;
        `name?`: `string` \| `null`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
     \};
     `private`: `boolean`;
     `pulls_url`: `string`;
     `releases_url`: `string`;
     `stargazers_url`: `string`;
     `statuses_url`: `string`;
     `subscribers_url`: `string`;
     `subscription_url`: `string`;
     `tags_url`: `string`;
     `teams_url`: `string`;
     `trees_url`: `string`;
     `url`: `string`;
     `allow_forking?`: `boolean`;
     `archived?`: `boolean`;
     `clone_url?`: `string`;
     `code_of_conduct?`: \{
        `html_url`: `string` \| `null`;
        `key`: `string`;
        `name`: `string`;
        `url`: `string`;
        `body?`: `string`;
     \};
     `created_at?`: `string` \| `null`;
     `custom_properties?`: \{
      \[`key`: `string`\]: `unknown`;
     \};
     `default_branch?`: `string`;
     `delete_branch_on_merge?`: `boolean`;
     `disabled?`: `boolean`;
     `forks?`: `number`;
     `forks_count?`: `number`;
     `git_url?`: `string`;
     `has_discussions?`: `boolean`;
     `has_downloads?`: `boolean`;
     `has_issues?`: `boolean`;
     `has_pages?`: `boolean`;
     `has_projects?`: `boolean`;
     `has_wiki?`: `boolean`;
     `homepage?`: `string` \| `null`;
     `is_template?`: `boolean`;
     `language?`: `string` \| `null`;
     `license?`:   \| \{
        `key?`: `string`;
        `name?`: `string`;
        `node_id?`: `string`;
        `spdx_id?`: `string`;
        `url?`: `string`;
      \}
        \| `null`;
     `mirror_url?`: `string` \| `null`;
     `network_count?`: `number`;
     `open_issues?`: `number`;
     `open_issues_count?`: `number`;
     `permissions?`: \{
        `admin?`: `boolean`;
        `maintain?`: `boolean`;
        `pull?`: `boolean`;
        `push?`: `boolean`;
        `triage?`: `boolean`;
     \};
     `pushed_at?`: `string` \| `null`;
     `role_name?`: `string`;
     `security_and_analysis?`:   \| \{
        `advanced_security?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `code_security?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `dependabot_security_updates?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_ai_detection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_non_provider_patterns?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_push_protection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
      \}
        \| `null`;
     `size?`: `number`;
     `ssh_url?`: `string`;
     `stargazers_count?`: `number`;
     `subscribers_count?`: `number`;
     `svn_url?`: `string`;
     `temp_clone_token?`: `string`;
     `topics?`: `string`[];
     `updated_at?`: `string` \| `null`;
     `visibility?`: `string`;
     `watchers?`: `number`;
     `watchers_count?`: `number`;
     `web_commit_signoff_required?`: `boolean`;
  \};
  `score`: `number`;
  `sha`: `string`;
  `url`: `string`;
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
\}[]
  \| \{
  `assignee`:   \| \{
     `avatar_url`: `string`;
     `events_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `html_url`: `string`;
     `id`: `number`;
     `login`: `string`;
     `node_id`: `string`;
     `organizations_url`: `string`;
     `received_events_url`: `string`;
     `repos_url`: `string`;
     `site_admin`: `boolean`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `type`: `string`;
     `url`: `string`;
     `email?`: `string` \| `null`;
     `name?`: `string` \| `null`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `author_association`:   \| `"COLLABORATOR"`
     \| `"CONTRIBUTOR"`
     \| `"FIRST_TIMER"`
     \| `"FIRST_TIME_CONTRIBUTOR"`
     \| `"MANNEQUIN"`
     \| `"MEMBER"`
     \| `"NONE"`
     \| `"OWNER"`;
  `closed_at`: `string` \| `null`;
  `comments`: `number`;
  `comments_url`: `string`;
  `created_at`: `string`;
  `events_url`: `string`;
  `html_url`: `string`;
  `id`: `number`;
  `labels`: \{
     `color?`: `string`;
     `default?`: `boolean`;
     `description?`: `string` \| `null`;
     `id?`: `number`;
     `name?`: `string`;
     `node_id?`: `string`;
     `url?`: `string`;
  \}[];
  `labels_url`: `string`;
  `locked`: `boolean`;
  `milestone`:   \| \{
     `closed_at`: `string` \| `null`;
     `closed_issues`: `number`;
     `created_at`: `string`;
     `creator`:   \| \{
        `avatar_url`: `string`;
        `events_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `html_url`: `string`;
        `id`: `number`;
        `login`: `string`;
        `node_id`: `string`;
        `organizations_url`: `string`;
        `received_events_url`: `string`;
        `repos_url`: `string`;
        `site_admin`: `boolean`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `type`: `string`;
        `url`: `string`;
        `email?`: `string` \| `null`;
        `name?`: `string` \| `null`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
      \}
        \| `null`;
     `description`: `string` \| `null`;
     `due_on`: `string` \| `null`;
     `html_url`: `string`;
     `id`: `number`;
     `labels_url`: `string`;
     `node_id`: `string`;
     `number`: `number`;
     `open_issues`: `number`;
     `state`: `"open"` \| `"closed"`;
     `title`: `string`;
     `updated_at`: `string`;
     `url`: `string`;
   \}
     \| `null`;
  `node_id`: `string`;
  `number`: `number`;
  `repository_url`: `string`;
  `score`: `number`;
  `state`: `string`;
  `title`: `string`;
  `updated_at`: `string`;
  `url`: `string`;
  `user`:   \| \{
     `avatar_url`: `string`;
     `events_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `html_url`: `string`;
     `id`: `number`;
     `login`: `string`;
     `node_id`: `string`;
     `organizations_url`: `string`;
     `received_events_url`: `string`;
     `repos_url`: `string`;
     `site_admin`: `boolean`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `type`: `string`;
     `url`: `string`;
     `email?`: `string` \| `null`;
     `name?`: `string` \| `null`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `active_lock_reason?`: `string` \| `null`;
  `assignees?`:   \| \{
     `avatar_url`: `string`;
     `events_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `html_url`: `string`;
     `id`: `number`;
     `login`: `string`;
     `node_id`: `string`;
     `organizations_url`: `string`;
     `received_events_url`: `string`;
     `repos_url`: `string`;
     `site_admin`: `boolean`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `type`: `string`;
     `url`: `string`;
     `email?`: `string` \| `null`;
     `name?`: `string` \| `null`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}[]
     \| `null`;
  `body?`: `string`;
  `body_html?`: `string`;
  `body_text?`: `string`;
  `draft?`: `boolean`;
  `issue_dependencies_summary?`: \{
     `blocked_by`: `number`;
     `blocking`: `number`;
     `total_blocked_by`: `number`;
     `total_blocking`: `number`;
  \};
  `issue_field_values?`: \{
     `data_type`: `"number"` \| `"text"` \| `"single_select"` \| `"date"`;
     `issue_field_id`: `number`;
     `node_id`: `string`;
     `value`: `string` \| `number` \| `null`;
     `single_select_option?`:   \| \{
        `color`: `string`;
        `id`: `number`;
        `name`: `string`;
      \}
        \| `null`;
  \}[];
  `performed_via_github_app?`:   \| \{
     `created_at`: `string`;
     `description`: `string` \| `null`;
     `events`: `string`[];
     `external_url`: `string`;
     `html_url`: `string`;
     `id`: `number`;
     `name`: `string`;
     `node_id`: `string`;
     `owner`:   \| \{
        `avatar_url`: `string`;
        `events_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `html_url`: `string`;
        `id`: `number`;
        `login`: `string`;
        `node_id`: `string`;
        `organizations_url`: `string`;
        `received_events_url`: `string`;
        `repos_url`: `string`;
        `site_admin`: `boolean`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `type`: `string`;
        `url`: `string`;
        `email?`: `string` \| `null`;
        `name?`: `string` \| `null`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
      \}
        \| \{
        `avatar_url`: `string`;
        `created_at`: `string` \| `null`;
        `html_url`: `string`;
        `id`: `number`;
        `name`: `string`;
        `node_id`: `string`;
        `slug`: `string`;
        `updated_at`: `string` \| `null`;
        `description?`: `string` \| `null`;
        `website_url?`: `string` \| `null`;
      \};
     `permissions`: \{
      \[`key`: `string`\]: `string` \| `undefined`;
        `checks?`: `string`;
        `contents?`: `string`;
        `deployments?`: `string`;
        `issues?`: `string`;
        `metadata?`: `string`;
     \};
     `updated_at`: `string`;
     `client_id?`: `string`;
     `installations_count?`: `number`;
     `slug?`: `string`;
   \}
     \| `null`;
  `pull_request?`: \{
     `diff_url`: `string` \| `null`;
     `html_url`: `string` \| `null`;
     `patch_url`: `string` \| `null`;
     `url`: `string` \| `null`;
     `merged_at?`: `string` \| `null`;
  \};
  `reactions?`: \{
     `"-1"`: `number`;
     `"+1"`: `number`;
     `confused`: `number`;
     `eyes`: `number`;
     `heart`: `number`;
     `hooray`: `number`;
     `laugh`: `number`;
     `rocket`: `number`;
     `total_count`: `number`;
     `url`: `string`;
  \};
  `repository?`: \{
     `archive_url`: `string`;
     `archived`: `boolean`;
     `assignees_url`: `string`;
     `blobs_url`: `string`;
     `branches_url`: `string`;
     `clone_url`: `string`;
     `collaborators_url`: `string`;
     `comments_url`: `string`;
     `commits_url`: `string`;
     `compare_url`: `string`;
     `contents_url`: `string`;
     `contributors_url`: `string`;
     `created_at`: `string` \| `null`;
     `default_branch`: `string`;
     `deployments_url`: `string`;
     `description`: `string` \| `null`;
     `disabled`: `boolean`;
     `downloads_url`: `string`;
     `events_url`: `string`;
     `fork`: `boolean`;
     `forks`: `number`;
     `forks_count`: `number`;
     `forks_url`: `string`;
     `full_name`: `string`;
     `git_commits_url`: `string`;
     `git_refs_url`: `string`;
     `git_tags_url`: `string`;
     `git_url`: `string`;
     `has_downloads`: `boolean`;
     `has_issues`: `boolean`;
     `has_pages`: `boolean`;
     `has_projects`: `boolean`;
     `has_wiki`: `boolean`;
     `homepage`: `string` \| `null`;
     `hooks_url`: `string`;
     `html_url`: `string`;
     `id`: `number`;
     `issue_comment_url`: `string`;
     `issue_events_url`: `string`;
     `issues_url`: `string`;
     `keys_url`: `string`;
     `labels_url`: `string`;
     `language`: `string` \| `null`;
     `languages_url`: `string`;
     `license`:   \| \{
        `key`: `string`;
        `name`: `string`;
        `node_id`: `string`;
        `spdx_id`: `string` \| `null`;
        `url`: `string` \| `null`;
        `html_url?`: `string`;
      \}
        \| `null`;
     `merges_url`: `string`;
     `milestones_url`: `string`;
     `mirror_url`: `string` \| `null`;
     `name`: `string`;
     `node_id`: `string`;
     `notifications_url`: `string`;
     `open_issues`: `number`;
     `open_issues_count`: `number`;
     `owner`: \{
        `avatar_url`: `string`;
        `events_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `html_url`: `string`;
        `id`: `number`;
        `login`: `string`;
        `node_id`: `string`;
        `organizations_url`: `string`;
        `received_events_url`: `string`;
        `repos_url`: `string`;
        `site_admin`: `boolean`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `type`: `string`;
        `url`: `string`;
        `email?`: `string` \| `null`;
        `name?`: `string` \| `null`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
     \};
     `private`: `boolean`;
     `pulls_url`: `string`;
     `pushed_at`: `string` \| `null`;
     `releases_url`: `string`;
     `size`: `number`;
     `ssh_url`: `string`;
     `stargazers_count`: `number`;
     `stargazers_url`: `string`;
     `statuses_url`: `string`;
     `subscribers_url`: `string`;
     `subscription_url`: `string`;
     `svn_url`: `string`;
     `tags_url`: `string`;
     `teams_url`: `string`;
     `trees_url`: `string`;
     `updated_at`: `string` \| `null`;
     `url`: `string`;
     `watchers`: `number`;
     `watchers_count`: `number`;
     `allow_auto_merge?`: `boolean`;
     `allow_forking?`: `boolean`;
     `allow_merge_commit?`: `boolean`;
     `allow_rebase_merge?`: `boolean`;
     `allow_squash_merge?`: `boolean`;
     `allow_update_branch?`: `boolean`;
     `anonymous_access_enabled?`: `boolean`;
     `code_search_index_status?`: \{
        `lexical_commit_sha?`: `string`;
        `lexical_search_ok?`: `boolean`;
     \};
     `delete_branch_on_merge?`: `boolean`;
     `has_discussions?`: `boolean`;
     `is_template?`: `boolean`;
     `master_branch?`: `string`;
     `merge_commit_message?`: `"PR_TITLE"` \| `"PR_BODY"` \| `"BLANK"`;
     `merge_commit_title?`: `"PR_TITLE"` \| `"MERGE_MESSAGE"`;
     `permissions?`: \{
        `admin`: `boolean`;
        `pull`: `boolean`;
        `push`: `boolean`;
        `maintain?`: `boolean`;
        `triage?`: `boolean`;
     \};
     `squash_merge_commit_message?`: `"PR_BODY"` \| `"COMMIT_MESSAGES"` \| `"BLANK"`;
     `squash_merge_commit_title?`: `"PR_TITLE"` \| `"COMMIT_OR_PR_TITLE"`;
     `starred_at?`: `string`;
     `temp_clone_token?`: `string`;
     `topics?`: `string`[];
     `use_squash_pr_title_as_default?`: `boolean`;
     `visibility?`: `string`;
     `web_commit_signoff_required?`: `boolean`;
  \};
  `state_reason?`: `string` \| `null`;
  `sub_issues_summary?`: \{
     `completed`: `number`;
     `percent_completed`: `number`;
     `total`: `number`;
  \};
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
  `timeline_url?`: `string`;
  `type?`:   \| \{
     `description`: `string` \| `null`;
     `id`: `number`;
     `name`: `string`;
     `node_id`: `string`;
     `color?`:   \| `"gray"`
        \| `"blue"`
        \| `"green"`
        \| `"yellow"`
        \| `"orange"`
        \| `"red"`
        \| `"pink"`
        \| `"purple"`
        \| `null`;
     `created_at?`: `string`;
     `is_enabled?`: `boolean`;
     `updated_at?`: `string`;
   \}
     \| `null`;
\}[]
  \| \{
  `color`: `string`;
  `default`: `boolean`;
  `description`: `string` \| `null`;
  `id`: `number`;
  `name`: `string`;
  `node_id`: `string`;
  `score`: `number`;
  `url`: `string`;
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
\}[]
  \| \{
  `archive_url`: `string`;
  `archived`: `boolean`;
  `assignees_url`: `string`;
  `blobs_url`: `string`;
  `branches_url`: `string`;
  `clone_url`: `string`;
  `collaborators_url`: `string`;
  `comments_url`: `string`;
  `commits_url`: `string`;
  `compare_url`: `string`;
  `contents_url`: `string`;
  `contributors_url`: `string`;
  `created_at`: `string`;
  `default_branch`: `string`;
  `deployments_url`: `string`;
  `description`: `string` \| `null`;
  `disabled`: `boolean`;
  `downloads_url`: `string`;
  `events_url`: `string`;
  `fork`: `boolean`;
  `forks`: `number`;
  `forks_count`: `number`;
  `forks_url`: `string`;
  `full_name`: `string`;
  `git_commits_url`: `string`;
  `git_refs_url`: `string`;
  `git_tags_url`: `string`;
  `git_url`: `string`;
  `has_downloads`: `boolean`;
  `has_issues`: `boolean`;
  `has_pages`: `boolean`;
  `has_projects`: `boolean`;
  `has_wiki`: `boolean`;
  `homepage`: `string` \| `null`;
  `hooks_url`: `string`;
  `html_url`: `string`;
  `id`: `number`;
  `issue_comment_url`: `string`;
  `issue_events_url`: `string`;
  `issues_url`: `string`;
  `keys_url`: `string`;
  `labels_url`: `string`;
  `language`: `string` \| `null`;
  `languages_url`: `string`;
  `license`:   \| \{
     `key`: `string`;
     `name`: `string`;
     `node_id`: `string`;
     `spdx_id`: `string` \| `null`;
     `url`: `string` \| `null`;
     `html_url?`: `string`;
   \}
     \| `null`;
  `merges_url`: `string`;
  `milestones_url`: `string`;
  `mirror_url`: `string` \| `null`;
  `name`: `string`;
  `node_id`: `string`;
  `notifications_url`: `string`;
  `open_issues`: `number`;
  `open_issues_count`: `number`;
  `owner`:   \| \{
     `avatar_url`: `string`;
     `events_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `html_url`: `string`;
     `id`: `number`;
     `login`: `string`;
     `node_id`: `string`;
     `organizations_url`: `string`;
     `received_events_url`: `string`;
     `repos_url`: `string`;
     `site_admin`: `boolean`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `type`: `string`;
     `url`: `string`;
     `email?`: `string` \| `null`;
     `name?`: `string` \| `null`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `private`: `boolean`;
  `pulls_url`: `string`;
  `pushed_at`: `string`;
  `releases_url`: `string`;
  `score`: `number`;
  `size`: `number`;
  `ssh_url`: `string`;
  `stargazers_count`: `number`;
  `stargazers_url`: `string`;
  `statuses_url`: `string`;
  `subscribers_url`: `string`;
  `subscription_url`: `string`;
  `svn_url`: `string`;
  `tags_url`: `string`;
  `teams_url`: `string`;
  `trees_url`: `string`;
  `updated_at`: `string`;
  `url`: `string`;
  `watchers`: `number`;
  `watchers_count`: `number`;
  `allow_auto_merge?`: `boolean`;
  `allow_forking?`: `boolean`;
  `allow_merge_commit?`: `boolean`;
  `allow_rebase_merge?`: `boolean`;
  `allow_squash_merge?`: `boolean`;
  `delete_branch_on_merge?`: `boolean`;
  `has_discussions?`: `boolean`;
  `is_template?`: `boolean`;
  `master_branch?`: `string`;
  `permissions?`: \{
     `admin`: `boolean`;
     `pull`: `boolean`;
     `push`: `boolean`;
     `maintain?`: `boolean`;
     `triage?`: `boolean`;
  \};
  `temp_clone_token?`: `string`;
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
  `topics?`: `string`[];
  `visibility?`: `string`;
  `web_commit_signoff_required?`: `boolean`;
\}[]
  \| \{
  `created_at`: `string`;
  `created_by`: `string` \| `null`;
  `curated`: `boolean`;
  `description`: `string` \| `null`;
  `display_name`: `string` \| `null`;
  `featured`: `boolean`;
  `name`: `string`;
  `released`: `string` \| `null`;
  `score`: `number`;
  `short_description`: `string` \| `null`;
  `updated_at`: `string`;
  `aliases?`:   \| \{
     `topic_relation?`: \{
        `id?`: `number`;
        `name?`: `string`;
        `relation_type?`: `string`;
        `topic_id?`: `number`;
     \};
   \}[]
     \| `null`;
  `logo_url?`: `string` \| `null`;
  `related?`:   \| \{
     `topic_relation?`: \{
        `id?`: `number`;
        `name?`: `string`;
        `relation_type?`: `string`;
        `topic_id?`: `number`;
     \};
   \}[]
     \| `null`;
  `repository_count?`: `number` \| `null`;
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
\}[]
  \| \{
  `avatar_url`: `string`;
  `events_url`: `string`;
  `followers_url`: `string`;
  `following_url`: `string`;
  `gists_url`: `string`;
  `gravatar_id`: `string` \| `null`;
  `html_url`: `string`;
  `id`: `number`;
  `login`: `string`;
  `node_id`: `string`;
  `organizations_url`: `string`;
  `received_events_url`: `string`;
  `repos_url`: `string`;
  `score`: `number`;
  `site_admin`: `boolean`;
  `starred_url`: `string`;
  `subscriptions_url`: `string`;
  `type`: `string`;
  `url`: `string`;
  `bio?`: `string` \| `null`;
  `blog?`: `string` \| `null`;
  `company?`: `string` \| `null`;
  `created_at?`: `string`;
  `email?`: `string` \| `null`;
  `followers?`: `number`;
  `following?`: `number`;
  `hireable?`: `boolean` \| `null`;
  `location?`: `string` \| `null`;
  `name?`: `string` \| `null`;
  `public_gists?`: `number`;
  `public_repos?`: `number`;
  `suspended_at?`: `string` \| `null`;
  `text_matches?`: \{
     `fragment?`: `string`;
     `matches?`: \{
        `indices?`: ... \| ...;
        `text?`: ... \| ...;
     \}[];
     `object_type?`: `string` \| `null`;
     `object_url?`: `string`;
     `property?`: `string`;
  \}[];
  `updated_at?`: `string`;
  `user_view_type?`: `string`;
\}[]\>

A promise that resolves to an array of search result items matching the query.

#### Remarks

**See also:** https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10
