---
title: Categories
description: List device categories
---

A category is a type of device, such as Computers, Smartphones, or Tablets. Use a category ID in the `category` field of a requirement.

## List categories

Retrieve all device categories.

**Endpoint:** `GET /categories`

**Query Parameters:**

- `limit` (number, optional, default: **20**) - Number of records to return. Maximum: `1000`
- `offset` (number, optional, default: **0**) - Number of records to skip

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/categories"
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
  "categories": [
    { "id": 1, "key": "computer", "name": "Computers" },
    { "id": 2, "key": "smartphone", "name": "Smartphones" },
    { "id": 3, "key": "wearable", "name": "Wearables" },
    { "id": 4, "key": "console", "name": "Consoles" },
    { "id": 5, "key": "smart-tv", "name": "Smart TVs" },
    { "id": 6, "key": "tablet", "name": "Tablets" },
    { "id": 7, "key": "streaming", "name": "Streaming" }
  ]
}
```

{% /code %}

## Get category

Retrieve a specific category by ID.

**Endpoint:** `GET /categories/{category_id}`

**Parameters:**

- `category_id` (number, required) - ID of the Category

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://devices.test.io/api/categories/2"
```

{% /code %}

**Response:** `200 OK`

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
