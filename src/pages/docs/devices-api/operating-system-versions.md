---
title: Operating System Versions
description: List the versions of an operating system
---

Each operating system has its own list of versions. Use version IDs in the `min_operating_system_version` and `max_operating_system_version` fields of a requirement to set a version range.

Every version has a `position` that orders it among the other versions of the same operating system. A higher `position` means a newer version.

{% callout type="note" %}
Results are not sorted by `position`. Sort them on your side, and use `position` rather than `name` to compare versions: comparing names as text puts `17.10` before `17.9`.
{% /callout %}

## List operating system versions

Retrieve operating system versions, optionally filtered by operating system.

**Endpoint:** `GET /operating_system_versions`

**Query Parameters:**

- `filter[operating_system]` (string, optional) - Comma-separated operating system IDs. Returns versions of any of these operating systems
- `limit` (number, optional, default: **20**) - Number of records to return. Maximum: `1000`
- `offset` (number, optional, default: **0**) - Number of records to skip

> An operating system can have hundreds of versions. Pass a higher `limit`, or page through the results with `offset`, to get all of them.

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/operating_system_versions?filter[operating_system]=2&limit=1000"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "pagination": {
    "total": 271,
    "limit": 1000,
    "offset": 0
  },
  "operating_system_versions": [
    { "id": 975, "name": "18.1", "position": 280 },
    { "id": 991, "name": "18.2", "position": 282 },
    { "id": 1208, "name": "18.7.9", "position": 302 }
  ]
}
```

{% /code %}

## Get operating system version

Retrieve a specific operating system version by ID.

**Endpoint:** `GET /operating_system_versions/{operating_system_version_id}`

**Parameters:**

- `operating_system_version_id` (number, required) - ID of the Operating system version

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/operating_system_versions/975"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "operating_system_version": {
    "id": 975,
    "name": "18.1",
    "position": 280
  }
}
```

{% /code %}

**Response:** `400 Bad Request` (when `operating_system_version_id` is not a number)

{% code language="json" showLineNumbers=true %}

```json
{
  "error": "id is invalid"
}
```

{% /code %}
