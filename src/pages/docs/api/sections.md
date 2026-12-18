---
title: Sections
description: Create, update, archive, and unarchive the sections of a product
---

Sections split a product into parts that you test separately, for example the web shop and the iOS app of the same product. Each section has its own features, tests, and bugs, and can have its own product type and bug tracker connection.

> **Prerequisites**: You need a product before creating sections. See [Products](/docs/api/products) to get or create a product.

## How sections work

Every product starts without sections. It still has one hidden section, the default section, which holds all of the product's features, tests, and bugs. [Get product](/docs/api/products#get-product) returns its ID as `default_section_id`.

When you create the product's first section, the default section goes away. What happens to it depends on `keep_existing_data`:

| `keep_existing_data` | What happens to the default section                                                                                                                                                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `false` (default)    | It's renamed "Existing tests and bugs" and archived, together with its features, tests, and bugs. The new section starts with only the features you list in `feature_ids`. You can [unarchive](#unarchive-section) the old section later, and it then works like any other section. |
| `true`               | It becomes the new section: it takes the new title and settings, and keeps its ID, tests, and bugs. It keeps only the features you list in `feature_ids`.                                                                                                                           |

> **This can't be undone.** Once the first section is created, the product no longer has a default section (`default_section_id` is `null`), and there's no way to turn it back into a product without sections. You can add more sections, update them, and archive or unarchive them.

## Sections and features

- On a product **without sections**, new features go into the default section automatically.
- On a product **with sections**, every feature must belong to at least one section. Give `section_ids` when you [create a feature](/docs/api/features#create-feature). Only sections that aren't archived can be used.
- A feature can belong to more than one section.
- To change which features are in a section, send `feature_ids` to [Update section](#update-section), or send `section_ids` to [Update feature](/docs/api/features#update-feature).
- To list the features of one section, use [List features by section](/docs/api/features#list-features-by-section).

## Create section

Create a section in a product. If this is the product's first section, read [How sections work](#how-sections-work) first: the change can't be undone.

**Endpoint:** `POST /products/{product_id}/sections`

**Parameters:**

- `product_id` (number, required) - ID of the Product

**Request Body:**

- `section` (object, required) - Section object
  - `title` (string, required) - Name of the section, up to 255 characters. Can't be empty or contain only spaces.
  - `description` (string, optional) - Description of the section
  - `color` (string, optional) - Color of the section. Values: `blue`, `golden`, `green`, `orange`, `red`, `gray`. If left out, a color is picked automatically.
  - `product_type` (string, optional) - Type of product tested in this section. Values: `website`, `mobile_app_ios`, `mobile_app_android`, `mobile_app_windows`, `streaming_app`, `gaming`. Defaults to the product's type.
  - `feature_ids` (array[number], optional) - IDs of the features to put in the section
  - `connection_id` (number, optional) - ID of the bug tracker connection for the section's bugs. Defaults to the product's connection.
  - `keep_existing_data` (boolean, optional) - Only for the product's first section. If `true`, the default section becomes this section and keeps its tests and bugs; see [How sections work](#how-sections-work).

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X POST "https://api.test.io/customer/v2/products/1/sections" \
  -H "Authorization: Token YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "section": {
      "title": "iOS App",
      "description": "Our shop app for iPhone",
      "color": "green",
      "product_type": "mobile_app_ios",
      "feature_ids": [10, 11]
    }
  }'
```

{% /code %}

**Response:** `201 Created`

{% code language="json" showLineNumbers=true %}

```json
{
  "section": {
    "id": 3,
    "name": "iOS App",
    "archived": false,
    "connection": null,
    "test_templates": {
      "total": 20,
      "count": 0
    }
  }
}
```

{% /code %}

The response returns the title as `name`. `test_templates.count` is the number of test templates in the section, and `test_templates.total` is the maximum number of test templates (currently 20).

## Get section

Retrieve a section by ID.

**Endpoint:** `GET /products/{product_id}/sections/{section_id}`

**Parameters:**

- `product_id` (number, required) - ID of the Product
- `section_id` (number, required) - ID of the Section

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://api.test.io/customer/v2/products/1/sections/3" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "section": {
    "id": 3,
    "name": "iOS App",
    "archived": false,
    "connection": null,
    "test_templates": {
      "total": 20,
      "count": 2
    }
  }
}
```

{% /code %}

## Update section

Update a section. Send only the fields you want to change.

**Endpoint:** `PUT /products/{product_id}/sections/{section_id}`

**Parameters:**

- `product_id` (number, required) - ID of the Product
- `section_id` (number, required) - ID of the Section

**Request Body:**

- `section` (object, required) - Section object
  - `title` (string, optional) - Name of the section, up to 255 characters. Can't be empty or contain only spaces.
  - `description` (string, optional) - Description of the section
  - `color` (string, optional) - Color of the section. Values: `blue`, `golden`, `green`, `orange`, `red`, `gray`
  - `product_type` (string, optional) - Type of product tested in this section. Values: `website`, `mobile_app_ios`, `mobile_app_android`, `mobile_app_windows`, `streaming_app`, `gaming`
  - `feature_ids` (array[number], optional) - IDs of the features the section should have. They replace the section's current features, and an empty array removes them all. Leave it out to keep the current features.
  - `connection_id` (number, optional) - ID of the bug tracker connection for the section's bugs.

> If a scheduled test in this section uses a test template that has no features left after the update, the scheduled test is deleted.

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X PUT "https://api.test.io/customer/v2/products/1/sections/3" \
  -H "Authorization: Token YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "section": {
      "title": "iOS Shop App",
      "feature_ids": [10, 11, 12]
    }
  }'
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "section": {
    "id": 3,
    "name": "iOS Shop App",
    "archived": false,
    "connection": null,
    "test_templates": {
      "total": 20,
      "count": 2
    }
  }
}
```

{% /code %}

## Archive section

Archive a section. Archived sections are left out of the product's `sections` list, and they can't be chosen in `section_ids` when you create or update a feature.

**Endpoint:** `POST /products/{product_id}/sections/{section_id}/archive`

**Parameters:**

- `product_id` (number, required) - ID of the Product
- `section_id` (number, required) - ID of the Section

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X POST "https://api.test.io/customer/v2/products/1/sections/3/archive" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "section": {
    "id": 3,
    "name": "iOS Shop App",
    "archived": true,
    "connection": null,
    "test_templates": {
      "total": 20,
      "count": 2
    }
  }
}
```

{% /code %}

## Unarchive section

Make an archived section active again.

**Endpoint:** `POST /products/{product_id}/sections/{section_id}/unarchive`

**Parameters:**

- `product_id` (number, required) - ID of the Product
- `section_id` (number, required) - ID of the Section

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X POST "https://api.test.io/customer/v2/products/1/sections/3/unarchive" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "section": {
    "id": 3,
    "name": "iOS Shop App",
    "archived": false,
    "connection": null,
    "test_templates": {
      "total": 20,
      "count": 2
    }
  }
}
```

{% /code %}
