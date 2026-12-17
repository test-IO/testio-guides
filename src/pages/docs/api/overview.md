---
title: Overview
pageTitle: Customer API Overview - Docs
description: Introduction to the Customer API V2
---

Test IO REST API for customers. It provides access and basic operations for certain resources in the customer interface.

## Base URL

All API requests should be made to:

```
https://api.test.io/customer/v2/
```

## Authentication

All API requests require an API token for authentication. The token can be retrieved from the `Integrations` → `API` section of the test IO account.

Include the token in the HTTP Authorization header using the following format:

```
Authorization: Token YOUR_API_TOKEN
```

For detailed authentication information, see the [Authentication](/docs/api/authentication) page.

> **New to the API?** Start with the [Getting Started](/docs/api/getting-started) guide to learn how to setup, run a test, and fetch bugs.

## Resources

| Resource                                                                 | Description                                                                                 |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| [Access Claims](/docs/api/access-claims)                                 | Test accounts that let testers log in to password-protected pages during a test             |
| [Binary Apps](/docs/api/binary-apps)                                     | Mobile app files, such as `.ipa` or `.apk`, that testers install for a test                 |
| [Bug Fix Confirmations](/docs/api/bug-fix-confirmations)                 | Ask testers to verify that bugs are fixed, for up to 50 bugs in one call                    |
| [Bug Report Confirmations](/docs/api/bug-report-confirmations)           | Ask testers for more details about the bugs they reported                                   |
| [Bugs](/docs/api/bugs)                                                   | Bugs that testers report. Search them, accept or reject them, and mark them as fixed        |
| [Custom Bug Export Connections](/docs/api/connections)                   | Send exported bugs to your own HTTPS endpoint, to connect any bug tracker                   |
| [Exploratory Tests](/docs/api/exploratory-tests)                         | Tests in which testers explore your product and report bugs. Create, launch, and rerun them |
| [Features](/docs/api/features)                                           | Areas of your product to test, with instructions on how to find them                        |
| [Products](/docs/api/products)                                           | The websites and apps you test                                                              |
| [Sections](/docs/api/sections)                                           | Parts of a product that you test separately, each with its own features, tests, and bugs    |
| [Test Case Tests](/docs/api/test-case-tests)                             | Tests in which testers run your test cases                                                  |
| [Test Cases](/docs/api/test-cases)                                       | Step-by-step checks for testers to follow. Create them in bulk                              |
| [Test Environments](/docs/api/test-environments)                         | Where testers access your product: a URL or an app, plus any login details                  |
| [Test Templates](/docs/api/test-templates)                               | Saved test setups to reuse when you create a test                                           |
| [User Stories](/docs/api/user-stories)                                   | Expected behavior, from a user's point of view, that testers confirm                        |
| [User Story Version Executions](/docs/api/user-story-version-executions) | Results of testers checking your user stories, such as passed, failed, or blocked           |

To choose the devices, operating systems, and browsers for a test or confirmation, see [Building Requirements](/docs/api/requirements).

## Response Format

All responses are returned in JSON format. The API uses standard HTTP status codes to indicate success or failure of requests.

## Error Handling

When an error occurs, the API will return an appropriate HTTP status code along with an error message in the response body.
