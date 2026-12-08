[**typescript-action-template**](../../README.md)

***

[typescript-action-template](../../README.md) / [#toolkit](../README.md) / octokitRestSearch

# Function: octokitRestSearch()

```ts
function octokitRestSearch(
   endpoint, 
   opts, 
   octokit
): Promise<
  | {
  name: string;
  path: string;
  sha: string;
  url: string;
  git_url: string;
  html_url: string;
  repository: {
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
        secret_scanning_push_protection?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_non_provider_patterns?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_ai_detection?: {
           status?: "enabled" | "disabled";
        };
      }
        | null;
     custom_properties?: {
      [key: string]: unknown;
     };
  };
  score: number;
  file_size?: number;
  language?: string | null;
  last_modified_at?: string;
  line_numbers?: string[];
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
}[]
  | {
  url: string;
  sha: string;
  html_url: string;
  comments_url: string;
  commit: {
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
  author:   | {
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
  committer:   | {
     name?: string;
     email?: string;
     date?: string;
   }
     | null;
  parents: {
     url?: string;
     html_url?: string;
     sha?: string;
  }[];
  repository: {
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
        secret_scanning_push_protection?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_non_provider_patterns?: {
           status?: "enabled" | "disabled";
        };
        secret_scanning_ai_detection?: {
           status?: "enabled" | "disabled";
        };
      }
        | null;
     custom_properties?: {
      [key: string]: unknown;
     };
  };
  score: number;
  node_id: string;
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
}[]
  | {
  url: string;
  repository_url: string;
  labels_url: string;
  comments_url: string;
  events_url: string;
  html_url: string;
  id: number;
  node_id: string;
  number: number;
  title: string;
  locked: boolean;
  active_lock_reason?: string | null;
  assignees?:   | {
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
  user:   | {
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
  labels: {
     id?: number;
     node_id?: string;
     url?: string;
     name?: string;
     color?: string;
     default?: boolean;
     description?: string | null;
  }[];
  sub_issues_summary?: {
     total: number;
     completed: number;
     percent_completed: number;
  };
  issue_dependencies_summary?: {
     blocked_by: number;
     blocking: number;
     total_blocked_by: number;
     total_blocking: number;
  };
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
  state: string;
  state_reason?: string | null;
  assignee:   | {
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
  milestone:   | {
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
  comments: number;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
  pull_request?: {
     merged_at?: string | null;
     diff_url: string | null;
     html_url: string | null;
     patch_url: string | null;
     url: string | null;
  };
  body?: string;
  score: number;
  author_association:   | "COLLABORATOR"
     | "CONTRIBUTOR"
     | "FIRST_TIMER"
     | "FIRST_TIME_CONTRIBUTOR"
     | "MANNEQUIN"
     | "MEMBER"
     | "NONE"
     | "OWNER";
  draft?: boolean;
  repository?: {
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
  body_html?: string;
  body_text?: string;
  timeline_url?: string;
  type?:   | {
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
  performed_via_github_app?:   | {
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
}[]
  | {
  id: number;
  node_id: string;
  url: string;
  name: string;
  color: string;
  default: boolean;
  description: string | null;
  score: number;
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
}[]
  | {
  id: number;
  node_id: string;
  name: string;
  full_name: string;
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
     | null;
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  master_branch?: string;
  default_branch: string;
  score: number;
  forks_url: string;
  keys_url: string;
  collaborators_url: string;
  teams_url: string;
  hooks_url: string;
  issue_events_url: string;
  events_url: string;
  assignees_url: string;
  branches_url: string;
  tags_url: string;
  blobs_url: string;
  git_tags_url: string;
  git_refs_url: string;
  trees_url: string;
  statuses_url: string;
  languages_url: string;
  stargazers_url: string;
  contributors_url: string;
  subscribers_url: string;
  subscription_url: string;
  commits_url: string;
  git_commits_url: string;
  comments_url: string;
  issue_comment_url: string;
  contents_url: string;
  compare_url: string;
  merges_url: string;
  archive_url: string;
  downloads_url: string;
  issues_url: string;
  pulls_url: string;
  milestones_url: string;
  notifications_url: string;
  labels_url: string;
  releases_url: string;
  deployments_url: string;
  git_url: string;
  ssh_url: string;
  clone_url: string;
  svn_url: string;
  forks: number;
  open_issues: number;
  watchers: number;
  topics?: string[];
  mirror_url: string | null;
  has_issues: boolean;
  has_projects: boolean;
  has_pages: boolean;
  has_wiki: boolean;
  has_downloads: boolean;
  has_discussions?: boolean;
  archived: boolean;
  disabled: boolean;
  visibility?: string;
  license:   | {
     key: string;
     name: string;
     url: string | null;
     spdx_id: string | null;
     node_id: string;
     html_url?: string;
   }
     | null;
  permissions?: {
     admin: boolean;
     maintain?: boolean;
     push: boolean;
     triage?: boolean;
     pull: boolean;
  };
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
  temp_clone_token?: string;
  allow_merge_commit?: boolean;
  allow_squash_merge?: boolean;
  allow_rebase_merge?: boolean;
  allow_auto_merge?: boolean;
  delete_branch_on_merge?: boolean;
  allow_forking?: boolean;
  is_template?: boolean;
  web_commit_signoff_required?: boolean;
}[]
  | {
  name: string;
  display_name: string | null;
  short_description: string | null;
  description: string | null;
  created_by: string | null;
  released: string | null;
  created_at: string;
  updated_at: string;
  featured: boolean;
  curated: boolean;
  score: number;
  repository_count?: number | null;
  logo_url?: string | null;
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
  related?:   | {
     topic_relation?: {
        id?: number;
        name?: string;
        topic_id?: number;
        relation_type?: string;
     };
   }[]
     | null;
  aliases?:   | {
     topic_relation?: {
        id?: number;
        name?: string;
        topic_id?: number;
        relation_type?: string;
     };
   }[]
     | null;
}[]
  | {
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string | null;
  url: string;
  html_url: string;
  followers_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  received_events_url: string;
  type: string;
  score: number;
  following_url: string;
  gists_url: string;
  starred_url: string;
  events_url: string;
  public_repos?: number;
  public_gists?: number;
  followers?: number;
  following?: number;
  created_at?: string;
  updated_at?: string;
  name?: string | null;
  bio?: string | null;
  email?: string | null;
  location?: string | null;
  site_admin: boolean;
  hireable?: boolean | null;
  text_matches?: {
     object_url?: string;
     object_type?: string | null;
     property?: string;
     fragment?: string;
     matches?: {
        text?: ... | ...;
        indices?: ... | ...;
     }[];
  }[];
  blog?: string | null;
  company?: string | null;
  suspended_at?: string | null;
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

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `endpoint` | \| `"code"` \| `"commits"` \| `"issuesAndPullRequests"` \| `"labels"` \| `"repos"` \| `"topics"` \| `"users"` | The name of the search endpoint to use (e.g., 'issuesAndPullRequests'). |
| `opts` | \{ `q`: `string`; `sort?`: `"indexed"`; `order?`: `"desc"` \| `"asc"`; `per_page?`: `number`; `page?`: `number`; \} | The search query parameters used to find issues and pull requests. (e.g., `{ q: 'repo:owner/repo is:issue' }`) |
| `opts.q` | `string` | **Description** The query contains one or more search keywords and qualifiers. Qualifiers allow you to limit your search to specific areas of GitHub. The REST API supports the same qualifiers as the web interface for GitHub. To learn more about the format of the query, see [Constructing a search query](https://docs.github.com/rest/search/search#constructing-a-search-query). See "[Searching code](https://docs.github.com/search-github/searching-on-github/searching-code)" for a detailed list of qualifiers. |
| `opts.sort?` | `"indexed"` | **Deprecated** **Description** **This field is closing down.** Sorts the results of your query. Can only be `indexed`, which indicates how recently a file has been indexed by the GitHub search infrastructure. Default: [best match](https://docs.github.com/rest/search/search#ranking-search-results) |
| `opts.order?` | `"desc"` \| `"asc"` | **Deprecated** **Description** **This field is closing down.** Determines whether the first search result returned is the highest number of matches (`desc`) or lowest number of matches (`asc`). This parameter is ignored unless you provide `sort`. |
| `opts.per_page?` | `number` | - |
| `opts.page?` | `number` | - |
| `octokit` | `Octokit` & `Api` & \{ `paginate`: `PaginateInterface`; \} | The Octokit client instance used to interact with the GitHub REST API. |

## Returns

`Promise`\<
  \| \{
  `name`: `string`;
  `path`: `string`;
  `sha`: `string`;
  `url`: `string`;
  `git_url`: `string`;
  `html_url`: `string`;
  `repository`: \{
     `id`: `number`;
     `node_id`: `string`;
     `name`: `string`;
     `full_name`: `string`;
     `owner`: \{
        `name?`: `string` \| `null`;
        `email?`: `string` \| `null`;
        `login`: `string`;
        `id`: `number`;
        `node_id`: `string`;
        `avatar_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `url`: `string`;
        `html_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `organizations_url`: `string`;
        `repos_url`: `string`;
        `events_url`: `string`;
        `received_events_url`: `string`;
        `type`: `string`;
        `site_admin`: `boolean`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
     \};
     `private`: `boolean`;
     `html_url`: `string`;
     `description`: `string` \| `null`;
     `fork`: `boolean`;
     `url`: `string`;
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
     `downloads_url`: `string`;
     `events_url`: `string`;
     `forks_url`: `string`;
     `git_commits_url`: `string`;
     `git_refs_url`: `string`;
     `git_tags_url`: `string`;
     `git_url?`: `string`;
     `issue_comment_url`: `string`;
     `issue_events_url`: `string`;
     `issues_url`: `string`;
     `keys_url`: `string`;
     `labels_url`: `string`;
     `languages_url`: `string`;
     `merges_url`: `string`;
     `milestones_url`: `string`;
     `notifications_url`: `string`;
     `pulls_url`: `string`;
     `releases_url`: `string`;
     `ssh_url?`: `string`;
     `stargazers_url`: `string`;
     `statuses_url`: `string`;
     `subscribers_url`: `string`;
     `subscription_url`: `string`;
     `tags_url`: `string`;
     `teams_url`: `string`;
     `trees_url`: `string`;
     `clone_url?`: `string`;
     `mirror_url?`: `string` \| `null`;
     `hooks_url`: `string`;
     `svn_url?`: `string`;
     `homepage?`: `string` \| `null`;
     `language?`: `string` \| `null`;
     `forks_count?`: `number`;
     `stargazers_count?`: `number`;
     `watchers_count?`: `number`;
     `size?`: `number`;
     `default_branch?`: `string`;
     `open_issues_count?`: `number`;
     `is_template?`: `boolean`;
     `topics?`: `string`[];
     `has_issues?`: `boolean`;
     `has_projects?`: `boolean`;
     `has_wiki?`: `boolean`;
     `has_pages?`: `boolean`;
     `has_downloads?`: `boolean`;
     `has_discussions?`: `boolean`;
     `archived?`: `boolean`;
     `disabled?`: `boolean`;
     `visibility?`: `string`;
     `pushed_at?`: `string` \| `null`;
     `created_at?`: `string` \| `null`;
     `updated_at?`: `string` \| `null`;
     `permissions?`: \{
        `admin?`: `boolean`;
        `maintain?`: `boolean`;
        `push?`: `boolean`;
        `triage?`: `boolean`;
        `pull?`: `boolean`;
     \};
     `role_name?`: `string`;
     `temp_clone_token?`: `string`;
     `delete_branch_on_merge?`: `boolean`;
     `subscribers_count?`: `number`;
     `network_count?`: `number`;
     `code_of_conduct?`: \{
        `key`: `string`;
        `name`: `string`;
        `url`: `string`;
        `body?`: `string`;
        `html_url`: `string` \| `null`;
     \};
     `license?`:   \| \{
        `key?`: `string`;
        `name?`: `string`;
        `spdx_id?`: `string`;
        `url?`: `string`;
        `node_id?`: `string`;
      \}
        \| `null`;
     `forks?`: `number`;
     `open_issues?`: `number`;
     `watchers?`: `number`;
     `allow_forking?`: `boolean`;
     `web_commit_signoff_required?`: `boolean`;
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
        `secret_scanning_push_protection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_non_provider_patterns?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_ai_detection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
      \}
        \| `null`;
     `custom_properties?`: \{
      \[`key`: `string`\]: `unknown`;
     \};
  \};
  `score`: `number`;
  `file_size?`: `number`;
  `language?`: `string` \| `null`;
  `last_modified_at?`: `string`;
  `line_numbers?`: `string`[];
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
\}[]
  \| \{
  `url`: `string`;
  `sha`: `string`;
  `html_url`: `string`;
  `comments_url`: `string`;
  `commit`: \{
     `author`: \{
        `name`: `string`;
        `email`: `string`;
        `date`: `string`;
     \};
     `committer`:   \| \{
        `name?`: `string`;
        `email?`: `string`;
        `date?`: `string`;
      \}
        \| `null`;
     `comment_count`: `number`;
     `message`: `string`;
     `tree`: \{
        `sha`: `string`;
        `url`: `string`;
     \};
     `url`: `string`;
     `verification?`: \{
        `verified`: `boolean`;
        `reason`: `string`;
        `payload`: `string` \| `null`;
        `signature`: `string` \| `null`;
        `verified_at`: `string` \| `null`;
     \};
  \};
  `author`:   \| \{
     `name?`: `string` \| `null`;
     `email?`: `string` \| `null`;
     `login`: `string`;
     `id`: `number`;
     `node_id`: `string`;
     `avatar_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `url`: `string`;
     `html_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `organizations_url`: `string`;
     `repos_url`: `string`;
     `events_url`: `string`;
     `received_events_url`: `string`;
     `type`: `string`;
     `site_admin`: `boolean`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `committer`:   \| \{
     `name?`: `string`;
     `email?`: `string`;
     `date?`: `string`;
   \}
     \| `null`;
  `parents`: \{
     `url?`: `string`;
     `html_url?`: `string`;
     `sha?`: `string`;
  \}[];
  `repository`: \{
     `id`: `number`;
     `node_id`: `string`;
     `name`: `string`;
     `full_name`: `string`;
     `owner`: \{
        `name?`: `string` \| `null`;
        `email?`: `string` \| `null`;
        `login`: `string`;
        `id`: `number`;
        `node_id`: `string`;
        `avatar_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `url`: `string`;
        `html_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `organizations_url`: `string`;
        `repos_url`: `string`;
        `events_url`: `string`;
        `received_events_url`: `string`;
        `type`: `string`;
        `site_admin`: `boolean`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
     \};
     `private`: `boolean`;
     `html_url`: `string`;
     `description`: `string` \| `null`;
     `fork`: `boolean`;
     `url`: `string`;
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
     `downloads_url`: `string`;
     `events_url`: `string`;
     `forks_url`: `string`;
     `git_commits_url`: `string`;
     `git_refs_url`: `string`;
     `git_tags_url`: `string`;
     `git_url?`: `string`;
     `issue_comment_url`: `string`;
     `issue_events_url`: `string`;
     `issues_url`: `string`;
     `keys_url`: `string`;
     `labels_url`: `string`;
     `languages_url`: `string`;
     `merges_url`: `string`;
     `milestones_url`: `string`;
     `notifications_url`: `string`;
     `pulls_url`: `string`;
     `releases_url`: `string`;
     `ssh_url?`: `string`;
     `stargazers_url`: `string`;
     `statuses_url`: `string`;
     `subscribers_url`: `string`;
     `subscription_url`: `string`;
     `tags_url`: `string`;
     `teams_url`: `string`;
     `trees_url`: `string`;
     `clone_url?`: `string`;
     `mirror_url?`: `string` \| `null`;
     `hooks_url`: `string`;
     `svn_url?`: `string`;
     `homepage?`: `string` \| `null`;
     `language?`: `string` \| `null`;
     `forks_count?`: `number`;
     `stargazers_count?`: `number`;
     `watchers_count?`: `number`;
     `size?`: `number`;
     `default_branch?`: `string`;
     `open_issues_count?`: `number`;
     `is_template?`: `boolean`;
     `topics?`: `string`[];
     `has_issues?`: `boolean`;
     `has_projects?`: `boolean`;
     `has_wiki?`: `boolean`;
     `has_pages?`: `boolean`;
     `has_downloads?`: `boolean`;
     `has_discussions?`: `boolean`;
     `archived?`: `boolean`;
     `disabled?`: `boolean`;
     `visibility?`: `string`;
     `pushed_at?`: `string` \| `null`;
     `created_at?`: `string` \| `null`;
     `updated_at?`: `string` \| `null`;
     `permissions?`: \{
        `admin?`: `boolean`;
        `maintain?`: `boolean`;
        `push?`: `boolean`;
        `triage?`: `boolean`;
        `pull?`: `boolean`;
     \};
     `role_name?`: `string`;
     `temp_clone_token?`: `string`;
     `delete_branch_on_merge?`: `boolean`;
     `subscribers_count?`: `number`;
     `network_count?`: `number`;
     `code_of_conduct?`: \{
        `key`: `string`;
        `name`: `string`;
        `url`: `string`;
        `body?`: `string`;
        `html_url`: `string` \| `null`;
     \};
     `license?`:   \| \{
        `key?`: `string`;
        `name?`: `string`;
        `spdx_id?`: `string`;
        `url?`: `string`;
        `node_id?`: `string`;
      \}
        \| `null`;
     `forks?`: `number`;
     `open_issues?`: `number`;
     `watchers?`: `number`;
     `allow_forking?`: `boolean`;
     `web_commit_signoff_required?`: `boolean`;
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
        `secret_scanning_push_protection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_non_provider_patterns?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
        `secret_scanning_ai_detection?`: \{
           `status?`: `"enabled"` \| `"disabled"`;
        \};
      \}
        \| `null`;
     `custom_properties?`: \{
      \[`key`: `string`\]: `unknown`;
     \};
  \};
  `score`: `number`;
  `node_id`: `string`;
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
\}[]
  \| \{
  `url`: `string`;
  `repository_url`: `string`;
  `labels_url`: `string`;
  `comments_url`: `string`;
  `events_url`: `string`;
  `html_url`: `string`;
  `id`: `number`;
  `node_id`: `string`;
  `number`: `number`;
  `title`: `string`;
  `locked`: `boolean`;
  `active_lock_reason?`: `string` \| `null`;
  `assignees?`:   \| \{
     `name?`: `string` \| `null`;
     `email?`: `string` \| `null`;
     `login`: `string`;
     `id`: `number`;
     `node_id`: `string`;
     `avatar_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `url`: `string`;
     `html_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `organizations_url`: `string`;
     `repos_url`: `string`;
     `events_url`: `string`;
     `received_events_url`: `string`;
     `type`: `string`;
     `site_admin`: `boolean`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}[]
     \| `null`;
  `user`:   \| \{
     `name?`: `string` \| `null`;
     `email?`: `string` \| `null`;
     `login`: `string`;
     `id`: `number`;
     `node_id`: `string`;
     `avatar_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `url`: `string`;
     `html_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `organizations_url`: `string`;
     `repos_url`: `string`;
     `events_url`: `string`;
     `received_events_url`: `string`;
     `type`: `string`;
     `site_admin`: `boolean`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `labels`: \{
     `id?`: `number`;
     `node_id?`: `string`;
     `url?`: `string`;
     `name?`: `string`;
     `color?`: `string`;
     `default?`: `boolean`;
     `description?`: `string` \| `null`;
  \}[];
  `sub_issues_summary?`: \{
     `total`: `number`;
     `completed`: `number`;
     `percent_completed`: `number`;
  \};
  `issue_dependencies_summary?`: \{
     `blocked_by`: `number`;
     `blocking`: `number`;
     `total_blocked_by`: `number`;
     `total_blocking`: `number`;
  \};
  `issue_field_values?`: \{
     `issue_field_id`: `number`;
     `node_id`: `string`;
     `data_type`: `"number"` \| `"text"` \| `"single_select"` \| `"date"`;
     `value`: `string` \| `number` \| `null`;
     `single_select_option?`:   \| \{
        `id`: `number`;
        `name`: `string`;
        `color`: `string`;
      \}
        \| `null`;
  \}[];
  `state`: `string`;
  `state_reason?`: `string` \| `null`;
  `assignee`:   \| \{
     `name?`: `string` \| `null`;
     `email?`: `string` \| `null`;
     `login`: `string`;
     `id`: `number`;
     `node_id`: `string`;
     `avatar_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `url`: `string`;
     `html_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `organizations_url`: `string`;
     `repos_url`: `string`;
     `events_url`: `string`;
     `received_events_url`: `string`;
     `type`: `string`;
     `site_admin`: `boolean`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `milestone`:   \| \{
     `url`: `string`;
     `html_url`: `string`;
     `labels_url`: `string`;
     `id`: `number`;
     `node_id`: `string`;
     `number`: `number`;
     `state`: `"open"` \| `"closed"`;
     `title`: `string`;
     `description`: `string` \| `null`;
     `creator`:   \| \{
        `name?`: `string` \| `null`;
        `email?`: `string` \| `null`;
        `login`: `string`;
        `id`: `number`;
        `node_id`: `string`;
        `avatar_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `url`: `string`;
        `html_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `organizations_url`: `string`;
        `repos_url`: `string`;
        `events_url`: `string`;
        `received_events_url`: `string`;
        `type`: `string`;
        `site_admin`: `boolean`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
      \}
        \| `null`;
     `open_issues`: `number`;
     `closed_issues`: `number`;
     `created_at`: `string`;
     `updated_at`: `string`;
     `closed_at`: `string` \| `null`;
     `due_on`: `string` \| `null`;
   \}
     \| `null`;
  `comments`: `number`;
  `created_at`: `string`;
  `updated_at`: `string`;
  `closed_at`: `string` \| `null`;
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
  `pull_request?`: \{
     `merged_at?`: `string` \| `null`;
     `diff_url`: `string` \| `null`;
     `html_url`: `string` \| `null`;
     `patch_url`: `string` \| `null`;
     `url`: `string` \| `null`;
  \};
  `body?`: `string`;
  `score`: `number`;
  `author_association`:   \| `"COLLABORATOR"`
     \| `"CONTRIBUTOR"`
     \| `"FIRST_TIMER"`
     \| `"FIRST_TIME_CONTRIBUTOR"`
     \| `"MANNEQUIN"`
     \| `"MEMBER"`
     \| `"NONE"`
     \| `"OWNER"`;
  `draft?`: `boolean`;
  `repository?`: \{
     `id`: `number`;
     `node_id`: `string`;
     `name`: `string`;
     `full_name`: `string`;
     `license`:   \| \{
        `key`: `string`;
        `name`: `string`;
        `url`: `string` \| `null`;
        `spdx_id`: `string` \| `null`;
        `node_id`: `string`;
        `html_url?`: `string`;
      \}
        \| `null`;
     `forks`: `number`;
     `permissions?`: \{
        `admin`: `boolean`;
        `pull`: `boolean`;
        `triage?`: `boolean`;
        `push`: `boolean`;
        `maintain?`: `boolean`;
     \};
     `owner`: \{
        `name?`: `string` \| `null`;
        `email?`: `string` \| `null`;
        `login`: `string`;
        `id`: `number`;
        `node_id`: `string`;
        `avatar_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `url`: `string`;
        `html_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `organizations_url`: `string`;
        `repos_url`: `string`;
        `events_url`: `string`;
        `received_events_url`: `string`;
        `type`: `string`;
        `site_admin`: `boolean`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
     \};
     `private`: `boolean`;
     `html_url`: `string`;
     `description`: `string` \| `null`;
     `fork`: `boolean`;
     `url`: `string`;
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
     `downloads_url`: `string`;
     `events_url`: `string`;
     `forks_url`: `string`;
     `git_commits_url`: `string`;
     `git_refs_url`: `string`;
     `git_tags_url`: `string`;
     `git_url`: `string`;
     `issue_comment_url`: `string`;
     `issue_events_url`: `string`;
     `issues_url`: `string`;
     `keys_url`: `string`;
     `labels_url`: `string`;
     `languages_url`: `string`;
     `merges_url`: `string`;
     `milestones_url`: `string`;
     `notifications_url`: `string`;
     `pulls_url`: `string`;
     `releases_url`: `string`;
     `ssh_url`: `string`;
     `stargazers_url`: `string`;
     `statuses_url`: `string`;
     `subscribers_url`: `string`;
     `subscription_url`: `string`;
     `tags_url`: `string`;
     `teams_url`: `string`;
     `trees_url`: `string`;
     `clone_url`: `string`;
     `mirror_url`: `string` \| `null`;
     `hooks_url`: `string`;
     `svn_url`: `string`;
     `homepage`: `string` \| `null`;
     `language`: `string` \| `null`;
     `forks_count`: `number`;
     `stargazers_count`: `number`;
     `watchers_count`: `number`;
     `size`: `number`;
     `default_branch`: `string`;
     `open_issues_count`: `number`;
     `is_template?`: `boolean`;
     `topics?`: `string`[];
     `has_issues`: `boolean`;
     `has_projects`: `boolean`;
     `has_wiki`: `boolean`;
     `has_pages`: `boolean`;
     `has_downloads`: `boolean`;
     `has_discussions?`: `boolean`;
     `archived`: `boolean`;
     `disabled`: `boolean`;
     `visibility?`: `string`;
     `pushed_at`: `string` \| `null`;
     `created_at`: `string` \| `null`;
     `updated_at`: `string` \| `null`;
     `allow_rebase_merge?`: `boolean`;
     `temp_clone_token?`: `string`;
     `allow_squash_merge?`: `boolean`;
     `allow_auto_merge?`: `boolean`;
     `delete_branch_on_merge?`: `boolean`;
     `allow_update_branch?`: `boolean`;
     `use_squash_pr_title_as_default?`: `boolean`;
     `squash_merge_commit_title?`: `"PR_TITLE"` \| `"COMMIT_OR_PR_TITLE"`;
     `squash_merge_commit_message?`: `"PR_BODY"` \| `"COMMIT_MESSAGES"` \| `"BLANK"`;
     `merge_commit_title?`: `"PR_TITLE"` \| `"MERGE_MESSAGE"`;
     `merge_commit_message?`: `"PR_TITLE"` \| `"PR_BODY"` \| `"BLANK"`;
     `allow_merge_commit?`: `boolean`;
     `allow_forking?`: `boolean`;
     `web_commit_signoff_required?`: `boolean`;
     `open_issues`: `number`;
     `watchers`: `number`;
     `master_branch?`: `string`;
     `starred_at?`: `string`;
     `anonymous_access_enabled?`: `boolean`;
     `code_search_index_status?`: \{
        `lexical_search_ok?`: `boolean`;
        `lexical_commit_sha?`: `string`;
     \};
  \};
  `body_html?`: `string`;
  `body_text?`: `string`;
  `timeline_url?`: `string`;
  `type?`:   \| \{
     `id`: `number`;
     `node_id`: `string`;
     `name`: `string`;
     `description`: `string` \| `null`;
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
     `updated_at?`: `string`;
     `is_enabled?`: `boolean`;
   \}
     \| `null`;
  `performed_via_github_app?`:   \| \{
     `id`: `number`;
     `slug?`: `string`;
     `node_id`: `string`;
     `client_id?`: `string`;
     `owner`:   \| \{
        `name?`: `string` \| `null`;
        `email?`: `string` \| `null`;
        `login`: `string`;
        `id`: `number`;
        `node_id`: `string`;
        `avatar_url`: `string`;
        `gravatar_id`: `string` \| `null`;
        `url`: `string`;
        `html_url`: `string`;
        `followers_url`: `string`;
        `following_url`: `string`;
        `gists_url`: `string`;
        `starred_url`: `string`;
        `subscriptions_url`: `string`;
        `organizations_url`: `string`;
        `repos_url`: `string`;
        `events_url`: `string`;
        `received_events_url`: `string`;
        `type`: `string`;
        `site_admin`: `boolean`;
        `starred_at?`: `string`;
        `user_view_type?`: `string`;
      \}
        \| \{
        `description?`: `string` \| `null`;
        `html_url`: `string`;
        `website_url?`: `string` \| `null`;
        `id`: `number`;
        `node_id`: `string`;
        `name`: `string`;
        `slug`: `string`;
        `created_at`: `string` \| `null`;
        `updated_at`: `string` \| `null`;
        `avatar_url`: `string`;
      \};
     `name`: `string`;
     `description`: `string` \| `null`;
     `external_url`: `string`;
     `html_url`: `string`;
     `created_at`: `string`;
     `updated_at`: `string`;
     `permissions`: \{
      \[`key`: `string`\]: `string` \| `undefined`;
        `issues?`: `string`;
        `checks?`: `string`;
        `metadata?`: `string`;
        `contents?`: `string`;
        `deployments?`: `string`;
     \};
     `events`: `string`[];
     `installations_count?`: `number`;
   \}
     \| `null`;
  `reactions?`: \{
     `url`: `string`;
     `total_count`: `number`;
     `"+1"`: `number`;
     `"-1"`: `number`;
     `laugh`: `number`;
     `confused`: `number`;
     `heart`: `number`;
     `hooray`: `number`;
     `eyes`: `number`;
     `rocket`: `number`;
  \};
\}[]
  \| \{
  `id`: `number`;
  `node_id`: `string`;
  `url`: `string`;
  `name`: `string`;
  `color`: `string`;
  `default`: `boolean`;
  `description`: `string` \| `null`;
  `score`: `number`;
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
\}[]
  \| \{
  `id`: `number`;
  `node_id`: `string`;
  `name`: `string`;
  `full_name`: `string`;
  `owner`:   \| \{
     `name?`: `string` \| `null`;
     `email?`: `string` \| `null`;
     `login`: `string`;
     `id`: `number`;
     `node_id`: `string`;
     `avatar_url`: `string`;
     `gravatar_id`: `string` \| `null`;
     `url`: `string`;
     `html_url`: `string`;
     `followers_url`: `string`;
     `following_url`: `string`;
     `gists_url`: `string`;
     `starred_url`: `string`;
     `subscriptions_url`: `string`;
     `organizations_url`: `string`;
     `repos_url`: `string`;
     `events_url`: `string`;
     `received_events_url`: `string`;
     `type`: `string`;
     `site_admin`: `boolean`;
     `starred_at?`: `string`;
     `user_view_type?`: `string`;
   \}
     \| `null`;
  `private`: `boolean`;
  `html_url`: `string`;
  `description`: `string` \| `null`;
  `fork`: `boolean`;
  `url`: `string`;
  `created_at`: `string`;
  `updated_at`: `string`;
  `pushed_at`: `string`;
  `homepage`: `string` \| `null`;
  `size`: `number`;
  `stargazers_count`: `number`;
  `watchers_count`: `number`;
  `language`: `string` \| `null`;
  `forks_count`: `number`;
  `open_issues_count`: `number`;
  `master_branch?`: `string`;
  `default_branch`: `string`;
  `score`: `number`;
  `forks_url`: `string`;
  `keys_url`: `string`;
  `collaborators_url`: `string`;
  `teams_url`: `string`;
  `hooks_url`: `string`;
  `issue_events_url`: `string`;
  `events_url`: `string`;
  `assignees_url`: `string`;
  `branches_url`: `string`;
  `tags_url`: `string`;
  `blobs_url`: `string`;
  `git_tags_url`: `string`;
  `git_refs_url`: `string`;
  `trees_url`: `string`;
  `statuses_url`: `string`;
  `languages_url`: `string`;
  `stargazers_url`: `string`;
  `contributors_url`: `string`;
  `subscribers_url`: `string`;
  `subscription_url`: `string`;
  `commits_url`: `string`;
  `git_commits_url`: `string`;
  `comments_url`: `string`;
  `issue_comment_url`: `string`;
  `contents_url`: `string`;
  `compare_url`: `string`;
  `merges_url`: `string`;
  `archive_url`: `string`;
  `downloads_url`: `string`;
  `issues_url`: `string`;
  `pulls_url`: `string`;
  `milestones_url`: `string`;
  `notifications_url`: `string`;
  `labels_url`: `string`;
  `releases_url`: `string`;
  `deployments_url`: `string`;
  `git_url`: `string`;
  `ssh_url`: `string`;
  `clone_url`: `string`;
  `svn_url`: `string`;
  `forks`: `number`;
  `open_issues`: `number`;
  `watchers`: `number`;
  `topics?`: `string`[];
  `mirror_url`: `string` \| `null`;
  `has_issues`: `boolean`;
  `has_projects`: `boolean`;
  `has_pages`: `boolean`;
  `has_wiki`: `boolean`;
  `has_downloads`: `boolean`;
  `has_discussions?`: `boolean`;
  `archived`: `boolean`;
  `disabled`: `boolean`;
  `visibility?`: `string`;
  `license`:   \| \{
     `key`: `string`;
     `name`: `string`;
     `url`: `string` \| `null`;
     `spdx_id`: `string` \| `null`;
     `node_id`: `string`;
     `html_url?`: `string`;
   \}
     \| `null`;
  `permissions?`: \{
     `admin`: `boolean`;
     `maintain?`: `boolean`;
     `push`: `boolean`;
     `triage?`: `boolean`;
     `pull`: `boolean`;
  \};
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
  `temp_clone_token?`: `string`;
  `allow_merge_commit?`: `boolean`;
  `allow_squash_merge?`: `boolean`;
  `allow_rebase_merge?`: `boolean`;
  `allow_auto_merge?`: `boolean`;
  `delete_branch_on_merge?`: `boolean`;
  `allow_forking?`: `boolean`;
  `is_template?`: `boolean`;
  `web_commit_signoff_required?`: `boolean`;
\}[]
  \| \{
  `name`: `string`;
  `display_name`: `string` \| `null`;
  `short_description`: `string` \| `null`;
  `description`: `string` \| `null`;
  `created_by`: `string` \| `null`;
  `released`: `string` \| `null`;
  `created_at`: `string`;
  `updated_at`: `string`;
  `featured`: `boolean`;
  `curated`: `boolean`;
  `score`: `number`;
  `repository_count?`: `number` \| `null`;
  `logo_url?`: `string` \| `null`;
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
  `related?`:   \| \{
     `topic_relation?`: \{
        `id?`: `number`;
        `name?`: `string`;
        `topic_id?`: `number`;
        `relation_type?`: `string`;
     \};
   \}[]
     \| `null`;
  `aliases?`:   \| \{
     `topic_relation?`: \{
        `id?`: `number`;
        `name?`: `string`;
        `topic_id?`: `number`;
        `relation_type?`: `string`;
     \};
   \}[]
     \| `null`;
\}[]
  \| \{
  `login`: `string`;
  `id`: `number`;
  `node_id`: `string`;
  `avatar_url`: `string`;
  `gravatar_id`: `string` \| `null`;
  `url`: `string`;
  `html_url`: `string`;
  `followers_url`: `string`;
  `subscriptions_url`: `string`;
  `organizations_url`: `string`;
  `repos_url`: `string`;
  `received_events_url`: `string`;
  `type`: `string`;
  `score`: `number`;
  `following_url`: `string`;
  `gists_url`: `string`;
  `starred_url`: `string`;
  `events_url`: `string`;
  `public_repos?`: `number`;
  `public_gists?`: `number`;
  `followers?`: `number`;
  `following?`: `number`;
  `created_at?`: `string`;
  `updated_at?`: `string`;
  `name?`: `string` \| `null`;
  `bio?`: `string` \| `null`;
  `email?`: `string` \| `null`;
  `location?`: `string` \| `null`;
  `site_admin`: `boolean`;
  `hireable?`: `boolean` \| `null`;
  `text_matches?`: \{
     `object_url?`: `string`;
     `object_type?`: `string` \| `null`;
     `property?`: `string`;
     `fragment?`: `string`;
     `matches?`: \{
        `text?`: ... \| ...;
        `indices?`: ... \| ...;
     \}[];
  \}[];
  `blog?`: `string` \| `null`;
  `company?`: `string` \| `null`;
  `suspended_at?`: `string` \| `null`;
  `user_view_type?`: `string`;
\}[]\>

A promise that resolves to an array of search result items matching the query.

## Remarks

**See also:** https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10
