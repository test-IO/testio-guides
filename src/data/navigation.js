// Sorts links alphabetically, so new pages can be added in any order.
const sortByTitle = (links) => [...links].sort((a, b) => a.title.localeCompare(b.title))

// An item is either a page, with an `href`, or an expandable item, with `children` and no
// `href`. Clicking an expandable item only expands or collapses it; to give it a page of its
// own, add that page as its first child. It starts collapsed unless it contains the current
// page, or has `defaultExpanded: true`.
const navigation = [
  {
    title: "API Reference",
    links: [
      {
        title: "Customer API",
        children: [
          { title: "Overview", href: "/docs/api/overview" },
          { title: "Getting Started", href: "/docs/api/getting-started" },
          { title: "Authentication", href: "/docs/api/authentication" },
          { title: "Building Requirements", href: "/docs/api/requirements" },
          {
            title: "Resources",
            defaultExpanded: true,
            children: sortByTitle([
              { title: "Products", href: "/docs/api/products" },
              { title: "Sections", href: "/docs/api/sections" },
              { title: "Features", href: "/docs/api/features" },
              { title: "User Stories", href: "/docs/api/user-stories" },
              {
                title: "User Story Version Executions",
                href: "/docs/api/user-story-version-executions",
              },
              { title: "Test Environments", href: "/docs/api/test-environments" },
              { title: "Binary Apps", href: "/docs/api/binary-apps" },
              { title: "Exploratory Tests", href: "/docs/api/exploratory-tests" },
              { title: "Test Templates", href: "/docs/api/test-templates" },
              { title: "Bugs", href: "/docs/api/bugs" },
              { title: "Custom Bug Export Connections", href: "/docs/api/connections" },
              { title: "Bug Report Confirmations", href: "/docs/api/bug-report-confirmations" },
              { title: "Bug Fix Confirmations", href: "/docs/api/bug-fix-confirmations" },
              { title: "Access Claims", href: "/docs/api/access-claims" },
              { title: "Test Cases", href: "/docs/api/test-cases" },
              { title: "Test Case Tests", href: "/docs/api/test-case-tests" },
            ]),
          },
        ],
      },
      {
        title: "Devices API",
        children: [
          { title: "Overview", href: "/docs/devices-api/overview" },
          {
            title: "Resources",
            defaultExpanded: true,
            children: sortByTitle([
              { title: "Categories", href: "/docs/devices-api/categories" },
              { title: "Operating Systems", href: "/docs/devices-api/operating-systems" },
              {
                title: "Operating System Versions",
                href: "/docs/devices-api/operating-system-versions",
              },
              { title: "Browsers", href: "/docs/devices-api/browsers" },
              { title: "Vendors", href: "/docs/devices-api/vendors" },
              { title: "Devices", href: "/docs/devices-api/devices" },
            ]),
          },
        ],
      },
    ],
  },

  {
    title: "Jira Add-Ons",
    links: [
      {
        title: "Jira Cloud Add-On",
        children: [
          { title: "Overview", href: "/docs/jira_plugins/cloud" },
          { title: "Installation", href: "/docs/jira_cloud/installation" },
          { title: "Authentication", href: "/docs/jira_cloud/authentication" },
          {
            title: "Configuration",
            children: [
              { title: "Set Up Configuration", href: "/docs/jira_cloud/configuration" },
              {
                title: "Custom Field",
                href: "/docs/jira_cloud/custom_field",
              },
              { title: "Demo Bug", href: "/docs/jira_cloud/demo_bug" },
              {
                title: "Advanced Integration",
                href: "/docs/jira_cloud/advanced_integration",
              },
            ],
          },
          {
            title: "Test IO Bugs: Bug Triage",
            children: [
              { title: "Overview", href: "/docs/jira_cloud/test_io_bugs_triage" },
              { title: "Accept Test IO Bug", href: "/docs/jira_cloud/accept_bug" },
              {
                title: "Reject Test IO Bug",
                href: "/docs/jira_cloud/reject_bug",
              },
              {
                title: "Change Severity of Test IO Bug",
                href: "/docs/jira_cloud/change_severity",
              },
              {
                title: "Send a Request to Test IO Tester",
                href: "/docs/jira_cloud/send_request_to_tester",
              },
              {
                title: "Confirm Bug with an Experienced Tester",
                href: "/docs/jira_cloud/confirm_bug_with_tester",
              },
              { title: "Bug Reporductions", href: "/docs/jira_cloud/bug_reporductions" },
            ],
          },
          { title: "Test IO Bugs: All Bugs Page", href: "/docs/jira_cloud/all_bugs_page" },
          { title: "Copy and Share Bug Link", href: "/docs/jira_cloud/share_bug_link" },
          {
            title: "Exploratory Tests and Bug Types",
            href: "/docs/jira_cloud/test_bug_types",
          },
          {
            title: "Create New Exploratory Test",
            href: "/docs/jira_cloud/create_exploratory_test",
          },
          { title: "Bug Fix Confirmation", href: "/docs/jira_cloud/bug_fix_confirm" },
          { title: "User Stories Execution", href: "/docs/jira_cloud/user_stories" },
        ],
      },
      {
        title: "Jira Data Center",
        children: [
          { title: "Overview", href: "/docs/jira_plugins/server" },
          { title: "Installation", href: "/docs/jira_server/installation" },
          { title: "Connection", href: "/docs/jira_server/connection" },
          {
            title: "Configuration",
            children: [
              { title: "Set Up Configuration", href: "/docs/jira_server/configuration" },
              {
                title: "Custom Field",
                href: "/docs/jira_server/custom_field",
              },
              { title: "Demo Bug", href: "/docs/jira_server/demo_bug" },
              { title: "Custom Reports", href: "/docs/jira_server/custom_reports" },
              { title: "Comments", href: "/docs/jira_server/comments" },
              {
                title: "Advanced Integration",
                href: "/docs/jira_server/advanced_integration",
              },
            ],
          },
          { title: "Maintenance", href: "/docs/jira_server/maintenance" },
          {
            title: "Test IO Bugs: Received Bugs and All Bugs",
            children: [
              { title: "Overview", href: "/docs/jira_server/bugs_preview_modes" },
              { title: "Accept Test IO Bug", href: "/docs/jira_server/accept_bug" },
              { title: "Reject Test IO Bug", href: "/docs/jira_server/reject_bug" },
              {
                title: "Change Severity of Test IO Bug",
                href: "/docs/jira_server/change_severity",
              },
              {
                title: "Send a Request to Test IO Tester",
                href: "/docs/jira_server/send_request",
              },
              {
                title: "Confirm Bug with an Experienced Tester",
                href: "/docs/jira_server/confirm_bug",
              },
              {
                title: "Leave a Comment under Test IO Bug",
                href: "/docs/jira_server/leave_comment",
              },
              { title: "Bug Reporductions", href: "/docs/jira_server/bug_reporductions" },
            ],
          },
          { title: "Copy and Share Bug Link", href: "/docs/jira_server/share_bug_link" },
          { title: "Exploratory Tests and Bug Types", href: "/docs/jira_server/test_bug_types" },
          {
            title: "Create New Exploratory Test",
            href: "/docs/jira_server/create_exploratory_test",
          },
          { title: "Manage Exploratory Tests", href: "/docs/jira_server/manage_exploratory_tests" },
          { title: "Bug Fix Confirmation", href: "/docs/jira_server/bug_fix_confirm" },
          { title: "User Stories Execution", href: "/docs/jira_server/user_stories" },
        ],
      },
    ],
  },
  {
    title: "Notion Integration",
    links: [{ title: "Configure Notion as Bug Tracker", href: "/docs/integrations/notion" }],
  },
  {
    title: "Zapier App",
    links: [
      { title: "Release Notes", href: "/docs/zapier/release" },
      { title: "Getting Started", href: "/docs/zapier/getting_started" },
      { title: "Triggers", href: "/docs/zapier/triggers" },
      { title: "Actions and Searches", href: "/docs/zapier/actions" },
      { title: "Use Case 1: Export Test IO Bug to Notion", href: "/docs/zapier/use_case_1" },
      { title: "Use Case 2: Mark Bug as Fixed in Test IO", href: "/docs/zapier/use_case_2" },
      { title: "Use Case 3: Sync Jira Issue Status", href: "/docs/zapier/use_case_3" },
    ],
  },
]

export default navigation
