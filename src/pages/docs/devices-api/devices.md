---
title: Devices
description: List, search, and retrieve device models
---

A device is a specific model, such as iPhone 17 or Galaxy S25. Use device IDs in the `devices` field of a requirement.

Each device belongs to one category, one operating system, and one vendor, and these are included in the response.

## Search devices

Search devices by name. This is the easiest way to find the ID of a specific model.

**Endpoint:** `GET /devices/search`

**Query Parameters:**

- `q` (string, **required**) - Search text. It is matched against device, vendor, category, and operating system names. Each word is matched separately, and a result only needs to match one of them, so `iphone 17` also returns other iPhones. Partial words match too: `gal` matches `Galaxy`
- `filter[category]` (string, optional) - Comma-separated category IDs. Returns only devices in any of these categories
- `limit` (number, optional) - Maximum number of results. If you leave it out, all matches are returned

Search results are not paginated: the response has no `pagination` object, and `offset` is ignored.

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/devices/search?q=iphone%2017&filter[category]=2&limit=3"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "devices": [
    {
      "id": 3736,
      "name": "iPhone 17 Pro Max",
      "category": { "id": 2, "key": "smartphone", "name": "Smartphones" },
      "operating_system": { "id": 2, "key": "ios", "name": "iOS" },
      "vendor": { "id": 5, "name": "Apple" }
    },
    {
      "id": 3737,
      "name": "iPhone 17 Pro",
      "category": { "id": 2, "key": "smartphone", "name": "Smartphones" },
      "operating_system": { "id": 2, "key": "ios", "name": "iOS" },
      "vendor": { "id": 5, "name": "Apple" }
    },
    {
      "id": 3738,
      "name": "iPhone 17",
      "category": { "id": 2, "key": "smartphone", "name": "Smartphones" },
      "operating_system": { "id": 2, "key": "ios", "name": "iOS" },
      "vendor": { "id": 5, "name": "Apple" }
    }
  ]
}
```

{% /code %}

**Response:** `400 Bad Request` (when `q` is missing)

{% code language="json" showLineNumbers=true %}

```json
{
  "error": "q is missing"
}
```

{% /code %}

If `q` is empty (`q=`), the response is `200 OK` with an empty `devices` array.

## List devices

Retrieve all devices, optionally filtered by category, operating system, and vendor.

**Endpoint:** `GET /devices`

**Query Parameters:**

- `filter[category]` (string, optional) - Comma-separated category IDs
- `filter[operating_system]` (string, optional) - Comma-separated operating system IDs
- `filter[vendor]` (string, optional) - Comma-separated vendor IDs
- `limit` (number, optional, default: **20**) - Number of records to return. Maximum: `1000`
- `offset` (number, optional, default: **0**) - Number of records to skip

When you combine filters, a device must match all of them.

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/devices?filter[category]=6&filter[operating_system]=2&limit=2"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "pagination": {
    "total": 48,
    "limit": 2,
    "offset": 0
  },
  "devices": [
    {
      "id": 174,
      "name": "iPad 1",
      "category": { "id": 6, "key": "tablet", "name": "Tablets" },
      "operating_system": { "id": 2, "key": "ios", "name": "iOS" },
      "vendor": { "id": 5, "name": "Apple" }
    },
    {
      "id": 175,
      "name": "iPad 2",
      "category": { "id": 6, "key": "tablet", "name": "Tablets" },
      "operating_system": { "id": 2, "key": "ios", "name": "iOS" },
      "vendor": { "id": 5, "name": "Apple" }
    }
  ]
}
```

{% /code %}

## Get device

Retrieve a specific device by ID.

**Endpoint:** `GET /devices/{device_id}`

**Parameters:**

- `device_id` (number, required) - ID of the Device

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/devices/3738"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "device": {
    "id": 3738,
    "name": "iPhone 17",
    "category": { "id": 2, "key": "smartphone", "name": "Smartphones" },
    "operating_system": { "id": 2, "key": "ios", "name": "iOS" },
    "vendor": { "id": 5, "name": "Apple" }
  }
}
```

{% /code %}

**Response:** `404 Not Found`

{% code language="json" showLineNumbers=true %}

```json
{
  "error": "Couldn't find Device with 'id'=999999999"
}
```

{% /code %}
