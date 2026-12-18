---
title: Overview
pageTitle: Devices API Overview - Docs
description: Look up the device catalog IDs used in test requirements
---

The Devices API is a read-only catalog of the devices, operating systems, and browsers that Test IO testers can test on. Use it to look up the IDs you pass in [requirements](/docs/api/requirements) to the Customer API.

## Base URL

```
https://devices.test.io/api
```

The Devices API is a separate service from the [Customer API](/docs/api/overview). Its base URL is different, and it has no version in the path.

## Authentication

No authentication is required. You don't need to send your Customer API token.

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/categories"
```

{% /code %}

## Resources

| Resource                                                                 | What it contains                               | Used for requirement field                                     |
| ------------------------------------------------------------------------ | ---------------------------------------------- | -------------------------------------------------------------- |
| [Categories](/docs/devices-api/categories)                               | Device types, such as Computers or Smartphones | `category`                                                     |
| [Operating Systems](/docs/devices-api/operating-systems)                 | Operating systems, such as Android or iOS      | `operating_system`                                             |
| [Operating System Versions](/docs/devices-api/operating-system-versions) | Versions of each operating system              | `min_operating_system_version`, `max_operating_system_version` |
| [Browsers](/docs/devices-api/browsers)                                   | Browsers for each operating system             | `browsers`                                                     |
| [Vendors](/docs/devices-api/vendors)                                     | Device manufacturers, such as Apple or Samsung | `vendor`                                                       |
| [Devices](/docs/devices-api/devices)                                     | Specific device models, such as iPhone 17      | `devices`                                                      |

How these resources relate:

- Each category supports one or more operating systems. For example, both Smartphones and Tablets support iOS.
- Each operating system has its own versions and browsers.
- Each device belongs to exactly one category, one operating system, and one vendor.

## Responses

All responses are JSON. A single record is wrapped in an object named after the resource:

{% code language="json" showLineNumbers=true %}

```json
{
  "category": {
    "id": 2,
    "key": "smartphone",
    "name": "Smartphones"
  }
}
```

{% /code %}

A list is wrapped in the plural name and comes with a `pagination` object:

{% code language="json" showLineNumbers=true %}

```json
{
  "pagination": {
    "total": 7,
    "limit": 20,
    "offset": 0
  },
  "categories": [
    {
      "id": 1,
      "key": "computer",
      "name": "Computers"
    },
    {
      "id": 2,
      "key": "smartphone",
      "name": "Smartphones"
    }
  ]
}
```

{% /code %}

Categories, operating systems, and browsers also have a `key`, which is a readable identifier such as `smartphone`, `ios`, or `safari`. Requirements accept only IDs, so use the `key` to find the right record and then pass its `id`.

## Pagination

All list endpoints are paginated, except [Search devices](/docs/devices-api/devices#search-devices).

| Parameter | Type   | Default | Description                                  |
| --------- | ------ | ------- | -------------------------------------------- |
| `limit`   | number | `20`    | Number of records to return. Maximum: `1000` |
| `offset`  | number | `0`     | Number of records to skip                    |

A `limit` above `1000` is treated as `1000`. Use `pagination.total` to work out how many pages to fetch.

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/devices?limit=100&offset=200"
```

{% /code %}

## Filtering

List endpoints accept filters in the form `filter[<name>]=<id>`:

- To match any of several IDs, separate them with commas: `filter[vendor]=5,12`
- To narrow results further, combine filters. A record must match all of them: `filter[operating_system]=2&filter[category]=6`

| Endpoint                                                                                                     | Supported filters                        |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| [List operating systems](/docs/devices-api/operating-systems#list-operating-systems)                         | `category`                               |
| [List operating system versions](/docs/devices-api/operating-system-versions#list-operating-system-versions) | `operating_system`                       |
| [List browsers](/docs/devices-api/browsers#list-browsers)                                                    | `operating_system`                       |
| [List vendors](/docs/devices-api/vendors#list-vendors)                                                       | `operating_system`                       |
| [List devices](/docs/devices-api/devices#list-devices)                                                       | `category`, `operating_system`, `vendor` |
| [Search devices](/docs/devices-api/devices#search-devices)                                                   | `category`                               |

Filters take IDs only, not names or keys.

## Errors

Errors are returned as JSON with an `error` message.

| Status            | When                                                  | Example                                                 |
| ----------------- | ----------------------------------------------------- | ------------------------------------------------------- |
| `400 Bad Request` | A required parameter is missing or has the wrong type | `{"error": "q is missing"}`                             |
| `404 Not Found`   | No record exists with the given ID                    | `{"error": "Couldn't find Device with 'id'=999999999"}` |

## Example: build a requirement

This example builds a requirement for iOS smartphones. It targets iPhone 17 and iPhone 17 Pro on iOS 18.1 to 18.2, tested in Safari.

The IDs below come from the live catalog. Look them up yourself before using them, rather than hardcoding the values from this page.

**1. Find the category.** List the categories and pick Smartphones (`id: 2`):

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/categories"
```

{% /code %}

**2. Find the operating system.** List the operating systems for Smartphones and pick iOS (`id: 2`):

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/operating_systems?filter[category]=2"
```

{% /code %}

**3. Find the OS versions.** List the iOS versions and pick 18.1 (`id: 975`) as the minimum and 18.2 (`id: 991`) as the maximum:

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/operating_system_versions?filter[operating_system]=2&limit=1000"
```

{% /code %}

**4. Find the browser.** List the browsers for iOS and pick Safari (`id: 3`):

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/browsers?filter[operating_system]=2"
```

{% /code %}

**5. Find the devices.** Search for the models you want, limited to Smartphones. Pick iPhone 17 Pro (`id: 3737`) and iPhone 17 (`id: 3738`). Their vendor is Apple (`id: 5`):

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/devices/search?q=iphone%2017&filter[category]=2"
```

{% /code %}

**6. Use the IDs in your requirement.** Pass them in the `requirements` array of your Customer API request:

{% code language="json" showLineNumbers=true %}

```json
{
  "requirements": [
    {
      "category": { "id": 2 },
      "operating_system": { "id": 2 },
      "min_operating_system_version": { "id": 975 },
      "max_operating_system_version": { "id": 991 },
      "browsers": [{ "id": 3 }],
      "vendor": { "id": 5 },
      "devices": [{ "id": 3737 }, { "id": 3738 }]
    }
  ]
}
```

{% /code %}

Every field in a requirement is optional. Fill in only the fields you need. For example, a requirement with just `category` and `operating_system` targets any iOS smartphone.
