---
title: Browsers
description: List browsers, optionally by operating system
---

A browser is a web browser that runs on a specific operating system. Use browser IDs in the `browsers` field of a requirement.

The same browser has a separate record, with its own ID, for each operating system. Filter by the operating system in your requirement to get the right IDs.

## List browsers

Retrieve all browsers, optionally filtered by operating system.

**Endpoint:** `GET /browsers`

**Query Parameters:**

- `filter[operating_system]` (string, optional) - Comma-separated operating system IDs. Returns browsers for any of these operating systems
- `limit` (number, optional, default: **20**) - Number of records to return. Maximum: `1000`
- `offset` (number, optional, default: **0**) - Number of records to skip

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/browsers?filter[operating_system]=2"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "pagination": {
    "total": 7,
    "limit": 20,
    "offset": 0
  },
  "browsers": [
    { "id": 1, "key": "chrome", "name": "Chrome" },
    { "id": 2, "key": "firefox", "name": "Firefox" },
    { "id": 3, "key": "safari", "name": "Safari" },
    { "id": 4, "key": "opera-mini", "name": "Opera Mini" },
    { "id": 9, "key": "opera-coast", "name": "Opera Coast" },
    { "id": 56, "key": "brave", "name": "Brave" },
    { "id": 46, "key": "edge-chromium", "name": "Edge" }
  ]
}
```

{% /code %}

## Get browser

Retrieve a specific browser by ID.

**Endpoint:** `GET /browsers/{browser_id}`

**Parameters:**

- `browser_id` (number, required) - ID of the Browser

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/browsers/3"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "browser": {
    "id": 3,
    "key": "safari",
    "name": "Safari"
  }
}
```

{% /code %}
