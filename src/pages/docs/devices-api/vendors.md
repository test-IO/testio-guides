---
title: Vendors
description: List device manufacturers, optionally by operating system
---

A vendor is a device manufacturer, such as Apple, Samsung, or Google. Use a vendor ID in the `vendor` field of a requirement.

## List vendors

Retrieve all vendors, optionally filtered by operating system.

**Endpoint:** `GET /vendors`

**Query Parameters:**

- `filter[operating_system]` (string, optional) - Comma-separated operating system IDs. Returns vendors that make at least one device running any of these operating systems
- `limit` (number, optional, default: **20**) - Number of records to return. Maximum: `1000`
- `offset` (number, optional, default: **0**) - Number of records to skip

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/vendors?filter[operating_system]=2"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "pagination": {
    "total": 1,
    "limit": 20,
    "offset": 0
  },
  "vendors": [{ "id": 5, "name": "Apple" }]
}
```

{% /code %}

## Get vendor

Retrieve a specific vendor by ID.

**Endpoint:** `GET /vendors/{vendor_id}`

**Parameters:**

- `vendor_id` (number, required) - ID of the Vendor

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/vendors/5"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "vendor": {
    "id": 5,
    "name": "Apple"
  }
}
```

{% /code %}
