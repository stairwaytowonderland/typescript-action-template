[**Toolkit**](../README.md)

***

[Toolkit](../README.md) / #toolkit/api

# #toolkit/api

GitHub API related helper functions and types for the toolkit.

Provides helper functions and types to interact with the GitHub API.

## Interfaces

### SearchItemMap

Defined in: [api.ts:235](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L235)

Response item attributes returned across GitHub search endpoints.

#### Remarks

**See also:**

- [SearchEndpoint](#searchendpoint)
- [RawSearchItem](#rawsearchitem)
- [UnionMap](types.md#unionmap)

#### Extends

- [`UnionMap`](types.md#unionmap)\<[`RawSearchItem`](#rawsearchitem)\<[`SearchEndpoint`](#searchendpoint)\>\>

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="active_lock_reason"></a> `active_lock_reason?` | `string` \| `null` | - | `UnionMap.active_lock_reason` |  |
| <a id="aliases"></a> `aliases?` | \| \{ `topic_relation?`: \{ `id?`: `number`; `name?`: `string`; `relation_type?`: `string`; `topic_id?`: `number`; \}; \}[] \| `null` | - | `UnionMap.aliases` |  |
| <a id="allow_auto_merge"></a> `allow_auto_merge?` | `boolean` | - | `UnionMap.allow_auto_merge` |  |
| <a id="allow_forking"></a> `allow_forking?` | `boolean` | - | `UnionMap.allow_forking` |  |
| <a id="allow_merge_commit"></a> `allow_merge_commit?` | `boolean` | - | `UnionMap.allow_merge_commit` |  |
| <a id="allow_rebase_merge"></a> `allow_rebase_merge?` | `boolean` | - | `UnionMap.allow_rebase_merge` |  |
| <a id="allow_squash_merge"></a> `allow_squash_merge?` | `boolean` | - | `UnionMap.allow_squash_merge` |  |
| <a id="archive_url"></a> `archive_url?` | `string` | - | `UnionMap.archive_url` |  |
| <a id="archived"></a> `archived?` | `boolean` | - | `UnionMap.archived` |  |
| <a id="assignee"></a> `assignee?` | \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \} \| `null` | - | `UnionMap.assignee` |  |
| <a id="assignees"></a> `assignees?` | \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \}[] \| `null` | - | `UnionMap.assignees` |  |
| <a id="assignees_url"></a> `assignees_url?` | `string` | - | `UnionMap.assignees_url` |  |
| <a id="author"></a> `author?` | \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \} \| `null` | - | `UnionMap.author` |  |
| <a id="author_association"></a> `author_association?` | \| `"COLLABORATOR"` \| `"CONTRIBUTOR"` \| `"FIRST_TIMER"` \| `"FIRST_TIME_CONTRIBUTOR"` \| `"MANNEQUIN"` \| `"MEMBER"` \| `"NONE"` \| `"OWNER"` | - | `UnionMap.author_association` |  |
| <a id="avatar_url"></a> `avatar_url?` | `string` | - | `UnionMap.avatar_url` |  |
| <a id="bio"></a> `bio?` | `string` \| `null` | - | `UnionMap.bio` |  |
| <a id="blobs_url"></a> `blobs_url?` | `string` | - | `UnionMap.blobs_url` |  |
| <a id="blog"></a> `blog?` | `string` \| `null` | - | `UnionMap.blog` |  |
| <a id="body"></a> `body?` | `string` | - | `UnionMap.body` |  |
| <a id="body_html"></a> `body_html?` | `string` | - | `UnionMap.body_html` |  |
| <a id="body_text"></a> `body_text?` | `string` | - | `UnionMap.body_text` |  |
| <a id="branches_url"></a> `branches_url?` | `string` | - | `UnionMap.branches_url` |  |
| <a id="clone_url"></a> `clone_url?` | `string` | - | `UnionMap.clone_url` |  |
| <a id="closed_at"></a> `closed_at?` | `string` \| `null` | - | `UnionMap.closed_at` |  |
| <a id="collaborators_url"></a> `collaborators_url?` | `string` | - | `UnionMap.collaborators_url` |  |
| <a id="color"></a> `color?` | `string` | - | `UnionMap.color` |  |
| <a id="comments"></a> `comments?` | `number` | - | `UnionMap.comments` |  |
| <a id="comments_url"></a> `comments_url?` | `string` | - | `UnionMap.comments_url` |  |
| <a id="commit"></a> `commit?` | \{ `author`: \{ `date`: `string`; `email`: `string`; `name`: `string`; \}; `comment_count`: `number`; `committer`: \| \{ `date?`: `string`; `email?`: `string`; `name?`: `string`; \} \| `null`; `message`: `string`; `tree`: \{ `sha`: `string`; `url`: `string`; \}; `url`: `string`; `verification?`: \{ `payload`: `string` \| `null`; `reason`: `string`; `signature`: `string` \| `null`; `verified`: `boolean`; `verified_at`: `string` \| `null`; \}; \} | - | `UnionMap.commit` |  |
| `commit.author` | \{ `date`: `string`; `email`: `string`; `name`: `string`; \} | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28359 |
| `commit.author.date` | `string` | Format: date-time | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28363 |
| `commit.author.email` | `string` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28361 |
| `commit.author.name` | `string` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28360 |
| `commit.comment_count` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28366 |
| `commit.committer` | \| \{ `date?`: `string`; `email?`: `string`; `name?`: `string`; \} \| `null` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28365 |
| `commit.message` | `string` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28367 |
| `commit.tree` | \{ `sha`: `string`; `url`: `string`; \} | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28368 |
| `commit.tree.sha` | `string` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28369 |
| `commit.tree.url` | `string` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28371 |
| `commit.url` | `string` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28374 |
| `commit.verification?` | \{ `payload`: `string` \| `null`; `reason`: `string`; `signature`: `string` \| `null`; `verified`: `boolean`; `verified_at`: `string` \| `null`; \} | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28375 |
| `commit.verification.payload` | `string` \| `null` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:23080 |
| `commit.verification.reason` | `string` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:23079 |
| `commit.verification.signature` | `string` \| `null` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:23081 |
| `commit.verification.verified` | `boolean` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:23078 |
| `commit.verification.verified_at` | `string` \| `null` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:23082 |
| <a id="commits_url"></a> `commits_url?` | `string` | - | `UnionMap.commits_url` |  |
| <a id="committer"></a> `committer?` | \| \{ `date?`: `string`; `email?`: `string`; `name?`: `string`; \} \| `null` | - | `UnionMap.committer` |  |
| <a id="company"></a> `company?` | `string` \| `null` | - | `UnionMap.company` |  |
| <a id="compare_url"></a> `compare_url?` | `string` | - | `UnionMap.compare_url` |  |
| <a id="contents_url"></a> `contents_url?` | `string` | - | `UnionMap.contents_url` |  |
| <a id="contributors_url"></a> `contributors_url?` | `string` | - | `UnionMap.contributors_url` |  |
| <a id="created_at"></a> `created_at?` | `string` | - | `UnionMap.created_at` |  |
| <a id="created_by"></a> `created_by?` | `string` \| `null` | - | `UnionMap.created_by` |  |
| <a id="curated"></a> `curated?` | `boolean` | - | `UnionMap.curated` |  |
| <a id="default"></a> `default?` | `boolean` | - | `UnionMap.default` |  |
| <a id="default_branch"></a> `default_branch?` | `string` | - | `UnionMap.default_branch` |  |
| <a id="delete_branch_on_merge"></a> `delete_branch_on_merge?` | `boolean` | - | `UnionMap.delete_branch_on_merge` |  |
| <a id="deployments_url"></a> `deployments_url?` | `string` | - | `UnionMap.deployments_url` |  |
| <a id="description"></a> `description?` | `string` \| `null` | - | `UnionMap.description` |  |
| <a id="disabled"></a> `disabled?` | `boolean` | - | `UnionMap.disabled` |  |
| <a id="display_name"></a> `display_name?` | `string` \| `null` | - | `UnionMap.display_name` |  |
| <a id="downloads_url"></a> `downloads_url?` | `string` | - | `UnionMap.downloads_url` |  |
| <a id="draft"></a> `draft?` | `boolean` | - | `UnionMap.draft` |  |
| <a id="email"></a> `email?` | `string` \| `null` | - | `UnionMap.email` |  |
| <a id="events_url"></a> `events_url?` | `string` | - | `UnionMap.events_url` |  |
| <a id="featured"></a> `featured?` | `boolean` | - | `UnionMap.featured` |  |
| <a id="file_size"></a> `file_size?` | `number` | - | `UnionMap.file_size` |  |
| <a id="followers"></a> `followers?` | `number` | - | `UnionMap.followers` |  |
| <a id="followers_url"></a> `followers_url?` | `string` | - | `UnionMap.followers_url` |  |
| <a id="following"></a> `following?` | `number` | - | `UnionMap.following` |  |
| <a id="following_url"></a> `following_url?` | `string` | - | `UnionMap.following_url` |  |
| <a id="fork"></a> `fork?` | `boolean` | - | `UnionMap.fork` |  |
| <a id="forks"></a> `forks?` | `number` | - | `UnionMap.forks` |  |
| <a id="forks_count"></a> `forks_count?` | `number` | - | `UnionMap.forks_count` |  |
| <a id="forks_url"></a> `forks_url?` | `string` | - | `UnionMap.forks_url` |  |
| <a id="full_name"></a> `full_name?` | `string` | - | `UnionMap.full_name` |  |
| <a id="gists_url"></a> `gists_url?` | `string` | - | `UnionMap.gists_url` |  |
| <a id="git_commits_url"></a> `git_commits_url?` | `string` | - | `UnionMap.git_commits_url` |  |
| <a id="git_refs_url"></a> `git_refs_url?` | `string` | - | `UnionMap.git_refs_url` |  |
| <a id="git_tags_url"></a> `git_tags_url?` | `string` | - | `UnionMap.git_tags_url` |  |
| <a id="git_url"></a> `git_url?` | `string` | - | `UnionMap.git_url` |  |
| <a id="gravatar_id"></a> `gravatar_id?` | `string` \| `null` | - | `UnionMap.gravatar_id` |  |
| <a id="has_discussions"></a> `has_discussions?` | `boolean` | - | `UnionMap.has_discussions` |  |
| <a id="has_downloads"></a> `has_downloads?` | `boolean` | - | `UnionMap.has_downloads` |  |
| <a id="has_issues"></a> `has_issues?` | `boolean` | - | `UnionMap.has_issues` |  |
| <a id="has_pages"></a> `has_pages?` | `boolean` | - | `UnionMap.has_pages` |  |
| <a id="has_projects"></a> `has_projects?` | `boolean` | - | `UnionMap.has_projects` |  |
| <a id="has_wiki"></a> `has_wiki?` | `boolean` | - | `UnionMap.has_wiki` |  |
| <a id="hireable"></a> `hireable?` | `boolean` \| `null` | - | `UnionMap.hireable` |  |
| <a id="homepage"></a> `homepage?` | `string` \| `null` | - | `UnionMap.homepage` |  |
| <a id="hooks_url"></a> `hooks_url?` | `string` | - | `UnionMap.hooks_url` |  |
| <a id="html_url"></a> `html_url?` | `string` | - | `UnionMap.html_url` |  |
| <a id="id"></a> `id?` | `number` | - | `UnionMap.id` |  |
| <a id="is_template"></a> `is_template?` | `boolean` | - | `UnionMap.is_template` |  |
| <a id="issue_comment_url"></a> `issue_comment_url?` | `string` | - | `UnionMap.issue_comment_url` |  |
| <a id="issue_dependencies_summary"></a> `issue_dependencies_summary?` | \{ `blocked_by`: `number`; `blocking`: `number`; `total_blocked_by`: `number`; `total_blocking`: `number`; \} | - | `UnionMap.issue_dependencies_summary` |  |
| `issue_dependencies_summary.blocked_by` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14024 |
| `issue_dependencies_summary.blocking` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14025 |
| `issue_dependencies_summary.total_blocked_by` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14026 |
| `issue_dependencies_summary.total_blocking` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14027 |
| <a id="issue_events_url"></a> `issue_events_url?` | `string` | - | `UnionMap.issue_events_url` |  |
| <a id="issue_field_values"></a> `issue_field_values?` | \{ `data_type`: `"number"` \| `"text"` \| `"single_select"` \| `"date"`; `issue_field_id`: `number`; `node_id`: `string`; `value`: `string` \| `number` \| `null`; `single_select_option?`: \| \{ `color`: `string`; `id`: `number`; `name`: `string`; \} \| `null`; \}[] | - | `UnionMap.issue_field_values` |  |
| <a id="issues_url"></a> `issues_url?` | `string` | - | `UnionMap.issues_url` |  |
| <a id="keys_url"></a> `keys_url?` | `string` | - | `UnionMap.keys_url` |  |
| <a id="labels"></a> `labels?` | \{ `color?`: `string`; `default?`: `boolean`; `description?`: `string` \| `null`; `id?`: `number`; `name?`: `string`; `node_id?`: `string`; `url?`: `string`; \}[] | - | `UnionMap.labels` |  |
| <a id="labels_url"></a> `labels_url?` | `string` | - | `UnionMap.labels_url` |  |
| <a id="language"></a> `language?` | `string` \| `null` | - | `UnionMap.language` |  |
| <a id="languages_url"></a> `languages_url?` | `string` | - | `UnionMap.languages_url` |  |
| <a id="last_modified_at"></a> `last_modified_at?` | `string` | - | `UnionMap.last_modified_at` |  |
| <a id="license"></a> `license?` | \| \{ `key`: `string`; `name`: `string`; `node_id`: `string`; `spdx_id`: `string` \| `null`; `url`: `string` \| `null`; `html_url?`: `string`; \} \| `null` | - | `UnionMap.license` |  |
| <a id="line_numbers"></a> `line_numbers?` | `string`[] | - | `UnionMap.line_numbers` |  |
| <a id="location"></a> `location?` | `string` \| `null` | - | `UnionMap.location` |  |
| <a id="locked"></a> `locked?` | `boolean` | - | `UnionMap.locked` |  |
| <a id="login"></a> `login?` | `string` | - | `UnionMap.login` |  |
| <a id="logo_url"></a> `logo_url?` | `string` \| `null` | - | `UnionMap.logo_url` |  |
| <a id="master_branch"></a> `master_branch?` | `string` | - | `UnionMap.master_branch` |  |
| <a id="merges_url"></a> `merges_url?` | `string` | - | `UnionMap.merges_url` |  |
| <a id="milestone"></a> `milestone?` | \| \{ `closed_at`: `string` \| `null`; `closed_issues`: `number`; `created_at`: `string`; `creator`: \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \} \| `null`; `description`: `string` \| `null`; `due_on`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `labels_url`: `string`; `node_id`: `string`; `number`: `number`; `open_issues`: `number`; `state`: `"open"` \| `"closed"`; `title`: `string`; `updated_at`: `string`; `url`: `string`; \} \| `null` | - | `UnionMap.milestone` |  |
| <a id="milestones_url"></a> `milestones_url?` | `string` | - | `UnionMap.milestones_url` |  |
| <a id="mirror_url"></a> `mirror_url?` | `string` \| `null` | - | `UnionMap.mirror_url` |  |
| <a id="name"></a> `name?` | `string` \| `null` | - | `UnionMap.name` |  |
| <a id="node_id"></a> `node_id?` | `string` | - | `UnionMap.node_id` |  |
| <a id="notifications_url"></a> `notifications_url?` | `string` | - | `UnionMap.notifications_url` |  |
| <a id="number"></a> `number?` | `number` | - | `UnionMap.number` |  |
| <a id="open_issues"></a> `open_issues?` | `number` | - | `UnionMap.open_issues` |  |
| <a id="open_issues_count"></a> `open_issues_count?` | `number` | - | `UnionMap.open_issues_count` |  |
| <a id="organizations_url"></a> `organizations_url?` | `string` | - | `UnionMap.organizations_url` |  |
| <a id="owner"></a> `owner?` | \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \} \| `null` | - | `UnionMap.owner` |  |
| <a id="parents"></a> `parents?` | \{ `html_url?`: `string`; `sha?`: `string`; `url?`: `string`; \}[] | - | `UnionMap.parents` |  |
| <a id="path"></a> `path?` | `string` | - | `UnionMap.path` |  |
| <a id="performed_via_github_app"></a> `performed_via_github_app?` | \| \{ `created_at`: `string`; `description`: `string` \| `null`; `events`: `string`[]; `external_url`: `string`; `html_url`: `string`; `id`: `number`; `name`: `string`; `node_id`: `string`; `owner`: \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \} \| \{ `avatar_url`: `string`; `created_at`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `name`: `string`; `node_id`: `string`; `slug`: `string`; `updated_at`: `string` \| `null`; `description?`: `string` \| `null`; `website_url?`: `string` \| `null`; \}; `permissions`: \{ \[`key`: `string`\]: `string` \| `undefined`; `checks?`: `string`; `contents?`: `string`; `deployments?`: `string`; `issues?`: `string`; `metadata?`: `string`; \}; `updated_at`: `string`; `client_id?`: `string`; `installations_count?`: `number`; `slug?`: `string`; \} \| `null` | - | `UnionMap.performed_via_github_app` |  |
| <a id="permissions"></a> `permissions?` | \{ `admin`: `boolean`; `pull`: `boolean`; `push`: `boolean`; `maintain?`: `boolean`; `triage?`: `boolean`; \} | - | `UnionMap.permissions` |  |
| `permissions.admin` | `boolean` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28587 |
| `permissions.pull` | `boolean` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28591 |
| `permissions.push` | `boolean` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28589 |
| `permissions.maintain?` | `boolean` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28588 |
| `permissions.triage?` | `boolean` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28590 |
| <a id="private"></a> `private?` | `boolean` | - | `UnionMap.private` |  |
| <a id="public_gists"></a> `public_gists?` | `number` | - | `UnionMap.public_gists` |  |
| <a id="public_repos"></a> `public_repos?` | `number` | - | `UnionMap.public_repos` |  |
| <a id="pull_request"></a> `pull_request?` | \{ `diff_url`: `string` \| `null`; `html_url`: `string` \| `null`; `patch_url`: `string` \| `null`; `url`: `string` \| `null`; `merged_at?`: `string` \| `null`; \} | - | `UnionMap.pull_request` |  |
| `pull_request.diff_url` | `string` \| `null` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28443 |
| `pull_request.html_url` | `string` \| `null` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28445 |
| `pull_request.patch_url` | `string` \| `null` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28447 |
| `pull_request.url` | `string` \| `null` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28449 |
| `pull_request.merged_at?` | `string` \| `null` | Format: date-time | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:28441 |
| <a id="pulls_url"></a> `pulls_url?` | `string` | - | `UnionMap.pulls_url` |  |
| <a id="pushed_at"></a> `pushed_at?` | `string` | - | `UnionMap.pushed_at` |  |
| <a id="reactions"></a> `reactions?` | \{ `"-1"`: `number`; `"+1"`: `number`; `confused`: `number`; `eyes`: `number`; `heart`: `number`; `hooray`: `number`; `laugh`: `number`; `rocket`: `number`; `total_count`: `number`; `url`: `string`; \} | - | `UnionMap.reactions` |  |
| `reactions.-1` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14008 |
| `reactions.+1` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14007 |
| `reactions.confused` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14010 |
| `reactions.eyes` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14013 |
| `reactions.heart` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14011 |
| `reactions.hooray` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14012 |
| `reactions.laugh` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14009 |
| `reactions.rocket` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14014 |
| `reactions.total_count` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14006 |
| `reactions.url` | `string` | Format: uri | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14005 |
| <a id="received_events_url"></a> `received_events_url?` | `string` | - | `UnionMap.received_events_url` |  |
| <a id="related"></a> `related?` | \| \{ `topic_relation?`: \{ `id?`: `number`; `name?`: `string`; `relation_type?`: `string`; `topic_id?`: `number`; \}; \}[] \| `null` | - | `UnionMap.related` |  |
| <a id="released"></a> `released?` | `string` \| `null` | - | `UnionMap.released` |  |
| <a id="releases_url"></a> `releases_url?` | `string` | - | `UnionMap.releases_url` |  |
| <a id="repos_url"></a> `repos_url?` | `string` | - | `UnionMap.repos_url` |  |
| <a id="repository"></a> `repository?` | \| \{ `archive_url`: `string`; `assignees_url`: `string`; `blobs_url`: `string`; `branches_url`: `string`; `collaborators_url`: `string`; `comments_url`: `string`; `commits_url`: `string`; `compare_url`: `string`; `contents_url`: `string`; `contributors_url`: `string`; `deployments_url`: `string`; `description`: `string` \| `null`; `downloads_url`: `string`; `events_url`: `string`; `fork`: `boolean`; `forks_url`: `string`; `full_name`: `string`; `git_commits_url`: `string`; `git_refs_url`: `string`; `git_tags_url`: `string`; `hooks_url`: `string`; `html_url`: `string`; `id`: `number`; `issue_comment_url`: `string`; `issue_events_url`: `string`; `issues_url`: `string`; `keys_url`: `string`; `labels_url`: `string`; `languages_url`: `string`; `merges_url`: `string`; `milestones_url`: `string`; `name`: `string`; `node_id`: `string`; `notifications_url`: `string`; `owner`: \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \}; `private`: `boolean`; `pulls_url`: `string`; `releases_url`: `string`; `stargazers_url`: `string`; `statuses_url`: `string`; `subscribers_url`: `string`; `subscription_url`: `string`; `tags_url`: `string`; `teams_url`: `string`; `trees_url`: `string`; `url`: `string`; `allow_forking?`: `boolean`; `archived?`: `boolean`; `clone_url?`: `string`; `code_of_conduct?`: \{ `html_url`: `string` \| `null`; `key`: `string`; `name`: `string`; `url`: `string`; `body?`: `string`; \}; `created_at?`: `string` \| `null`; `custom_properties?`: \{ \[`key`: `string`\]: `unknown`; \}; `default_branch?`: `string`; `delete_branch_on_merge?`: `boolean`; `disabled?`: `boolean`; `forks?`: `number`; `forks_count?`: `number`; `git_url?`: `string`; `has_discussions?`: `boolean`; `has_downloads?`: `boolean`; `has_issues?`: `boolean`; `has_pages?`: `boolean`; `has_projects?`: `boolean`; `has_wiki?`: `boolean`; `homepage?`: `string` \| `null`; `is_template?`: `boolean`; `language?`: `string` \| `null`; `license?`: \| \{ `key?`: `string`; `name?`: `string`; `node_id?`: `string`; `spdx_id?`: `string`; `url?`: `string`; \} \| `null`; `mirror_url?`: `string` \| `null`; `network_count?`: `number`; `open_issues?`: `number`; `open_issues_count?`: `number`; `permissions?`: \{ `admin?`: `boolean`; `maintain?`: `boolean`; `pull?`: `boolean`; `push?`: `boolean`; `triage?`: `boolean`; \}; `pushed_at?`: `string` \| `null`; `role_name?`: `string`; `security_and_analysis?`: \| \{ `advanced_security?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; `code_security?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; `dependabot_security_updates?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; `secret_scanning?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; `secret_scanning_ai_detection?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; `secret_scanning_non_provider_patterns?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; `secret_scanning_push_protection?`: \{ `status?`: `"disabled"` \| `"enabled"`; \}; \} \| `null`; `size?`: `number`; `ssh_url?`: `string`; `stargazers_count?`: `number`; `subscribers_count?`: `number`; `svn_url?`: `string`; `temp_clone_token?`: `string`; `topics?`: `string`[]; `updated_at?`: `string` \| `null`; `visibility?`: `string`; `watchers?`: `number`; `watchers_count?`: `number`; `web_commit_signoff_required?`: `boolean`; \} \| \{ `archive_url`: `string`; `archived`: `boolean`; `assignees_url`: `string`; `blobs_url`: `string`; `branches_url`: `string`; `clone_url`: `string`; `collaborators_url`: `string`; `comments_url`: `string`; `commits_url`: `string`; `compare_url`: `string`; `contents_url`: `string`; `contributors_url`: `string`; `created_at`: `string` \| `null`; `default_branch`: `string`; `deployments_url`: `string`; `description`: `string` \| `null`; `disabled`: `boolean`; `downloads_url`: `string`; `events_url`: `string`; `fork`: `boolean`; `forks`: `number`; `forks_count`: `number`; `forks_url`: `string`; `full_name`: `string`; `git_commits_url`: `string`; `git_refs_url`: `string`; `git_tags_url`: `string`; `git_url`: `string`; `has_downloads`: `boolean`; `has_issues`: `boolean`; `has_pages`: `boolean`; `has_projects`: `boolean`; `has_wiki`: `boolean`; `homepage`: `string` \| `null`; `hooks_url`: `string`; `html_url`: `string`; `id`: `number`; `issue_comment_url`: `string`; `issue_events_url`: `string`; `issues_url`: `string`; `keys_url`: `string`; `labels_url`: `string`; `language`: `string` \| `null`; `languages_url`: `string`; `license`: \| \{ `key`: `string`; `name`: `string`; `node_id`: `string`; `spdx_id`: `string` \| `null`; `url`: `string` \| `null`; `html_url?`: `string`; \} \| `null`; `merges_url`: `string`; `milestones_url`: `string`; `mirror_url`: `string` \| `null`; `name`: `string`; `node_id`: `string`; `notifications_url`: `string`; `open_issues`: `number`; `open_issues_count`: `number`; `owner`: \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \}; `private`: `boolean`; `pulls_url`: `string`; `pushed_at`: `string` \| `null`; `releases_url`: `string`; `size`: `number`; `ssh_url`: `string`; `stargazers_count`: `number`; `stargazers_url`: `string`; `statuses_url`: `string`; `subscribers_url`: `string`; `subscription_url`: `string`; `svn_url`: `string`; `tags_url`: `string`; `teams_url`: `string`; `trees_url`: `string`; `updated_at`: `string` \| `null`; `url`: `string`; `watchers`: `number`; `watchers_count`: `number`; `allow_auto_merge?`: `boolean`; `allow_forking?`: `boolean`; `allow_merge_commit?`: `boolean`; `allow_rebase_merge?`: `boolean`; `allow_squash_merge?`: `boolean`; `allow_update_branch?`: `boolean`; `anonymous_access_enabled?`: `boolean`; `code_search_index_status?`: \{ `lexical_commit_sha?`: `string`; `lexical_search_ok?`: `boolean`; \}; `delete_branch_on_merge?`: `boolean`; `has_discussions?`: `boolean`; `is_template?`: `boolean`; `master_branch?`: `string`; `merge_commit_message?`: `"PR_TITLE"` \| `"PR_BODY"` \| `"BLANK"`; `merge_commit_title?`: `"PR_TITLE"` \| `"MERGE_MESSAGE"`; `permissions?`: \{ `admin`: `boolean`; `pull`: `boolean`; `push`: `boolean`; `maintain?`: `boolean`; `triage?`: `boolean`; \}; `squash_merge_commit_message?`: `"PR_BODY"` \| `"COMMIT_MESSAGES"` \| `"BLANK"`; `squash_merge_commit_title?`: `"PR_TITLE"` \| `"COMMIT_OR_PR_TITLE"`; `starred_at?`: `string`; `temp_clone_token?`: `string`; `topics?`: `string`[]; `use_squash_pr_title_as_default?`: `boolean`; `visibility?`: `string`; `web_commit_signoff_required?`: `boolean`; \} | - | `UnionMap.repository` |  |
| <a id="repository_count"></a> `repository_count?` | `number` \| `null` | - | `UnionMap.repository_count` |  |
| <a id="repository_url"></a> `repository_url?` | `string` | - | `UnionMap.repository_url` |  |
| <a id="score"></a> `score?` | `number` | - | `UnionMap.score` |  |
| <a id="sha"></a> `sha?` | `string` | - | `UnionMap.sha` |  |
| <a id="short_description"></a> `short_description?` | `string` \| `null` | - | `UnionMap.short_description` |  |
| <a id="site_admin"></a> `site_admin?` | `boolean` | - | `UnionMap.site_admin` |  |
| <a id="size"></a> `size?` | `number` | - | `UnionMap.size` |  |
| <a id="ssh_url"></a> `ssh_url?` | `string` | - | `UnionMap.ssh_url` |  |
| <a id="stargazers_count"></a> `stargazers_count?` | `number` | - | `UnionMap.stargazers_count` |  |
| <a id="stargazers_url"></a> `stargazers_url?` | `string` | - | `UnionMap.stargazers_url` |  |
| <a id="starred_url"></a> `starred_url?` | `string` | - | `UnionMap.starred_url` |  |
| <a id="state"></a> `state?` | `string` | - | `UnionMap.state` |  |
| <a id="state_reason"></a> `state_reason?` | `string` \| `null` | - | `UnionMap.state_reason` |  |
| <a id="statuses_url"></a> `statuses_url?` | `string` | - | `UnionMap.statuses_url` |  |
| <a id="sub_issues_summary"></a> `sub_issues_summary?` | \{ `completed`: `number`; `percent_completed`: `number`; `total`: `number`; \} | - | `UnionMap.sub_issues_summary` |  |
| `sub_issues_summary.completed` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14019 |
| `sub_issues_summary.percent_completed` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14020 |
| `sub_issues_summary.total` | `number` | - | - | ../../node\_modules/@octokit/plugin-rest-endpoint-methods/node\_modules/@octokit/openapi-types/types.d.ts:14018 |
| <a id="subscribers_url"></a> `subscribers_url?` | `string` | - | `UnionMap.subscribers_url` |  |
| <a id="subscription_url"></a> `subscription_url?` | `string` | - | `UnionMap.subscription_url` |  |
| <a id="subscriptions_url"></a> `subscriptions_url?` | `string` | - | `UnionMap.subscriptions_url` |  |
| <a id="suspended_at"></a> `suspended_at?` | `string` \| `null` | - | `UnionMap.suspended_at` |  |
| <a id="svn_url"></a> `svn_url?` | `string` | - | `UnionMap.svn_url` |  |
| <a id="tags_url"></a> `tags_url?` | `string` | - | `UnionMap.tags_url` |  |
| <a id="teams_url"></a> `teams_url?` | `string` | - | `UnionMap.teams_url` |  |
| <a id="temp_clone_token"></a> `temp_clone_token?` | `string` | - | `UnionMap.temp_clone_token` |  |
| <a id="text_matches"></a> `text_matches?` | \{ `fragment?`: `string`; `matches?`: \{ `indices?`: `number`[]; `text?`: `string`; \}[]; `object_type?`: `string` \| `null`; `object_url?`: `string`; `property?`: `string`; \}[] | - | `UnionMap.text_matches` |  |
| <a id="timeline_url"></a> `timeline_url?` | `string` | - | `UnionMap.timeline_url` |  |
| <a id="title"></a> `title?` | `string` | - | `UnionMap.title` |  |
| <a id="topics"></a> `topics?` | `string`[] | - | `UnionMap.topics` |  |
| <a id="trees_url"></a> `trees_url?` | `string` | - | `UnionMap.trees_url` |  |
| <a id="type"></a> `type?` | \| `string` \| \{ `description`: `string` \| `null`; `id`: `number`; `name`: `string`; `node_id`: `string`; `color?`: \| `"gray"` \| `"blue"` \| `"green"` \| `"yellow"` \| `"orange"` \| `"red"` \| `"pink"` \| `"purple"` \| `null`; `created_at?`: `string`; `is_enabled?`: `boolean`; `updated_at?`: `string`; \} \| `null` | - | `UnionMap.type` |  |
| <a id="updated_at"></a> `updated_at?` | `string` | - | `UnionMap.updated_at` |  |
| <a id="url"></a> `url?` | `string` | - | `UnionMap.url` |  |
| <a id="user"></a> `user?` | \| \{ `avatar_url`: `string`; `events_url`: `string`; `followers_url`: `string`; `following_url`: `string`; `gists_url`: `string`; `gravatar_id`: `string` \| `null`; `html_url`: `string`; `id`: `number`; `login`: `string`; `node_id`: `string`; `organizations_url`: `string`; `received_events_url`: `string`; `repos_url`: `string`; `site_admin`: `boolean`; `starred_url`: `string`; `subscriptions_url`: `string`; `type`: `string`; `url`: `string`; `email?`: `string` \| `null`; `name?`: `string` \| `null`; `starred_at?`: `string`; `user_view_type?`: `string`; \} \| `null` | - | `UnionMap.user` |  |
| <a id="user_view_type"></a> `user_view_type?` | `string` | - | `UnionMap.user_view_type` |  |
| <a id="visibility"></a> `visibility?` | `string` | - | `UnionMap.visibility` |  |
| <a id="watchers"></a> `watchers?` | `number` | - | `UnionMap.watchers` |  |
| <a id="watchers_count"></a> `watchers_count?` | `number` | - | `UnionMap.watchers_count` |  |
| <a id="web_commit_signoff_required"></a> `web_commit_signoff_required?` | `boolean` | - | `UnionMap.web_commit_signoff_required` |  |

