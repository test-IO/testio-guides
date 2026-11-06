---
title: Building Requirements
description: Define which devices, operating systems, and browsers to test on
---

Requirements define which devices testers use for a test. Each object in the `requirements` array is one requirement: a group of devices, such as iOS smartphones with Safari. Add several objects to test on several groups.

Requirements are used when you create [exploratory tests](/docs/api/exploratory-tests), [test case tests](/docs/api/test-case-tests), [bug report confirmations](/docs/api/bug-report-confirmations), and [bug fix confirmations](/docs/api/bug-fix-confirmations).

## Requirement fields

Every field is optional, and a field you leave out doesn't restrict the requirement. Each field takes IDs from the [Devices API](/docs/devices-api/overview). Pass a single value as `{ "id": 2 }` and a list as `[{ "id": 3 }, { "id": 4 }]`.

| Field                          | Type   | Description                          | Get IDs from                                                                                                 |
| ------------------------------ | ------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `category`                     | object | Device category, such as Smartphones | [List categories](/docs/devices-api/categories#list-categories)                                              |
| `operating_system`             | object | Operating system, such as iOS        | [List operating systems](/docs/devices-api/operating-systems#list-operating-systems)                         |
| `min_operating_system_version` | object | Lowest operating system version      | [List operating system versions](/docs/devices-api/operating-system-versions#list-operating-system-versions) |
| `max_operating_system_version` | object | Highest operating system version     | [List operating system versions](/docs/devices-api/operating-system-versions#list-operating-system-versions) |
| `browsers`                     | array  | Browsers to test in                  | [List browsers](/docs/devices-api/browsers#list-browsers)                                                    |
| `vendor`                       | object | Device manufacturer, such as Apple   | [List vendors](/docs/devices-api/vendors#list-vendors)                                                       |
| `devices`                      | array  | Specific device models               | [Search devices](/docs/devices-api/devices#search-devices)                                                   |

When you combine fields, keep them consistent with each other:

- Take `min_operating_system_version` and `max_operating_system_version` from the versions of the operating system you set in `operating_system`.
- Each browser has a separate ID for each operating system. Take `browsers` IDs from the browsers of the operating system you set in `operating_system`.

## Examples

The IDs below come from the live catalog. Look them up with the [Devices API](/docs/devices-api/overview) before using them, rather than hardcoding the values from this page.

Test on iOS smartphones running iOS 18.1 to 18.2, in Safari:

{% code language="json" showLineNumbers=true %}

```json
{
  "requirements": [
    {
      "category": { "id": 2 },
      "operating_system": { "id": 2 },
      "min_operating_system_version": { "id": 975 },
      "max_operating_system_version": { "id": 991 },
      "browsers": [{ "id": 3 }]
    }
  ]
}
```

{% /code %}

Test on specific models, iPhone 17 Pro and iPhone 17:

{% code language="json" showLineNumbers=true %}

```json
{
  "requirements": [
    {
      "category": { "id": 2 },
      "operating_system": { "id": 2 },
      "vendor": { "id": 5 },
      "devices": [{ "id": 3737 }, { "id": 3738 }]
    }
  ]
}
```

{% /code %}

Test on two groups, Windows computers with Chrome and Android smartphones:

{% code language="json" showLineNumbers=true %}

```json
{
  "requirements": [
    {
      "category": { "id": 1 },
      "operating_system": { "id": 6 },
      "browsers": [{ "id": 18 }]
    },
    {
      "category": { "id": 2 },
      "operating_system": { "id": 1 }
    }
  ]
}
```

{% /code %}
