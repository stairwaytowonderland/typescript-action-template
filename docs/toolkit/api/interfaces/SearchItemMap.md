[**typescript-action-template**](../../../README.md)

***

[typescript-action-template](../../../README.md) / [#toolkit/api](../README.md) / SearchItemMap

# Interface: SearchItemMap

Defined in: [src/toolkit/api.ts:227](https://github.com/stairwaytowonderland/typescript-action-template/blob/main/src/toolkit/api.ts#L227)

Response item attributes returned across GitHub search endpoints.

## Remarks

**See also:**

- [SearchEndpoint](../type-aliases/SearchEndpoint.md)
- [RawSearchItem](../type-aliases/RawSearchItem.md)
- [UnionMap](../../types/type-aliases/UnionMap.md)

## Extends

- [`UnionMap`](../../types/type-aliases/UnionMap.md)\<[`RawSearchItem`](../type-aliases/RawSearchItem.md)\<[`SearchEndpoint`](../type-aliases/SearchEndpoint.md)\>\>

## Properties

### number?

```ts
number?: number;
```

#### Inherited from

`UnionMap.number`

***

### owner?

```ts
owner?: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
```

##### name?

```ts
name?: string | null;
```

##### email?

```ts
email?: string | null;
```

##### login

```ts
login: string;
```

###### Example

```ts
octocat
```

##### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

##### avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

##### gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

##### followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

##### following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

##### gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

##### starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

##### subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

##### organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

##### repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

##### events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

##### received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

##### type

```ts
type: string;
```

###### Example

```ts
User
```

##### site\_admin

```ts
site_admin: boolean;
```

##### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

##### user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

***

`null`

#### Inherited from

`UnionMap.owner`

***

### labels?

```ts
labels?: {
  id?: number;
  node_id?: string;
  url?: string;
  name?: string;
  color?: string;
  default?: boolean;
  description?: string | null;
}[];
```

#### id?

```ts
id?: number;
```

Format: int64

#### node\_id?

```ts
node_id?: string;
```

#### url?

```ts
url?: string;
```

#### name?

```ts
name?: string;
```

#### color?

```ts
color?: string;
```

#### default?

```ts
default?: boolean;
```

#### description?

```ts
description?: string | null;
```

#### Inherited from

`UnionMap.labels`

***

### topics?

```ts
topics?: string[];
```

#### Inherited from

`UnionMap.topics`

***

### url?

```ts
url?: string;
```

#### Inherited from

`UnionMap.url`

***

### name?

```ts
name?: string | null;
```

#### Inherited from

`UnionMap.name`

***

### path?

```ts
path?: string;
```

#### Inherited from

`UnionMap.path`

***

### sha?

```ts
sha?: string;
```

#### Inherited from

`UnionMap.sha`

***

### git\_url?

```ts
git_url?: string;
```

#### Inherited from

`UnionMap.git_url`

***

### html\_url?

```ts
html_url?: string;
```

#### Inherited from

`UnionMap.html_url`

***

### repository?

```ts
repository?: 
  | {
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  owner: {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
  };
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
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
  downloads_url: string;
  events_url: string;
  forks_url: string;
  git_commits_url: string;
  git_refs_url: string;
  git_tags_url: string;
  git_url?: string;
  issue_comment_url: string;
  issue_events_url: string;
  issues_url: string;
  keys_url: string;
  labels_url: string;
  languages_url: string;
  merges_url: string;
  milestones_url: string;
  notifications_url: string;
  pulls_url: string;
  releases_url: string;
  ssh_url?: string;
  stargazers_url: string;
  statuses_url: string;
  subscribers_url: string;
  subscription_url: string;
  tags_url: string;
  teams_url: string;
  trees_url: string;
  clone_url?: string;
  mirror_url?: string | null;
  hooks_url: string;
  svn_url?: string;
  homepage?: string | null;
  language?: string | null;
  forks_count?: number;
  stargazers_count?: number;
  watchers_count?: number;
  size?: number;
  default_branch?: string;
  open_issues_count?: number;
  is_template?: boolean;
  topics?: string[];
  has_issues?: boolean;
  has_projects?: boolean;
  has_wiki?: boolean;
  has_pages?: boolean;
  has_downloads?: boolean;
  has_discussions?: boolean;
  archived?: boolean;
  disabled?: boolean;
  visibility?: string;
  pushed_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  permissions?: {
     admin?: boolean;
     maintain?: boolean;
     push?: boolean;
     triage?: boolean;
     pull?: boolean;
  };
  role_name?: string;
  temp_clone_token?: string;
  delete_branch_on_merge?: boolean;
  subscribers_count?: number;
  network_count?: number;
  code_of_conduct?: {
     key: string;
     name: string;
     url: string;
     body?: string;
     html_url: string | null;
  };
  license?:   | {
     key?: string;
     name?: string;
     spdx_id?: string;
     url?: string;
     node_id?: string;
   }
     | null;
  forks?: number;
  open_issues?: number;
  watchers?: number;
  allow_forking?: boolean;
  web_commit_signoff_required?: boolean;
  security_and_analysis?:   | {
     advanced_security?: {
        status?: "disabled" | "enabled";
     };
     code_security?: {
        status?: "disabled" | "enabled";
     };
     dependabot_security_updates?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning_push_protection?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning_non_provider_patterns?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning_ai_detection?: {
        status?: "disabled" | "enabled";
     };
   }
     | null;
  custom_properties?: {
   [key: string]: unknown;
  };
}
  | {
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  license:   | {
     key: string;
     name: string;
     url: string | null;
     spdx_id: string | null;
     node_id: string;
     html_url?: string;
   }
     | null;
  forks: number;
  permissions?: {
     admin: boolean;
     pull: boolean;
     triage?: boolean;
     push: boolean;
     maintain?: boolean;
  };
  owner: {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
  };
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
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
  downloads_url: string;
  events_url: string;
  forks_url: string;
  git_commits_url: string;
  git_refs_url: string;
  git_tags_url: string;
  git_url: string;
  issue_comment_url: string;
  issue_events_url: string;
  issues_url: string;
  keys_url: string;
  labels_url: string;
  languages_url: string;
  merges_url: string;
  milestones_url: string;
  notifications_url: string;
  pulls_url: string;
  releases_url: string;
  ssh_url: string;
  stargazers_url: string;
  statuses_url: string;
  subscribers_url: string;
  subscription_url: string;
  tags_url: string;
  teams_url: string;
  trees_url: string;
  clone_url: string;
  mirror_url: string | null;
  hooks_url: string;
  svn_url: string;
  homepage: string | null;
  language: string | null;
  forks_count: number;
  stargazers_count: number;
  watchers_count: number;
  size: number;
  default_branch: string;
  open_issues_count: number;
  is_template?: boolean;
  topics?: string[];
  has_issues: boolean;
  has_projects: boolean;
  has_wiki: boolean;
  has_pages: boolean;
  has_downloads: boolean;
  has_discussions?: boolean;
  archived: boolean;
  disabled: boolean;
  visibility?: string;
  pushed_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  allow_rebase_merge?: boolean;
  temp_clone_token?: string;
  allow_squash_merge?: boolean;
  allow_auto_merge?: boolean;
  delete_branch_on_merge?: boolean;
  allow_update_branch?: boolean;
  use_squash_pr_title_as_default?: boolean;
  squash_merge_commit_title?: "PR_TITLE" | "COMMIT_OR_PR_TITLE";
  squash_merge_commit_message?: "PR_BODY" | "COMMIT_MESSAGES" | "BLANK";
  merge_commit_title?: "PR_TITLE" | "MERGE_MESSAGE";
  merge_commit_message?: "PR_TITLE" | "PR_BODY" | "BLANK";
  allow_merge_commit?: boolean;
  allow_forking?: boolean;
  web_commit_signoff_required?: boolean;
  open_issues: number;
  watchers: number;
  master_branch?: string;
  starred_at?: string;
  anonymous_access_enabled?: boolean;
  code_search_index_status?: {
     lexical_search_ok?: boolean;
     lexical_commit_sha?: string;
  };
};
```

#### Union Members

##### Type Literal

```ts
{
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  owner: {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
  };
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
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
  downloads_url: string;
  events_url: string;
  forks_url: string;
  git_commits_url: string;
  git_refs_url: string;
  git_tags_url: string;
  git_url?: string;
  issue_comment_url: string;
  issue_events_url: string;
  issues_url: string;
  keys_url: string;
  labels_url: string;
  languages_url: string;
  merges_url: string;
  milestones_url: string;
  notifications_url: string;
  pulls_url: string;
  releases_url: string;
  ssh_url?: string;
  stargazers_url: string;
  statuses_url: string;
  subscribers_url: string;
  subscription_url: string;
  tags_url: string;
  teams_url: string;
  trees_url: string;
  clone_url?: string;
  mirror_url?: string | null;
  hooks_url: string;
  svn_url?: string;
  homepage?: string | null;
  language?: string | null;
  forks_count?: number;
  stargazers_count?: number;
  watchers_count?: number;
  size?: number;
  default_branch?: string;
  open_issues_count?: number;
  is_template?: boolean;
  topics?: string[];
  has_issues?: boolean;
  has_projects?: boolean;
  has_wiki?: boolean;
  has_pages?: boolean;
  has_downloads?: boolean;
  has_discussions?: boolean;
  archived?: boolean;
  disabled?: boolean;
  visibility?: string;
  pushed_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  permissions?: {
     admin?: boolean;
     maintain?: boolean;
     push?: boolean;
     triage?: boolean;
     pull?: boolean;
  };
  role_name?: string;
  temp_clone_token?: string;
  delete_branch_on_merge?: boolean;
  subscribers_count?: number;
  network_count?: number;
  code_of_conduct?: {
     key: string;
     name: string;
     url: string;
     body?: string;
     html_url: string | null;
  };
  license?:   | {
     key?: string;
     name?: string;
     spdx_id?: string;
     url?: string;
     node_id?: string;
   }
     | null;
  forks?: number;
  open_issues?: number;
  watchers?: number;
  allow_forking?: boolean;
  web_commit_signoff_required?: boolean;
  security_and_analysis?:   | {
     advanced_security?: {
        status?: "disabled" | "enabled";
     };
     code_security?: {
        status?: "disabled" | "enabled";
     };
     dependabot_security_updates?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning_push_protection?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning_non_provider_patterns?: {
        status?: "disabled" | "enabled";
     };
     secret_scanning_ai_detection?: {
        status?: "disabled" | "enabled";
     };
   }
     | null;
  custom_properties?: {
   [key: string]: unknown;
  };
}
```

##### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1296269
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDEwOlJlcG9zaXRvcnkxMjk2MjY5
```

##### name

```ts
name: string;
```

###### Example

```ts
Hello-World
```

##### full\_name

```ts
full_name: string;
```

###### Example

```ts
octocat/Hello-World
```

##### owner

```ts
owner: {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
};
```

###### owner.name?

```ts
name?: string | null;
```

###### owner.email?

```ts
email?: string | null;
```

###### owner.login

```ts
login: string;
```

###### Example

```ts
octocat
```

###### owner.id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

###### owner.node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

###### owner.avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

###### owner.gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

###### owner.url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

###### owner.html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

###### owner.followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

###### owner.following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

###### owner.gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

###### owner.starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

###### owner.subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

###### owner.organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

###### owner.repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

###### owner.events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

###### owner.received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

###### owner.type

```ts
type: string;
```

###### Example

```ts
User
```

###### owner.site\_admin

```ts
site_admin: boolean;
```

###### owner.starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

###### owner.user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

##### private

```ts
private: boolean;
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat/Hello-World
```

##### description

```ts
description: string | null;
```

###### Example

```ts
This your first repo!
```

##### fork

```ts
fork: boolean;
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/repos/octocat/Hello-World
```

##### archive\_url

```ts
archive_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/{archive_format}{/ref}
```

##### assignees\_url

```ts
assignees_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/assignees{/user}
```

##### blobs\_url

```ts
blobs_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/blobs{/sha}
```

##### branches\_url

```ts
branches_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/branches{/branch}
```

##### collaborators\_url

```ts
collaborators_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/collaborators{/collaborator}
```

##### comments\_url

```ts
comments_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/comments{/number}
```

##### commits\_url

```ts
commits_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/commits{/sha}
```

##### compare\_url

```ts
compare_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/compare/{base}...{head}
```

##### contents\_url

```ts
contents_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/contents/{+path}
```

##### contributors\_url

```ts
contributors_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/contributors
```

##### deployments\_url

```ts
deployments_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/deployments
```

##### downloads\_url

```ts
downloads_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/downloads
```

##### events\_url

```ts
events_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/events
```

##### forks\_url

```ts
forks_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/forks
```

##### git\_commits\_url

```ts
git_commits_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/commits{/sha}
```

##### git\_refs\_url

```ts
git_refs_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/refs{/sha}
```

##### git\_tags\_url

```ts
git_tags_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/tags{/sha}
```

##### git\_url?

```ts
git_url?: string;
```

##### issue\_comment\_url

```ts
issue_comment_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/issues/comments{/number}
```

##### issue\_events\_url

```ts
issue_events_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/issues/events{/number}
```

##### issues\_url

```ts
issues_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/issues{/number}
```

##### keys\_url

```ts
keys_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/keys{/key_id}
```

##### labels\_url

```ts
labels_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/labels{/name}
```

##### languages\_url

```ts
languages_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/languages
```

##### merges\_url

```ts
merges_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/merges
```

##### milestones\_url

```ts
milestones_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/milestones{/number}
```

##### notifications\_url

```ts
notifications_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/notifications{?since,all,participating}
```

##### pulls\_url

```ts
pulls_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/pulls{/number}
```

##### releases\_url

```ts
releases_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/releases{/id}
```

##### ssh\_url?

```ts
ssh_url?: string;
```

##### stargazers\_url

```ts
stargazers_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/stargazers
```

##### statuses\_url

```ts
statuses_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/statuses/{sha}
```

##### subscribers\_url

```ts
subscribers_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/subscribers
```

##### subscription\_url

```ts
subscription_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/subscription
```

##### tags\_url

```ts
tags_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/tags
```

##### teams\_url

```ts
teams_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/teams
```

##### trees\_url

```ts
trees_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/trees{/sha}
```

##### clone\_url?

```ts
clone_url?: string;
```

##### mirror\_url?

```ts
mirror_url?: string | null;
```

##### hooks\_url

```ts
hooks_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/hooks
```

##### svn\_url?

```ts
svn_url?: string;
```

##### homepage?

```ts
homepage?: string | null;
```

##### language?

```ts
language?: string | null;
```

##### forks\_count?

```ts
forks_count?: number;
```

##### stargazers\_count?

```ts
stargazers_count?: number;
```

##### watchers\_count?

```ts
watchers_count?: number;
```

##### size?

```ts
size?: number;
```

###### Description

The size of the repository, in kilobytes. Size is calculated hourly. When a repository is initially created, the size is 0.

##### default\_branch?

```ts
default_branch?: string;
```

##### open\_issues\_count?

```ts
open_issues_count?: number;
```

##### is\_template?

```ts
is_template?: boolean;
```

##### topics?

```ts
topics?: string[];
```

##### has\_issues?

```ts
has_issues?: boolean;
```

##### has\_projects?

```ts
has_projects?: boolean;
```

##### has\_wiki?

```ts
has_wiki?: boolean;
```

##### has\_pages?

```ts
has_pages?: boolean;
```

##### has\_downloads?

```ts
has_downloads?: boolean;
```

##### has\_discussions?

```ts
has_discussions?: boolean;
```

##### archived?

```ts
archived?: boolean;
```

##### disabled?

```ts
disabled?: boolean;
```

##### visibility?

```ts
visibility?: string;
```

##### pushed\_at?

```ts
pushed_at?: string | null;
```

Format: date-time

###### Example

```ts
2011-01-26T19:06:43Z
```

##### created\_at?

```ts
created_at?: string | null;
```

Format: date-time

###### Example

```ts
2011-01-26T19:01:12Z
```

##### updated\_at?

```ts
updated_at?: string | null;
```

Format: date-time

###### Example

```ts
2011-01-26T19:14:43Z
```

##### permissions?

```ts
permissions?: {
  admin?: boolean;
  maintain?: boolean;
  push?: boolean;
  triage?: boolean;
  pull?: boolean;
};
```

###### permissions.admin?

```ts
admin?: boolean;
```

###### permissions.maintain?

```ts
maintain?: boolean;
```

###### permissions.push?

```ts
push?: boolean;
```

###### permissions.triage?

```ts
triage?: boolean;
```

###### permissions.pull?

```ts
pull?: boolean;
```

##### role\_name?

```ts
role_name?: string;
```

###### Example

```ts
admin
```

##### temp\_clone\_token?

```ts
temp_clone_token?: string;
```

##### delete\_branch\_on\_merge?

```ts
delete_branch_on_merge?: boolean;
```

##### subscribers\_count?

```ts
subscribers_count?: number;
```

##### network\_count?

```ts
network_count?: number;
```

##### code\_of\_conduct?

```ts
code_of_conduct?: {
  key: string;
  name: string;
  url: string;
  body?: string;
  html_url: string | null;
};
```

###### code\_of\_conduct.key

```ts
key: string;
```

###### Example

```ts
contributor_covenant
```

###### code\_of\_conduct.name

```ts
name: string;
```

###### Example

```ts
Contributor Covenant
```

###### code\_of\_conduct.url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/codes_of_conduct/contributor_covenant
```

###### code\_of\_conduct.body?

```ts
body?: string;
```

###### Example

```ts
# Contributor Covenant Code of Conduct

## Our Pledge

In the interest of fostering an open and welcoming environment, we as contributors and maintainers pledge to making participation in our project and our community a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

## Our Standards

Examples of behavior that contributes to creating a positive environment include:

* Using welcoming and inclusive language
* Being respectful of differing viewpoints and experiences
* Gracefully accepting constructive criticism
* Focusing on what is best for the community
* Showing empathy towards other community members

Examples of unacceptable behavior by participants include:

* The use of sexualized language or imagery and unwelcome sexual attention or advances
* Trolling, insulting/derogatory comments, and personal or political attacks
* Public or private harassment
* Publishing others' private information, such as a physical or electronic address, without explicit permission
* Other conduct which could reasonably be considered inappropriate in a professional setting

## Our Responsibilities

Project maintainers are responsible for clarifying the standards of acceptable behavior and are expected to take appropriate and fair corrective action in response
                  to any instances of unacceptable behavior.

Project maintainers have the right and responsibility to remove, edit, or reject comments, commits, code, wiki edits, issues, and other contributions that are not aligned to this Code of Conduct, or to ban temporarily or permanently any contributor for other behaviors that they deem inappropriate, threatening, offensive, or harmful.

## Scope

This Code of Conduct applies both within project spaces and in public spaces when an individual is representing the project or its community. Examples of representing a project or community include using an official project e-mail address,
                  posting via an official social media account, or acting as an appointed representative at an online or offline event. Representation of a project may be further defined and clarified by project maintainers.

## Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be reported by contacting the project team at [EMAIL]. The project team will review and investigate all complaints, and will respond in a way that it deems appropriate to the circumstances. The project team is obligated to maintain confidentiality with regard to the reporter of an incident. Further details of specific enforcement policies may be posted separately.

Project maintainers who do not follow or enforce the Code of Conduct in good faith may face temporary or permanent repercussions as determined by other members of the project's leadership.

## Attribution

This Code of Conduct is adapted from the [Contributor Covenant](http://contributor-covenant.org), version 1.4, available at [http://contributor-covenant.org/version/1/4](http://contributor-covenant.org/version/1/4/).
```

###### code\_of\_conduct.html\_url

```ts
html_url: string | null;
```

Format: uri

##### license?

```ts
license?: 
  | {
  key?: string;
  name?: string;
  spdx_id?: string;
  url?: string;
  node_id?: string;
}
  | null;
```

##### forks?

```ts
forks?: number;
```

###### Example

```ts
0
```

##### open\_issues?

```ts
open_issues?: number;
```

###### Example

```ts
0
```

##### watchers?

```ts
watchers?: number;
```

###### Example

```ts
0
```

##### allow\_forking?

```ts
allow_forking?: boolean;
```

##### web\_commit\_signoff\_required?

```ts
web_commit_signoff_required?: boolean;
```

###### Example

```ts
false
```

##### security\_and\_analysis?

```ts
security_and_analysis?: 
  | {
  advanced_security?: {
     status?: "disabled" | "enabled";
  };
  code_security?: {
     status?: "disabled" | "enabled";
  };
  dependabot_security_updates?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning_push_protection?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning_non_provider_patterns?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning_ai_detection?: {
     status?: "disabled" | "enabled";
  };
}
  | null;
```

###### Union Members

###### Type Literal

```ts
{
  advanced_security?: {
     status?: "disabled" | "enabled";
  };
  code_security?: {
     status?: "disabled" | "enabled";
  };
  dependabot_security_updates?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning_push_protection?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning_non_provider_patterns?: {
     status?: "disabled" | "enabled";
  };
  secret_scanning_ai_detection?: {
     status?: "disabled" | "enabled";
  };
}
```

###### advanced\_security?

```ts
advanced_security?: {
  status?: "disabled" | "enabled";
};
```

###### Description

Enable or disable GitHub Advanced Security for the repository.

For standalone Code Scanning or Secret Protection products, this parameter cannot be used.

###### advanced\_security.status?

```ts
status?: "disabled" | "enabled";
```

###### code\_security?

```ts
code_security?: {
  status?: "disabled" | "enabled";
};
```

###### code\_security.status?

```ts
status?: "disabled" | "enabled";
```

###### dependabot\_security\_updates?

```ts
dependabot_security_updates?: {
  status?: "disabled" | "enabled";
};
```

###### Description

Enable or disable Dependabot security updates for the repository.

###### dependabot\_security\_updates.status?

```ts
status?: "disabled" | "enabled";
```

###### Description

The enablement status of Dependabot security updates for the repository.

###### secret\_scanning?

```ts
secret_scanning?: {
  status?: "disabled" | "enabled";
};
```

###### secret\_scanning.status?

```ts
status?: "disabled" | "enabled";
```

###### secret\_scanning\_push\_protection?

```ts
secret_scanning_push_protection?: {
  status?: "disabled" | "enabled";
};
```

###### secret\_scanning\_push\_protection.status?

```ts
status?: "disabled" | "enabled";
```

###### secret\_scanning\_non\_provider\_patterns?

```ts
secret_scanning_non_provider_patterns?: {
  status?: "disabled" | "enabled";
};
```

###### secret\_scanning\_non\_provider\_patterns.status?

```ts
status?: "disabled" | "enabled";
```

###### secret\_scanning\_ai\_detection?

```ts
secret_scanning_ai_detection?: {
  status?: "disabled" | "enabled";
};
```

###### secret\_scanning\_ai\_detection.status?

```ts
status?: "disabled" | "enabled";
```

***

`null`

##### custom\_properties?

```ts
custom_properties?: {
[key: string]: unknown;
};
```

###### Index Signature

```ts
[key: string]: unknown
```

###### Description

The custom properties that were defined for the repository. The keys are the custom property names, and the values are the corresponding custom property values.

***

##### Type Literal

```ts
{
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  license:   | {
     key: string;
     name: string;
     url: string | null;
     spdx_id: string | null;
     node_id: string;
     html_url?: string;
   }
     | null;
  forks: number;
  permissions?: {
     admin: boolean;
     pull: boolean;
     triage?: boolean;
     push: boolean;
     maintain?: boolean;
  };
  owner: {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
  };
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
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
  downloads_url: string;
  events_url: string;
  forks_url: string;
  git_commits_url: string;
  git_refs_url: string;
  git_tags_url: string;
  git_url: string;
  issue_comment_url: string;
  issue_events_url: string;
  issues_url: string;
  keys_url: string;
  labels_url: string;
  languages_url: string;
  merges_url: string;
  milestones_url: string;
  notifications_url: string;
  pulls_url: string;
  releases_url: string;
  ssh_url: string;
  stargazers_url: string;
  statuses_url: string;
  subscribers_url: string;
  subscription_url: string;
  tags_url: string;
  teams_url: string;
  trees_url: string;
  clone_url: string;
  mirror_url: string | null;
  hooks_url: string;
  svn_url: string;
  homepage: string | null;
  language: string | null;
  forks_count: number;
  stargazers_count: number;
  watchers_count: number;
  size: number;
  default_branch: string;
  open_issues_count: number;
  is_template?: boolean;
  topics?: string[];
  has_issues: boolean;
  has_projects: boolean;
  has_wiki: boolean;
  has_pages: boolean;
  has_downloads: boolean;
  has_discussions?: boolean;
  archived: boolean;
  disabled: boolean;
  visibility?: string;
  pushed_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  allow_rebase_merge?: boolean;
  temp_clone_token?: string;
  allow_squash_merge?: boolean;
  allow_auto_merge?: boolean;
  delete_branch_on_merge?: boolean;
  allow_update_branch?: boolean;
  use_squash_pr_title_as_default?: boolean;
  squash_merge_commit_title?: "PR_TITLE" | "COMMIT_OR_PR_TITLE";
  squash_merge_commit_message?: "PR_BODY" | "COMMIT_MESSAGES" | "BLANK";
  merge_commit_title?: "PR_TITLE" | "MERGE_MESSAGE";
  merge_commit_message?: "PR_TITLE" | "PR_BODY" | "BLANK";
  allow_merge_commit?: boolean;
  allow_forking?: boolean;
  web_commit_signoff_required?: boolean;
  open_issues: number;
  watchers: number;
  master_branch?: string;
  starred_at?: string;
  anonymous_access_enabled?: boolean;
  code_search_index_status?: {
     lexical_search_ok?: boolean;
     lexical_commit_sha?: string;
  };
}
```

##### id

```ts
id: number;
```

Format: int64

###### Description

Unique identifier of the repository

###### Example

```ts
42
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDEwOlJlcG9zaXRvcnkxMjk2MjY5
```

##### name

```ts
name: string;
```

###### Description

The name of the repository.

###### Example

```ts
Team Environment
```

##### full\_name

```ts
full_name: string;
```

###### Example

```ts
octocat/Hello-World
```

##### license

```ts
license: 
  | {
  key: string;
  name: string;
  url: string | null;
  spdx_id: string | null;
  node_id: string;
  html_url?: string;
}
  | null;
```

###### Union Members

###### Type Literal

```ts
{
  key: string;
  name: string;
  url: string | null;
  spdx_id: string | null;
  node_id: string;
  html_url?: string;
}
```

###### key

```ts
key: string;
```

###### Example

```ts
mit
```

###### name

```ts
name: string;
```

###### Example

```ts
MIT License
```

###### url

```ts
url: string | null;
```

Format: uri

###### Example

```ts
https://api.github.com/licenses/mit
```

###### spdx\_id

```ts
spdx_id: string | null;
```

###### Example

```ts
MIT
```

###### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDc6TGljZW5zZW1pdA==
```

###### html\_url?

```ts
html_url?: string;
```

Format: uri

***

`null`

##### forks

```ts
forks: number;
```

##### permissions?

```ts
permissions?: {
  admin: boolean;
  pull: boolean;
  triage?: boolean;
  push: boolean;
  maintain?: boolean;
};
```

###### permissions.admin

```ts
admin: boolean;
```

###### permissions.pull

```ts
pull: boolean;
```

###### permissions.triage?

```ts
triage?: boolean;
```

###### permissions.push

```ts
push: boolean;
```

###### permissions.maintain?

```ts
maintain?: boolean;
```

##### owner

```ts
owner: {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
};
```

###### owner.name?

```ts
name?: string | null;
```

###### owner.email?

```ts
email?: string | null;
```

###### owner.login

```ts
login: string;
```

###### Example

```ts
octocat
```

###### owner.id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

###### owner.node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

###### owner.avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

###### owner.gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

###### owner.url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

###### owner.html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

###### owner.followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

###### owner.following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

###### owner.gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

###### owner.starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

###### owner.subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

###### owner.organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

###### owner.repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

###### owner.events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

###### owner.received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

###### owner.type

```ts
type: string;
```

###### Example

```ts
User
```

###### owner.site\_admin

```ts
site_admin: boolean;
```

###### owner.starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

###### owner.user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

##### private

```ts
private: boolean;
```

###### Description

Whether the repository is private or public.

###### Default

```ts
false
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat/Hello-World
```

##### description

```ts
description: string | null;
```

###### Example

```ts
This your first repo!
```

##### fork

```ts
fork: boolean;
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/repos/octocat/Hello-World
```

##### archive\_url

```ts
archive_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/{archive_format}{/ref}
```

##### assignees\_url

```ts
assignees_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/assignees{/user}
```

##### blobs\_url

```ts
blobs_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/blobs{/sha}
```

##### branches\_url

```ts
branches_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/branches{/branch}
```

##### collaborators\_url

```ts
collaborators_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/collaborators{/collaborator}
```

##### comments\_url

```ts
comments_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/comments{/number}
```

##### commits\_url

```ts
commits_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/commits{/sha}
```

##### compare\_url

```ts
compare_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/compare/{base}...{head}
```

##### contents\_url

```ts
contents_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/contents/{+path}
```

##### contributors\_url

```ts
contributors_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/contributors
```

##### deployments\_url

```ts
deployments_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/deployments
```

##### downloads\_url

```ts
downloads_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/downloads
```

##### events\_url

```ts
events_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/events
```

##### forks\_url

```ts
forks_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/forks
```

##### git\_commits\_url

```ts
git_commits_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/commits{/sha}
```

##### git\_refs\_url

```ts
git_refs_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/refs{/sha}
```

##### git\_tags\_url

```ts
git_tags_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/tags{/sha}
```

##### git\_url

```ts
git_url: string;
```

###### Example

```ts
git:github.com/octocat/Hello-World.git
```

##### issue\_comment\_url

```ts
issue_comment_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/issues/comments{/number}
```

##### issue\_events\_url

```ts
issue_events_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/issues/events{/number}
```

##### issues\_url

```ts
issues_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/issues{/number}
```

##### keys\_url

```ts
keys_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/keys{/key_id}
```

##### labels\_url

```ts
labels_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/labels{/name}
```

##### languages\_url

```ts
languages_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/languages
```

##### merges\_url

```ts
merges_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/merges
```

##### milestones\_url

```ts
milestones_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/milestones{/number}
```

##### notifications\_url

```ts
notifications_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/notifications{?since,all,participating}
```

##### pulls\_url

```ts
pulls_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/pulls{/number}
```

##### releases\_url

```ts
releases_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/releases{/id}
```

##### ssh\_url

```ts
ssh_url: string;
```

###### Example

```ts
git@github.com:octocat/Hello-World.git
```

##### stargazers\_url

```ts
stargazers_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/stargazers
```

##### statuses\_url

```ts
statuses_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/statuses/{sha}
```

##### subscribers\_url

```ts
subscribers_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/subscribers
```

##### subscription\_url

```ts
subscription_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/subscription
```

##### tags\_url

```ts
tags_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/tags
```

##### teams\_url

```ts
teams_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/teams
```

##### trees\_url

```ts
trees_url: string;
```

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/git/trees{/sha}
```

##### clone\_url

```ts
clone_url: string;
```

###### Example

```ts
https://github.com/octocat/Hello-World.git
```

##### mirror\_url

```ts
mirror_url: string | null;
```

Format: uri

###### Example

```ts
git:git.example.com/octocat/Hello-World
```

##### hooks\_url

```ts
hooks_url: string;
```

Format: uri

###### Example

```ts
http://api.github.com/repos/octocat/Hello-World/hooks
```

##### svn\_url

```ts
svn_url: string;
```

Format: uri

###### Example

```ts
https://svn.github.com/octocat/Hello-World
```

##### homepage

```ts
homepage: string | null;
```

Format: uri

###### Example

```ts
https://github.com
```

##### language

```ts
language: string | null;
```

##### forks\_count

```ts
forks_count: number;
```

###### Example

```ts
9
```

##### stargazers\_count

```ts
stargazers_count: number;
```

###### Example

```ts
80
```

##### watchers\_count

```ts
watchers_count: number;
```

###### Example

```ts
80
```

##### size

```ts
size: number;
```

###### Description

The size of the repository, in kilobytes. Size is calculated hourly. When a repository is initially created, the size is 0.

###### Example

```ts
108
```

##### default\_branch

```ts
default_branch: string;
```

###### Description

The default branch of the repository.

###### Example

```ts
master
```

##### open\_issues\_count

```ts
open_issues_count: number;
```

###### Example

```ts
0
```

##### is\_template?

```ts
is_template?: boolean;
```

###### Description

Whether this repository acts as a template that can be used to generate new repositories.

###### Default

```ts
false
```

###### Example

```ts
true
```

##### topics?

```ts
topics?: string[];
```

##### has\_issues

```ts
has_issues: boolean;
```

###### Description

Whether issues are enabled.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### has\_projects

```ts
has_projects: boolean;
```

###### Description

Whether projects are enabled.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### has\_wiki

```ts
has_wiki: boolean;
```

###### Description

Whether the wiki is enabled.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### has\_pages

```ts
has_pages: boolean;
```

##### ~~has\_downloads~~

```ts
has_downloads: boolean;
```

###### Deprecated

###### Description

Whether downloads are enabled.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### has\_discussions?

```ts
has_discussions?: boolean;
```

###### Description

Whether discussions are enabled.

###### Default

```ts
false
```

###### Example

```ts
true
```

##### archived

```ts
archived: boolean;
```

###### Description

Whether the repository is archived.

###### Default

```ts
false
```

##### disabled

```ts
disabled: boolean;
```

###### Description

Returns whether or not this repository disabled.

##### visibility?

```ts
visibility?: string;
```

###### Description

The repository visibility: public, private, or internal.

###### Default

```ts
public
```

##### pushed\_at

```ts
pushed_at: string | null;
```

Format: date-time

###### Example

```ts
2011-01-26T19:06:43Z
```

##### created\_at

```ts
created_at: string | null;
```

Format: date-time

###### Example

```ts
2011-01-26T19:01:12Z
```

##### updated\_at

```ts
updated_at: string | null;
```

Format: date-time

###### Example

```ts
2011-01-26T19:14:43Z
```

##### allow\_rebase\_merge?

```ts
allow_rebase_merge?: boolean;
```

###### Description

Whether to allow rebase merges for pull requests.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### temp\_clone\_token?

```ts
temp_clone_token?: string;
```

##### allow\_squash\_merge?

```ts
allow_squash_merge?: boolean;
```

###### Description

Whether to allow squash merges for pull requests.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### allow\_auto\_merge?

```ts
allow_auto_merge?: boolean;
```

###### Description

Whether to allow Auto-merge to be used on pull requests.

###### Default

```ts
false
```

###### Example

```ts
false
```

##### delete\_branch\_on\_merge?

```ts
delete_branch_on_merge?: boolean;
```

###### Description

Whether to delete head branches when pull requests are merged

###### Default

```ts
false
```

###### Example

```ts
false
```

##### allow\_update\_branch?

```ts
allow_update_branch?: boolean;
```

###### Description

Whether or not a pull request head branch that is behind its base branch can always be updated even if it is not required to be up to date before merging.

###### Default

```ts
false
```

###### Example

```ts
false
```

##### ~~use\_squash\_pr\_title\_as\_default?~~

```ts
use_squash_pr_title_as_default?: boolean;
```

###### Deprecated

###### Description

Whether a squash merge commit can use the pull request title as default. **This property is closing down. Please use `squash_merge_commit_title` instead.

###### Default

```ts
false
```

##### squash\_merge\_commit\_title?

```ts
squash_merge_commit_title?: "PR_TITLE" | "COMMIT_OR_PR_TITLE";
```

###### Description

The default value for a squash merge commit title:

- `PR_TITLE` - default to the pull request's title.
- `COMMIT_OR_PR_TITLE` - default to the commit's title (if only one commit) or the pull request's title (when more than one commit).

##### squash\_merge\_commit\_message?

```ts
squash_merge_commit_message?: "PR_BODY" | "COMMIT_MESSAGES" | "BLANK";
```

###### Description

The default value for a squash merge commit message:

- `PR_BODY` - default to the pull request's body.
- `COMMIT_MESSAGES` - default to the branch's commit messages.
- `BLANK` - default to a blank commit message.

##### merge\_commit\_title?

```ts
merge_commit_title?: "PR_TITLE" | "MERGE_MESSAGE";
```

###### Description

The default value for a merge commit title.

- `PR_TITLE` - default to the pull request's title.
- `MERGE_MESSAGE` - default to the classic title for a merge message (e.g., Merge pull request #123 from branch-name).

##### merge\_commit\_message?

```ts
merge_commit_message?: "PR_TITLE" | "PR_BODY" | "BLANK";
```

###### Description

The default value for a merge commit message.

- `PR_TITLE` - default to the pull request's title.
- `PR_BODY` - default to the pull request's body.
- `BLANK` - default to a blank commit message.

##### allow\_merge\_commit?

```ts
allow_merge_commit?: boolean;
```

###### Description

Whether to allow merge commits for pull requests.

###### Default

```ts
true
```

###### Example

```ts
true
```

##### allow\_forking?

```ts
allow_forking?: boolean;
```

###### Description

Whether to allow forking this repo

##### web\_commit\_signoff\_required?

```ts
web_commit_signoff_required?: boolean;
```

###### Description

Whether to require contributors to sign off on web-based commits

###### Default

```ts
false
```

##### open\_issues

```ts
open_issues: number;
```

##### watchers

```ts
watchers: number;
```

##### master\_branch?

```ts
master_branch?: string;
```

##### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:42Z"
```

##### anonymous\_access\_enabled?

```ts
anonymous_access_enabled?: boolean;
```

###### Description

Whether anonymous git access is enabled for this repository

##### code\_search\_index\_status?

```ts
code_search_index_status?: {
  lexical_search_ok?: boolean;
  lexical_commit_sha?: string;
};
```

###### Description

The status of the code search index for this repository

###### code\_search\_index\_status.lexical\_search\_ok?

```ts
lexical_search_ok?: boolean;
```

###### code\_search\_index\_status.lexical\_commit\_sha?

```ts
lexical_commit_sha?: string;
```

#### Inherited from

`UnionMap.repository`

***

### score?

```ts
score?: number;
```

#### Inherited from

`UnionMap.score`

***

### file\_size?

```ts
file_size?: number;
```

#### Inherited from

`UnionMap.file_size`

***

### language?

```ts
language?: string | null;
```

#### Inherited from

`UnionMap.language`

***

### last\_modified\_at?

```ts
last_modified_at?: string;
```

#### Inherited from

`UnionMap.last_modified_at`

***

### line\_numbers?

```ts
line_numbers?: string[];
```

#### Inherited from

`UnionMap.line_numbers`

***

### text\_matches?

```ts
text_matches?: {
  object_url?: string;
  object_type?: string | null;
  property?: string;
  fragment?: string;
  matches?: {
     text?: string;
     indices?: number[];
  }[];
}[];
```

#### object\_url?

```ts
object_url?: string;
```

#### object\_type?

```ts
object_type?: string | null;
```

#### property?

```ts
property?: string;
```

#### fragment?

```ts
fragment?: string;
```

#### matches?

```ts
matches?: {
  text?: string;
  indices?: number[];
}[];
```

#### Inherited from

`UnionMap.text_matches`

***

### comments\_url?

```ts
comments_url?: string;
```

#### Inherited from

`UnionMap.comments_url`

***

### commit?

```ts
commit?: {
  author: {
     name: string;
     email: string;
     date: string;
  };
  committer:   | {
     name?: string;
     email?: string;
     date?: string;
   }
     | null;
  comment_count: number;
  message: string;
  tree: {
     sha: string;
     url: string;
  };
  url: string;
  verification?: {
     verified: boolean;
     reason: string;
     payload: string | null;
     signature: string | null;
     verified_at: string | null;
  };
};
```

#### author

```ts
author: {
  name: string;
  email: string;
  date: string;
};
```

##### author.name

```ts
name: string;
```

##### author.email

```ts
email: string;
```

##### author.date

```ts
date: string;
```

Format: date-time

#### committer

```ts
committer: 
  | {
  name?: string;
  email?: string;
  date?: string;
}
  | null;
```

##### Union Members

###### Type Literal

```ts
{
  name?: string;
  email?: string;
  date?: string;
}
```

###### name?

```ts
name?: string;
```

###### Example

```ts
"Chris Wanstrath"
```

###### email?

```ts
email?: string;
```

###### Example

```ts
"chris@ozmm.org"
```

###### date?

```ts
date?: string;
```

###### Example

```ts
"2007-10-29T02:42:39.000-07:00"
```

***

`null`

#### comment\_count

```ts
comment_count: number;
```

#### message

```ts
message: string;
```

#### tree

```ts
tree: {
  sha: string;
  url: string;
};
```

##### tree.sha

```ts
sha: string;
```

##### tree.url

```ts
url: string;
```

Format: uri

#### url

```ts
url: string;
```

Format: uri

#### verification?

```ts
verification?: {
  verified: boolean;
  reason: string;
  payload: string | null;
  signature: string | null;
  verified_at: string | null;
};
```

##### verification.verified

```ts
verified: boolean;
```

##### verification.reason

```ts
reason: string;
```

##### verification.payload

```ts
payload: string | null;
```

##### verification.signature

```ts
signature: string | null;
```

##### verification.verified\_at

```ts
verified_at: string | null;
```

#### Inherited from

`UnionMap.commit`

***

### author?

```ts
author?: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
```

##### name?

```ts
name?: string | null;
```

##### email?

```ts
email?: string | null;
```

##### login

```ts
login: string;
```

###### Example

```ts
octocat
```

##### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

##### avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

##### gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

##### followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

##### following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

##### gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

##### starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

##### subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

##### organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

##### repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

##### events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

##### received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

##### type

```ts
type: string;
```

###### Example

```ts
User
```

##### site\_admin

```ts
site_admin: boolean;
```

##### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

##### user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

***

`null`

#### Inherited from

`UnionMap.author`

***

### committer?

```ts
committer?: 
  | {
  name?: string;
  email?: string;
  date?: string;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  name?: string;
  email?: string;
  date?: string;
}
```

##### name?

```ts
name?: string;
```

###### Example

```ts
"Chris Wanstrath"
```

##### email?

```ts
email?: string;
```

###### Example

```ts
"chris@ozmm.org"
```

##### date?

```ts
date?: string;
```

###### Example

```ts
"2007-10-29T02:42:39.000-07:00"
```

***

`null`

#### Inherited from

`UnionMap.committer`

***

### parents?

```ts
parents?: {
  url?: string;
  html_url?: string;
  sha?: string;
}[];
```

#### url?

```ts
url?: string;
```

#### html\_url?

```ts
html_url?: string;
```

#### sha?

```ts
sha?: string;
```

#### Inherited from

`UnionMap.parents`

***

### node\_id?

```ts
node_id?: string;
```

#### Inherited from

`UnionMap.node_id`

***

### repository\_url?

```ts
repository_url?: string;
```

#### Inherited from

`UnionMap.repository_url`

***

### labels\_url?

```ts
labels_url?: string;
```

#### Inherited from

`UnionMap.labels_url`

***

### events\_url?

```ts
events_url?: string;
```

#### Inherited from

`UnionMap.events_url`

***

### id?

```ts
id?: number;
```

#### Inherited from

`UnionMap.id`

***

### title?

```ts
title?: string;
```

#### Inherited from

`UnionMap.title`

***

### locked?

```ts
locked?: boolean;
```

#### Inherited from

`UnionMap.locked`

***

### active\_lock\_reason?

```ts
active_lock_reason?: string | null;
```

#### Inherited from

`UnionMap.active_lock_reason`

***

### assignees?

```ts
assignees?: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}[]
  | null;
```

#### Inherited from

`UnionMap.assignees`

***

### user?

```ts
user?: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
```

##### name?

```ts
name?: string | null;
```

##### email?

```ts
email?: string | null;
```

##### login

```ts
login: string;
```

###### Example

```ts
octocat
```

##### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

##### avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

##### gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

##### followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

##### following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

##### gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

##### starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

##### subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

##### organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

##### repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

##### events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

##### received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

##### type

```ts
type: string;
```

###### Example

```ts
User
```

##### site\_admin

```ts
site_admin: boolean;
```

##### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

##### user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

***

`null`

#### Inherited from

`UnionMap.user`

***

### sub\_issues\_summary?

```ts
sub_issues_summary?: {
  total: number;
  completed: number;
  percent_completed: number;
};
```

#### total

```ts
total: number;
```

#### completed

```ts
completed: number;
```

#### percent\_completed

```ts
percent_completed: number;
```

#### Inherited from

`UnionMap.sub_issues_summary`

***

### issue\_dependencies\_summary?

```ts
issue_dependencies_summary?: {
  blocked_by: number;
  blocking: number;
  total_blocked_by: number;
  total_blocking: number;
};
```

#### blocked\_by

```ts
blocked_by: number;
```

#### blocking

```ts
blocking: number;
```

#### total\_blocked\_by

```ts
total_blocked_by: number;
```

#### total\_blocking

```ts
total_blocking: number;
```

#### Inherited from

`UnionMap.issue_dependencies_summary`

***

### issue\_field\_values?

```ts
issue_field_values?: {
  issue_field_id: number;
  node_id: string;
  data_type: "number" | "text" | "single_select" | "date";
  value: string | number | null;
  single_select_option?:   | {
     id: number;
     name: string;
     color: string;
   }
     | null;
}[];
```

#### issue\_field\_id

```ts
issue_field_id: number;
```

Format: int64

##### Description

Unique identifier for the issue field.

##### Example

```ts
1
```

#### node\_id

```ts
node_id: string;
```

##### Example

```ts
IFT_GDKND
```

#### data\_type

```ts
data_type: "number" | "text" | "single_select" | "date";
```

##### Description

The data type of the issue field

##### Example

```ts
text
@enum {string}
```

#### value

```ts
value: string | number | null;
```

##### Description

The value of the issue field

#### single\_select\_option?

```ts
single_select_option?: 
  | {
  id: number;
  name: string;
  color: string;
}
  | null;
```

##### Union Members

###### Type Literal

```ts
{
  id: number;
  name: string;
  color: string;
}
```

###### id

```ts
id: number;
```

Format: int64

###### Description

Unique identifier for the option.

###### Example

```ts
1
```

###### name

```ts
name: string;
```

###### Description

The name of the option

###### Example

```ts
High
```

###### color

```ts
color: string;
```

###### Description

The color of the option

###### Example

```ts
red
```

***

`null`

##### Description

Details about the selected option (only present for single_select fields)

#### Inherited from

`UnionMap.issue_field_values`

***

### state?

```ts
state?: string;
```

#### Inherited from

`UnionMap.state`

***

### state\_reason?

```ts
state_reason?: string | null;
```

#### Inherited from

`UnionMap.state_reason`

***

### assignee?

```ts
assignee?: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
```

##### name?

```ts
name?: string | null;
```

##### email?

```ts
email?: string | null;
```

##### login

```ts
login: string;
```

###### Example

```ts
octocat
```

##### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

##### avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

##### gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

##### followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

##### following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

##### gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

##### starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

##### subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

##### organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

##### repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

##### events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

##### received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

##### type

```ts
type: string;
```

###### Example

```ts
User
```

##### site\_admin

```ts
site_admin: boolean;
```

##### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

##### user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

***

`null`

#### Inherited from

`UnionMap.assignee`

***

### milestone?

```ts
milestone?: 
  | {
  url: string;
  html_url: string;
  labels_url: string;
  id: number;
  node_id: string;
  number: number;
  state: "open" | "closed";
  title: string;
  description: string | null;
  creator:   | {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
   }
     | null;
  open_issues: number;
  closed_issues: number;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  due_on: string | null;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  url: string;
  html_url: string;
  labels_url: string;
  id: number;
  node_id: string;
  number: number;
  state: "open" | "closed";
  title: string;
  description: string | null;
  creator:   | {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
   }
     | null;
  open_issues: number;
  closed_issues: number;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  due_on: string | null;
}
```

##### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/repos/octocat/Hello-World/milestones/1
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat/Hello-World/milestones/v1.0
```

##### labels\_url

```ts
labels_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/repos/octocat/Hello-World/milestones/1/labels
```

##### id

```ts
id: number;
```

###### Example

```ts
1002604
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDk6TWlsZXN0b25lMTAwMjYwNA==
```

##### number

```ts
number: number;
```

###### Description

The number of the milestone.

###### Example

```ts
42
```

##### state

```ts
state: "open" | "closed";
```

###### Description

The state of the milestone.

###### Default

```ts
open
```

###### Example

```ts
open
@enum {string}
```

##### title

```ts
title: string;
```

###### Description

The title of the milestone.

###### Example

```ts
v1.0
```

##### description

```ts
description: string | null;
```

###### Example

```ts
Tracking milestone for version 1.0
```

##### creator

```ts
creator: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
  | null;
```

###### Union Members

###### Type Literal

```ts
{
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
```

###### name?

```ts
name?: string | null;
```

###### email?

```ts
email?: string | null;
```

###### login

```ts
login: string;
```

###### Example

```ts
octocat
```

###### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

###### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

###### avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

###### gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

###### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

###### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

###### followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

###### following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

###### gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

###### starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

###### subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

###### organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

###### repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

###### events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

###### received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

###### type

```ts
type: string;
```

###### Example

```ts
User
```

###### site\_admin

```ts
site_admin: boolean;
```

###### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

###### user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

***

`null`

##### open\_issues

```ts
open_issues: number;
```

###### Example

```ts
4
```

##### closed\_issues

```ts
closed_issues: number;
```

###### Example

```ts
8
```

##### created\_at

```ts
created_at: string;
```

Format: date-time

###### Example

```ts
2011-04-10T20:09:31Z
```

##### updated\_at

```ts
updated_at: string;
```

Format: date-time

###### Example

```ts
2014-03-03T18:58:10Z
```

##### closed\_at

```ts
closed_at: string | null;
```

Format: date-time

###### Example

```ts
2013-02-12T13:22:01Z
```

##### due\_on

```ts
due_on: string | null;
```

Format: date-time

###### Example

```ts
2012-10-09T23:39:01Z
```

***

`null`

#### Inherited from

`UnionMap.milestone`

***

### comments?

```ts
comments?: number;
```

#### Inherited from

`UnionMap.comments`

***

### created\_at?

```ts
created_at?: string;
```

#### Inherited from

`UnionMap.created_at`

***

### updated\_at?

```ts
updated_at?: string;
```

#### Inherited from

`UnionMap.updated_at`

***

### closed\_at?

```ts
closed_at?: string | null;
```

#### Inherited from

`UnionMap.closed_at`

***

### pull\_request?

```ts
pull_request?: {
  merged_at?: string | null;
  diff_url: string | null;
  html_url: string | null;
  patch_url: string | null;
  url: string | null;
};
```

#### merged\_at?

```ts
merged_at?: string | null;
```

Format: date-time

#### diff\_url

```ts
diff_url: string | null;
```

Format: uri

#### html\_url

```ts
html_url: string | null;
```

Format: uri

#### patch\_url

```ts
patch_url: string | null;
```

Format: uri

#### url

```ts
url: string | null;
```

Format: uri

#### Inherited from

`UnionMap.pull_request`

***

### body?

```ts
body?: string;
```

#### Inherited from

`UnionMap.body`

***

### author\_association?

```ts
author_association?: 
  | "COLLABORATOR"
  | "CONTRIBUTOR"
  | "FIRST_TIMER"
  | "FIRST_TIME_CONTRIBUTOR"
  | "MANNEQUIN"
  | "MEMBER"
  | "NONE"
  | "OWNER";
```

#### Inherited from

`UnionMap.author_association`

***

### draft?

```ts
draft?: boolean;
```

#### Inherited from

`UnionMap.draft`

***

### body\_html?

```ts
body_html?: string;
```

#### Inherited from

`UnionMap.body_html`

***

### body\_text?

```ts
body_text?: string;
```

#### Inherited from

`UnionMap.body_text`

***

### timeline\_url?

```ts
timeline_url?: string;
```

#### Inherited from

`UnionMap.timeline_url`

***

### type?

```ts
type?: 
  | string
  | {
  id: number;
  node_id: string;
  name: string;
  description: string | null;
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
  updated_at?: string;
  is_enabled?: boolean;
}
  | null;
```

#### Union Members

`string`

***

##### Type Literal

```ts
{
  id: number;
  node_id: string;
  name: string;
  description: string | null;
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
  updated_at?: string;
  is_enabled?: boolean;
}
```

##### id

```ts
id: number;
```

###### Description

The unique identifier of the issue type.

##### node\_id

```ts
node_id: string;
```

###### Description

The node identifier of the issue type.

##### name

```ts
name: string;
```

###### Description

The name of the issue type.

##### description

```ts
description: string | null;
```

###### Description

The description of the issue type.

##### color?

```ts
color?: 
  | "gray"
  | "blue"
  | "green"
  | "yellow"
  | "orange"
  | "red"
  | "pink"
  | "purple"
  | null;
```

###### Description

The color of the issue type.

##### created\_at?

```ts
created_at?: string;
```

Format: date-time

###### Description

The time the issue type created.

##### updated\_at?

```ts
updated_at?: string;
```

Format: date-time

###### Description

The time the issue type last updated.

##### is\_enabled?

```ts
is_enabled?: boolean;
```

###### Description

The enabled state of the issue type.

***

`null`

#### Inherited from

`UnionMap.type`

***

### performed\_via\_github\_app?

```ts
performed_via_github_app?: 
  | {
  id: number;
  slug?: string;
  node_id: string;
  client_id?: string;
  owner:   | {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
   }
     | {
     description?: string | null;
     html_url: string;
     website_url?: string | null;
     id: number;
     node_id: string;
     name: string;
     slug: string;
     created_at: string | null;
     updated_at: string | null;
     avatar_url: string;
   };
  name: string;
  description: string | null;
  external_url: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  permissions: {
   [key: string]: string | undefined;
     issues?: string;
     checks?: string;
     metadata?: string;
     contents?: string;
     deployments?: string;
  };
  events: string[];
  installations_count?: number;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  id: number;
  slug?: string;
  node_id: string;
  client_id?: string;
  owner:   | {
     name?: string | null;
     email?: string | null;
     login: string;
     id: number;
     node_id: string;
     avatar_url: string;
     gravatar_id: string | null;
     url: string;
     html_url: string;
     followers_url: string;
     following_url: string;
     gists_url: string;
     starred_url: string;
     subscriptions_url: string;
     organizations_url: string;
     repos_url: string;
     events_url: string;
     received_events_url: string;
     type: string;
     site_admin: boolean;
     starred_at?: string;
     user_view_type?: string;
   }
     | {
     description?: string | null;
     html_url: string;
     website_url?: string | null;
     id: number;
     node_id: string;
     name: string;
     slug: string;
     created_at: string | null;
     updated_at: string | null;
     avatar_url: string;
   };
  name: string;
  description: string | null;
  external_url: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  permissions: {
   [key: string]: string | undefined;
     issues?: string;
     checks?: string;
     metadata?: string;
     contents?: string;
     deployments?: string;
  };
  events: string[];
  installations_count?: number;
}
```

##### id

```ts
id: number;
```

###### Description

Unique identifier of the GitHub app

###### Example

```ts
37
```

##### slug?

```ts
slug?: string;
```

###### Description

The slug name of the GitHub app

###### Example

```ts
probot-owners
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDExOkludGVncmF0aW9uMQ==
```

##### client\_id?

```ts
client_id?: string;
```

###### Example

```ts
"Iv1.25b5d1e65ffc4022"
```

##### owner

```ts
owner: 
  | {
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
  | {
  description?: string | null;
  html_url: string;
  website_url?: string | null;
  id: number;
  node_id: string;
  name: string;
  slug: string;
  created_at: string | null;
  updated_at: string | null;
  avatar_url: string;
};
```

###### Union Members

###### Type Literal

```ts
{
  name?: string | null;
  email?: string | null;
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
  starred_at?: string;
  user_view_type?: string;
}
```

###### name?

```ts
name?: string | null;
```

###### email?

```ts
email?: string | null;
```

###### login

```ts
login: string;
```

###### Example

```ts
octocat
```

###### id

```ts
id: number;
```

Format: int64

###### Example

```ts
1
```

###### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDQ6VXNlcjE=
```

###### avatar\_url

```ts
avatar_url: string;
```

Format: uri

###### Example

```ts
https://github.com/images/error/octocat_happy.gif
```

###### gravatar\_id

```ts
gravatar_id: string | null;
```

###### Example

```ts
41d064eb2195891e12d0413f63227ea7
```

###### url

```ts
url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat
```

###### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/octocat
```

###### followers\_url

```ts
followers_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/followers
```

###### following\_url

```ts
following_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/following{/other_user}
```

###### gists\_url

```ts
gists_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/gists{/gist_id}
```

###### starred\_url

```ts
starred_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/starred{/owner}{/repo}
```

###### subscriptions\_url

```ts
subscriptions_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/subscriptions
```

###### organizations\_url

```ts
organizations_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/orgs
```

###### repos\_url

```ts
repos_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/repos
```

###### events\_url

```ts
events_url: string;
```

###### Example

```ts
https://api.github.com/users/octocat/events{/privacy}
```

###### received\_events\_url

```ts
received_events_url: string;
```

Format: uri

###### Example

```ts
https://api.github.com/users/octocat/received_events
```

###### type

```ts
type: string;
```

###### Example

```ts
User
```

###### site\_admin

```ts
site_admin: boolean;
```

###### starred\_at?

```ts
starred_at?: string;
```

###### Example

```ts
"2020-07-09T00:17:55Z"
```

###### user\_view\_type?

```ts
user_view_type?: string;
```

###### Example

```ts
public
```

***

###### Type Literal

```ts
{
  description?: string | null;
  html_url: string;
  website_url?: string | null;
  id: number;
  node_id: string;
  name: string;
  slug: string;
  created_at: string | null;
  updated_at: string | null;
  avatar_url: string;
}
```

###### description?

```ts
description?: string | null;
```

###### Description

A short description of the enterprise.

###### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/enterprises/octo-business
```

###### website\_url?

```ts
website_url?: string | null;
```

Format: uri

###### Description

The enterprise's website URL.

###### id

```ts
id: number;
```

###### Description

Unique identifier of the enterprise

###### Example

```ts
42
```

###### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDEwOlJlcG9zaXRvcnkxMjk2MjY5
```

###### name

```ts
name: string;
```

###### Description

The name of the enterprise.

###### Example

```ts
Octo Business
```

###### slug

```ts
slug: string;
```

###### Description

The slug url identifier for the enterprise.

###### Example

```ts
octo-business
```

###### created\_at

```ts
created_at: string | null;
```

Format: date-time

###### Example

```ts
2019-01-26T19:01:12Z
```

###### updated\_at

```ts
updated_at: string | null;
```

Format: date-time

###### Example

```ts
2019-01-26T19:14:43Z
```

###### avatar\_url

```ts
avatar_url: string;
```

Format: uri

##### name

```ts
name: string;
```

###### Description

The name of the GitHub app

###### Example

```ts
Probot Owners
```

##### description

```ts
description: string | null;
```

###### Example

```ts
The description of the app.
```

##### external\_url

```ts
external_url: string;
```

Format: uri

###### Example

```ts
https://example.com
```

##### html\_url

```ts
html_url: string;
```

Format: uri

###### Example

```ts
https://github.com/apps/super-ci
```

##### created\_at

```ts
created_at: string;
```

Format: date-time

###### Example

```ts
2017-07-08T16:18:44-04:00
```

##### updated\_at

```ts
updated_at: string;
```

Format: date-time

###### Example

```ts
2017-07-08T16:18:44-04:00
```

##### permissions

```ts
permissions: {
[key: string]: string | undefined;
  issues?: string;
  checks?: string;
  metadata?: string;
  contents?: string;
  deployments?: string;
};
```

###### Index Signature

```ts
[key: string]: string | undefined
```

###### Description

The set of permissions for the GitHub app

###### Example

```ts
{
       *   "issues": "read",
       *   "deployments": "write"
       * }
```

###### permissions.issues?

```ts
issues?: string;
```

###### permissions.checks?

```ts
checks?: string;
```

###### permissions.metadata?

```ts
metadata?: string;
```

###### permissions.contents?

```ts
contents?: string;
```

###### permissions.deployments?

```ts
deployments?: string;
```

##### events

```ts
events: string[];
```

###### Description

The list of events for the GitHub app. Note that the `installation_target`, `security_advisory`, and `meta` events are not included because they are global events and not specific to an installation.

###### Example

```ts
[
  "label",
  "deployment"
]
```

##### installations\_count?

```ts
installations_count?: number;
```

###### Description

The number of installations associated with the GitHub app. Only returned when the integration is requesting details about itself.

###### Example

```ts
5
```

***

`null`

#### Inherited from

`UnionMap.performed_via_github_app`

***

### reactions?

```ts
reactions?: {
  url: string;
  total_count: number;
  "+1": number;
  "-1": number;
  laugh: number;
  confused: number;
  heart: number;
  hooray: number;
  eyes: number;
  rocket: number;
};
```

#### url

```ts
url: string;
```

Format: uri

#### total\_count

```ts
total_count: number;
```

#### +1

```ts
"+1": number;
```

#### -1

```ts
"-1": number;
```

#### laugh

```ts
laugh: number;
```

#### confused

```ts
confused: number;
```

#### heart

```ts
heart: number;
```

#### hooray

```ts
hooray: number;
```

#### eyes

```ts
eyes: number;
```

#### rocket

```ts
rocket: number;
```

#### Inherited from

`UnionMap.reactions`

***

### color?

```ts
color?: string;
```

#### Inherited from

`UnionMap.color`

***

### default?

```ts
default?: boolean;
```

#### Inherited from

`UnionMap.default`

***

### description?

```ts
description?: string | null;
```

#### Inherited from

`UnionMap.description`

***

### full\_name?

```ts
full_name?: string;
```

#### Inherited from

`UnionMap.full_name`

***

### private?

```ts
private?: boolean;
```

#### Inherited from

`UnionMap.private`

***

### fork?

```ts
fork?: boolean;
```

#### Inherited from

`UnionMap.fork`

***

### pushed\_at?

```ts
pushed_at?: string;
```

#### Inherited from

`UnionMap.pushed_at`

***

### homepage?

```ts
homepage?: string | null;
```

#### Inherited from

`UnionMap.homepage`

***

### size?

```ts
size?: number;
```

#### Inherited from

`UnionMap.size`

***

### stargazers\_count?

```ts
stargazers_count?: number;
```

#### Inherited from

`UnionMap.stargazers_count`

***

### watchers\_count?

```ts
watchers_count?: number;
```

#### Inherited from

`UnionMap.watchers_count`

***

### forks\_count?

```ts
forks_count?: number;
```

#### Inherited from

`UnionMap.forks_count`

***

### open\_issues\_count?

```ts
open_issues_count?: number;
```

#### Inherited from

`UnionMap.open_issues_count`

***

### master\_branch?

```ts
master_branch?: string;
```

#### Inherited from

`UnionMap.master_branch`

***

### default\_branch?

```ts
default_branch?: string;
```

#### Inherited from

`UnionMap.default_branch`

***

### forks\_url?

```ts
forks_url?: string;
```

#### Inherited from

`UnionMap.forks_url`

***

### keys\_url?

```ts
keys_url?: string;
```

#### Inherited from

`UnionMap.keys_url`

***

### collaborators\_url?

```ts
collaborators_url?: string;
```

#### Inherited from

`UnionMap.collaborators_url`

***

### teams\_url?

```ts
teams_url?: string;
```

#### Inherited from

`UnionMap.teams_url`

***

### hooks\_url?

```ts
hooks_url?: string;
```

#### Inherited from

`UnionMap.hooks_url`

***

### issue\_events\_url?

```ts
issue_events_url?: string;
```

#### Inherited from

`UnionMap.issue_events_url`

***

### assignees\_url?

```ts
assignees_url?: string;
```

#### Inherited from

`UnionMap.assignees_url`

***

### branches\_url?

```ts
branches_url?: string;
```

#### Inherited from

`UnionMap.branches_url`

***

### tags\_url?

```ts
tags_url?: string;
```

#### Inherited from

`UnionMap.tags_url`

***

### blobs\_url?

```ts
blobs_url?: string;
```

#### Inherited from

`UnionMap.blobs_url`

***

### git\_tags\_url?

```ts
git_tags_url?: string;
```

#### Inherited from

`UnionMap.git_tags_url`

***

### git\_refs\_url?

```ts
git_refs_url?: string;
```

#### Inherited from

`UnionMap.git_refs_url`

***

### trees\_url?

```ts
trees_url?: string;
```

#### Inherited from

`UnionMap.trees_url`

***

### statuses\_url?

```ts
statuses_url?: string;
```

#### Inherited from

`UnionMap.statuses_url`

***

### languages\_url?

```ts
languages_url?: string;
```

#### Inherited from

`UnionMap.languages_url`

***

### stargazers\_url?

```ts
stargazers_url?: string;
```

#### Inherited from

`UnionMap.stargazers_url`

***

### contributors\_url?

```ts
contributors_url?: string;
```

#### Inherited from

`UnionMap.contributors_url`

***

### subscribers\_url?

```ts
subscribers_url?: string;
```

#### Inherited from

`UnionMap.subscribers_url`

***

### subscription\_url?

```ts
subscription_url?: string;
```

#### Inherited from

`UnionMap.subscription_url`

***

### commits\_url?

```ts
commits_url?: string;
```

#### Inherited from

`UnionMap.commits_url`

***

### git\_commits\_url?

```ts
git_commits_url?: string;
```

#### Inherited from

`UnionMap.git_commits_url`

***

### issue\_comment\_url?

```ts
issue_comment_url?: string;
```

#### Inherited from

`UnionMap.issue_comment_url`

***

### contents\_url?

```ts
contents_url?: string;
```

#### Inherited from

`UnionMap.contents_url`

***

### compare\_url?

```ts
compare_url?: string;
```

#### Inherited from

`UnionMap.compare_url`

***

### merges\_url?

```ts
merges_url?: string;
```

#### Inherited from

`UnionMap.merges_url`

***

### archive\_url?

```ts
archive_url?: string;
```

#### Inherited from

`UnionMap.archive_url`

***

### downloads\_url?

```ts
downloads_url?: string;
```

#### Inherited from

`UnionMap.downloads_url`

***

### issues\_url?

```ts
issues_url?: string;
```

#### Inherited from

`UnionMap.issues_url`

***

### pulls\_url?

```ts
pulls_url?: string;
```

#### Inherited from

`UnionMap.pulls_url`

***

### milestones\_url?

```ts
milestones_url?: string;
```

#### Inherited from

`UnionMap.milestones_url`

***

### notifications\_url?

```ts
notifications_url?: string;
```

#### Inherited from

`UnionMap.notifications_url`

***

### releases\_url?

```ts
releases_url?: string;
```

#### Inherited from

`UnionMap.releases_url`

***

### deployments\_url?

```ts
deployments_url?: string;
```

#### Inherited from

`UnionMap.deployments_url`

***

### ssh\_url?

```ts
ssh_url?: string;
```

#### Inherited from

`UnionMap.ssh_url`

***

### clone\_url?

```ts
clone_url?: string;
```

#### Inherited from

`UnionMap.clone_url`

***

### svn\_url?

```ts
svn_url?: string;
```

#### Inherited from

`UnionMap.svn_url`

***

### forks?

```ts
forks?: number;
```

#### Inherited from

`UnionMap.forks`

***

### open\_issues?

```ts
open_issues?: number;
```

#### Inherited from

`UnionMap.open_issues`

***

### watchers?

```ts
watchers?: number;
```

#### Inherited from

`UnionMap.watchers`

***

### mirror\_url?

```ts
mirror_url?: string | null;
```

#### Inherited from

`UnionMap.mirror_url`

***

### has\_issues?

```ts
has_issues?: boolean;
```

#### Inherited from

`UnionMap.has_issues`

***

### has\_projects?

```ts
has_projects?: boolean;
```

#### Inherited from

`UnionMap.has_projects`

***

### has\_pages?

```ts
has_pages?: boolean;
```

#### Inherited from

`UnionMap.has_pages`

***

### has\_wiki?

```ts
has_wiki?: boolean;
```

#### Inherited from

`UnionMap.has_wiki`

***

### has\_downloads?

```ts
has_downloads?: boolean;
```

#### Inherited from

`UnionMap.has_downloads`

***

### has\_discussions?

```ts
has_discussions?: boolean;
```

#### Inherited from

`UnionMap.has_discussions`

***

### archived?

```ts
archived?: boolean;
```

#### Inherited from

`UnionMap.archived`

***

### disabled?

```ts
disabled?: boolean;
```

#### Inherited from

`UnionMap.disabled`

***

### visibility?

```ts
visibility?: string;
```

#### Inherited from

`UnionMap.visibility`

***

### license?

```ts
license?: 
  | {
  key: string;
  name: string;
  url: string | null;
  spdx_id: string | null;
  node_id: string;
  html_url?: string;
}
  | null;
```

#### Union Members

##### Type Literal

```ts
{
  key: string;
  name: string;
  url: string | null;
  spdx_id: string | null;
  node_id: string;
  html_url?: string;
}
```

##### key

```ts
key: string;
```

###### Example

```ts
mit
```

##### name

```ts
name: string;
```

###### Example

```ts
MIT License
```

##### url

```ts
url: string | null;
```

Format: uri

###### Example

```ts
https://api.github.com/licenses/mit
```

##### spdx\_id

```ts
spdx_id: string | null;
```

###### Example

```ts
MIT
```

##### node\_id

```ts
node_id: string;
```

###### Example

```ts
MDc6TGljZW5zZW1pdA==
```

##### html\_url?

```ts
html_url?: string;
```

Format: uri

***

`null`

#### Inherited from

`UnionMap.license`

***

### permissions?

```ts
permissions?: {
  admin: boolean;
  maintain?: boolean;
  push: boolean;
  triage?: boolean;
  pull: boolean;
};
```

#### admin

```ts
admin: boolean;
```

#### maintain?

```ts
maintain?: boolean;
```

#### push

```ts
push: boolean;
```

#### triage?

```ts
triage?: boolean;
```

#### pull

```ts
pull: boolean;
```

#### Inherited from

`UnionMap.permissions`

***

### temp\_clone\_token?

```ts
temp_clone_token?: string;
```

#### Inherited from

`UnionMap.temp_clone_token`

***

### allow\_merge\_commit?

```ts
allow_merge_commit?: boolean;
```

#### Inherited from

`UnionMap.allow_merge_commit`

***

### allow\_squash\_merge?

```ts
allow_squash_merge?: boolean;
```

#### Inherited from

`UnionMap.allow_squash_merge`

***

### allow\_rebase\_merge?

```ts
allow_rebase_merge?: boolean;
```

#### Inherited from

`UnionMap.allow_rebase_merge`

***

### allow\_auto\_merge?

```ts
allow_auto_merge?: boolean;
```

#### Inherited from

`UnionMap.allow_auto_merge`

***

### delete\_branch\_on\_merge?

```ts
delete_branch_on_merge?: boolean;
```

#### Inherited from

`UnionMap.delete_branch_on_merge`

***

### allow\_forking?

```ts
allow_forking?: boolean;
```

#### Inherited from

`UnionMap.allow_forking`

***

### is\_template?

```ts
is_template?: boolean;
```

#### Inherited from

`UnionMap.is_template`

***

### web\_commit\_signoff\_required?

```ts
web_commit_signoff_required?: boolean;
```

#### Inherited from

`UnionMap.web_commit_signoff_required`

***

### display\_name?

```ts
display_name?: string | null;
```

#### Inherited from

`UnionMap.display_name`

***

### short\_description?

```ts
short_description?: string | null;
```

#### Inherited from

`UnionMap.short_description`

***

### created\_by?

```ts
created_by?: string | null;
```

#### Inherited from

`UnionMap.created_by`

***

### released?

```ts
released?: string | null;
```

#### Inherited from

`UnionMap.released`

***

### featured?

```ts
featured?: boolean;
```

#### Inherited from

`UnionMap.featured`

***

### curated?

```ts
curated?: boolean;
```

#### Inherited from

`UnionMap.curated`

***

### repository\_count?

```ts
repository_count?: number | null;
```

#### Inherited from

`UnionMap.repository_count`

***

### logo\_url?

```ts
logo_url?: string | null;
```

#### Inherited from

`UnionMap.logo_url`

***

### related?

```ts
related?: 
  | {
  topic_relation?: {
     id?: number;
     name?: string;
     topic_id?: number;
     relation_type?: string;
  };
}[]
  | null;
```

#### Inherited from

`UnionMap.related`

***

### aliases?

```ts
aliases?: 
  | {
  topic_relation?: {
     id?: number;
     name?: string;
     topic_id?: number;
     relation_type?: string;
  };
}[]
  | null;
```

#### Inherited from

`UnionMap.aliases`

***

### login?

```ts
login?: string;
```

#### Inherited from

`UnionMap.login`

***

### avatar\_url?

```ts
avatar_url?: string;
```

#### Inherited from

`UnionMap.avatar_url`

***

### gravatar\_id?

```ts
gravatar_id?: string | null;
```

#### Inherited from

`UnionMap.gravatar_id`

***

### followers\_url?

```ts
followers_url?: string;
```

#### Inherited from

`UnionMap.followers_url`

***

### subscriptions\_url?

```ts
subscriptions_url?: string;
```

#### Inherited from

`UnionMap.subscriptions_url`

***

### organizations\_url?

```ts
organizations_url?: string;
```

#### Inherited from

`UnionMap.organizations_url`

***

### repos\_url?

```ts
repos_url?: string;
```

#### Inherited from

`UnionMap.repos_url`

***

### received\_events\_url?

```ts
received_events_url?: string;
```

#### Inherited from

`UnionMap.received_events_url`

***

### following\_url?

```ts
following_url?: string;
```

#### Inherited from

`UnionMap.following_url`

***

### gists\_url?

```ts
gists_url?: string;
```

#### Inherited from

`UnionMap.gists_url`

***

### starred\_url?

```ts
starred_url?: string;
```

#### Inherited from

`UnionMap.starred_url`

***

### public\_repos?

```ts
public_repos?: number;
```

#### Inherited from

`UnionMap.public_repos`

***

### public\_gists?

```ts
public_gists?: number;
```

#### Inherited from

`UnionMap.public_gists`

***

### followers?

```ts
followers?: number;
```

#### Inherited from

`UnionMap.followers`

***

### following?

```ts
following?: number;
```

#### Inherited from

`UnionMap.following`

***

### bio?

```ts
bio?: string | null;
```

#### Inherited from

`UnionMap.bio`

***

### email?

```ts
email?: string | null;
```

#### Inherited from

`UnionMap.email`

***

### location?

```ts
location?: string | null;
```

#### Inherited from

`UnionMap.location`

***

### site\_admin?

```ts
site_admin?: boolean;
```

#### Inherited from

`UnionMap.site_admin`

***

### hireable?

```ts
hireable?: boolean | null;
```

#### Inherited from

`UnionMap.hireable`

***

### blog?

```ts
blog?: string | null;
```

#### Inherited from

`UnionMap.blog`

***

### company?

```ts
company?: string | null;
```

#### Inherited from

`UnionMap.company`

***

### suspended\_at?

```ts
suspended_at?: string | null;
```

#### Inherited from

`UnionMap.suspended_at`

***

### user\_view\_type?

```ts
user_view_type?: string;
```

#### Inherited from

`UnionMap.user_view_type`