***

### SearchParamsMap

Defined in: [api.ts:192](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L192)

Query parameters accepted across GitHub search endpoints.

#### Extends

- [`CombinedSearchParams`](#combinedsearchparams)

#### Properties

| Property | Type | Description | Overrides | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="q"></a> `q` | `string` | The search query string. | `CombinedSearchParams.q` | - | [api.ts:194](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L194) |
| <a id="advanced_search"></a> `advanced_search?` | `string` | - | - | `CombinedSearchParams.advanced_search` |  |
| <a id="order"></a> `order?` | `"desc"` \| `"asc"` | - | - | `CombinedSearchParams.order` |  |
| <a id="page"></a> `page?` | `number` | - | - | `CombinedSearchParams.page` |  |
| <a id="per_page"></a> `per_page?` | `number` | - | - | `CombinedSearchParams.per_page` |  |
| <a id="repository_id"></a> `repository_id?` | `number` | - | - | `CombinedSearchParams.repository_id` |  |
| <a id="sort"></a> `sort?` | \| `"comments"` \| `"reactions"` \| `"forks"` \| `"followers"` \| `"indexed"` \| `"author-date"` \| `"committer-date"` \| `"reactions-+1"` \| `"reactions--1"` \| `"reactions-smile"` \| `"reactions-thinking_face"` \| `"reactions-heart"` \| `"reactions-tada"` \| `"interactions"` \| `"created"` \| `"updated"` \| `"stars"` \| `"help-wanted-issues"` \| `"repositories"` \| `"joined"` | - | - | `CombinedSearchParams.sort` |  |

## Type Aliases

### CombinedSearchParams

```ts
type CombinedSearchParams = UnionMap<RawSearchParams<SearchEndpoint>>;
```

Defined in: [api.ts:176](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L176)

Combines the raw search parameters for all search endpoints into a single type.

#### Remarks

**See also:**

- [RawSearchParams](#rawsearchparams)
- [SearchEndpoint](#searchendpoint)
- [UnionMap](types.md#unionmap)

***

### CombinedSearchParamsClean

```ts
type CombinedSearchParamsClean = UnionMap<RawSearchParamsClean<SearchEndpoint>>;
```

Defined in: [api.ts:188](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L188)

Similar to `CombinedSearchParams`, but uses `RawSearchParamsClean` to exclude deprecated properties.

#### Remarks

**See also:**

- [RawSearchParamsClean](#rawsearchparamsclean)
- [SearchEndpoint](#searchendpoint)
- [UnionMap](types.md#unionmap)
- [CombinedSearchParams](#combinedsearchparams)

***

### OctokitClient

```ts
type OctokitClient = ReturnType<typeof github.getOctokit>;
```

Defined in: [api.ts:21](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L21)

Represents the Octokit client returned by the `getOctokit` function from the `@actions/github` library.

***

### RawSearchItem

```ts
type RawSearchItem<E> = KnownKeys<RestEndpointMethodTypes["search"][E]["response"]["data"]["items"][number]>;
```

Defined in: [api.ts:221](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L221)

Represents the raw search item attributes for a specific search endpoint.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* [`SearchEndpoint`](#searchendpoint) |

#### Remarks

**See also:**

- [SearchEndpoint](#searchendpoint)
- [KnownKeys](types.md#knownkeys)

***

### RawSearchParams

```ts
type RawSearchParams<E> = E extends unknown ? Omit<KnownKeys<RestEndpointMethodTypes["search"][E]["parameters"]>, keyof KnownKeys<RequestParameters>> : never;
```

Defined in: [api.ts:150](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L150)

Represents the raw search parameters for a specific search endpoint, excluding common request parameters.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e-1"></a> `E` *extends* [`SearchEndpoint`](#searchendpoint) |

#### Remarks

**See also:**

- [SearchEndpoint](#searchendpoint)
- [KnownKeys](types.md#knownkeys)

***

### RawSearchParamsClean

```ts
type RawSearchParamsClean<E> = Omit<KnownKeys<RestEndpointMethodTypes["search"][E]["parameters"]>, keyof KnownKeys<RequestParameters>>;
```

Defined in: [api.ts:162](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L162)

Similar to `RawSearchParams`, but explicitly omits deprecated properties from the search parameters.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e-2"></a> `E` *extends* [`SearchEndpoint`](#searchendpoint) |

#### Remarks

**See also:**

- [SearchEndpoint](#searchendpoint)
- [KnownKeys](types.md#knownkeys)

***

### SearchEndpoint

```ts
type SearchEndpoint = keyof RestEndpointMethodTypes["search"];
```

Defined in: [api.ts:140](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L140)

Represents the available search endpoints in the GitHub REST API.

> [!NOTE]
>
> Leverages `@octokit/plugin-rest-endpoint-methods`:
>
> ```ts
> import type { RestEndpointMethodTypes } from '@octokit/plugin-rest-endpoint-methods'
> ```

***

### SearchItem

```ts
type SearchItem<E> = Pick<SearchItemMap, Extract<keyof SearchItemMap, keyof RawSearchItem<E>>> & RawSearchItem<E>;
```

Defined in: [api.ts:249](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L249)

Represents a search result item for a specific search endpoint.
See [SearchItemMap](#searchitemmap) for the derived result item attributes.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e-3"></a> `E` *extends* [`SearchEndpoint`](#searchendpoint) |

#### Remarks

**See also:** [RawSearchItem](#rawsearchitem)

**See also:**

- [SearchEndpoint](#searchendpoint)
- [RawSearchItem](#rawsearchitem)
- [SearchItemMap](#searchitemmap)

***

### SearchItemSimple

```ts
type SearchItemSimple = {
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

Defined in: [api.ts:110](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L110)

Represents a single (simple) search result item from the GitHub API.

> [!NOTE]
>
> Not all fields from the GitHub API search result item are included; only the essential ones are represented,
> e.g. node ID, number, labels, title, URLs, and creation date.

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="created_at-1"></a> `created_at` | `Date` | The date and time when the issue or pull request was created. | [api.ts:127](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L127) |
| <a id="html_url-1"></a> `html_url` | `string` | The URL of the issue or pull request on GitHub. | [api.ts:123](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L123) |
| <a id="labels-1"></a> `labels` | \{ `name`: `string`; \}[] | The labels associated with the issue or pull request. | [api.ts:116](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L116) |
| <a id="node_id-1"></a> `node_id` | `string` | The unique node ID of the search result item. | [api.ts:112](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L112) |
| <a id="number-1"></a> `number` | `number` | The issue or pull request number. | [api.ts:114](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L114) |
| <a id="repository_url-1"></a> `repository_url` | `string` | The URL of the repository containing the issue or pull request. | [api.ts:125](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L125) |
| <a id="title-1"></a> `title` | `string` | The title of the issue or pull request. | [api.ts:121](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L121) |

***

### SearchParams

```ts
type SearchParams<E> = Pick<SearchParamsMap, Extract<keyof SearchParamsMap, keyof RawSearchParams<E>>> & RawSearchParams<E>;
```

Defined in: [api.ts:207](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L207)

Represents the search parameters for a specific search endpoint.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e-4"></a> `E` *extends* [`SearchEndpoint`](#searchendpoint) |

#### Remarks

See [SearchParamsMap](#searchparamsmap) for the available query parameters.

**See also:**

- [SearchEndpoint](#searchendpoint)
- [RawSearchParams](#rawsearchparams)

## Functions

### getAuth()

```ts
function getAuth(token?): Promise<
  | Octokit & Api & {
  paginate: PaginateInterface;
}
| undefined>;
```

Defined in: [api.ts:59](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L59)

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

Defined in: [api.ts:84](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L84)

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

#### Example

```ts
const issue = getIssueFromContext() // Retrieves the issue object from the context
```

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

Defined in: [api.ts:96](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L96)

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

#### Example

```ts
const pr = getPrFromContext() // Retrieves the pull request object from the context
```

***

### isOctokitAuthenticated()

```ts
function isOctokitAuthenticated(octokit, failOnError?): Promise<boolean>;
```

Defined in: [api.ts:34](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L34)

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
function octokitRestSearch<E>(
   endpoint, 
   params, 
   octokit
): Promise<SearchItem<E>[]>;
```

Defined in: [api.ts:281](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L281)

Executes a search query against the specified GitHub REST API search endpoint.

The `params` parameter contains the search query options:

```ts
params: {
  q: string,
  sort?: "indexed" | undefined, // deprecated, use the default sorting order instead
  order?: "asc" | "desc" | undefined, // deprecated, use the default sorting order instead
  per_page?: number | undefined,
  page?: number | undefined
}
```

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e-5"></a> `E` *extends* \| `"code"` \| `"commits"` \| `"issuesAndPullRequests"` \| `"labels"` \| `"repos"` \| `"topics"` \| `"users"` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `endpoint` | `E` | The name of the search endpoint to use (e.g. 'issuesAndPullRequests'). |
| `params` | [`SearchParams`](#searchparams)\<`E`\> | The search query parameters used to find issues and pull requests. (e.g. `{ q: 'repo:owner/repo is:issue' }`) |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance used to interact with the GitHub REST API. |

#### Returns

`Promise`\<[`SearchItem`](#searchitem)\<`E`\>[]\>

A promise that resolves to an array of search result items matching the query.

#### Remarks

**See also:**

- [SearchEndpoint](#searchendpoint) for the available search endpoints.
- [SearchParamsMap](#searchparamsmap) for the available query parameters.
- https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10
