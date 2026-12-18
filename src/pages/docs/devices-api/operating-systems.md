---
title: Operating Systems
description: List operating systems, optionally by category
---

An operating system is the platform a device runs, such as Android, iOS, or Windows. Use an operating system ID in the `operating_system` field of a requirement.

Each category supports one or more operating systems. Filter by category to see only the operating systems that are valid for it.

## List operating systems

Retrieve all operating systems, optionally filtered by category.

**Endpoint:** `GET /operating_systems`

**Query Parameters:**

- `filter[category]` (string, optional) - Comma-separated category IDs. Returns operating systems supported by any of these categories
- `limit` (number, optional, default: **20**) - Number of records to return. Maximum: `1000`
- `offset` (number, optional, default: **0**) - Number of records to skip

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/operating_systems?filter[category]=2"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "pagination": {
    "total": 5,
    "limit": 20,
    "offset": 0
  },
  "operating_systems": [
    { "id": 1, "key": "android", "name": "Android" },
    { "id": 2, "key": "ios", "name": "iOS" },
    { "id": 7, "key": "windows-phone", "name": "Windows Phone" },
    { "id": 9, "key": "windows-mobile", "name": "Windows Mobile" },
    { "id": 33, "key": "harmonyos", "name": "HarmonyOS" }
  ]
}
```

{% /code %}

## Get operating system

Retrieve a specific operating system by ID.

**Endpoint:** `GET /operating_systems/{operating_system_id}`

**Parameters:**

- `operating_system_id` (number, required) - ID of the Operating system

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/operating_systems/2"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "operating_system": {
    "id": 2,
    "key": "ios",
    "name": "iOS"
  }
}
```

{% /code %}
