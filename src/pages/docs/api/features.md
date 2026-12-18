---
title: Features
description: List, create, update, delete, and copy features
---

Manage features for your products.

> **Prerequisites**: You need a product before creating features. See [Products](/docs/api/products) to get or create a product. Features are used when creating exploratory tests (see [Exploratory Tests](/docs/api/exploratory-tests)).

## What are Features?

Features represent distinct areas or capabilities of your product that you want to test. Each feature describes a specific part of your application, along with instructions on how to find it and optional user stories that define expected behavior.

Examples of Features:

- **Login Page** - The authentication screen where users enter their credentials
- **Shopping Cart** - The area where users review and manage items before checkout
- **User Profile Settings** - The page where users update their personal information and preferences
- **Search Functionality** - The search bar and results page used to find products or content

Features are not executed standalone. They are always used within the scope of an [Exploratory Test](/docs/api/exploratory-tests). You can attach [User Stories](/docs/api/user-stories) to features to describe specific behaviors that testers should verify.

## Features and Sections

Features belong to a product and can optionally be organized into sections. Sections allow you to group related features together within a product. See [Sections](/docs/api/sections) to create and manage them.

- For products **without sections**, features are created directly under the product. Use `GET /products/{product_id}/features` to retrieve all features and `POST /features` to create new ones.
- For products **with sections**, features must be associated with one or more sections. When creating a feature, provide `section_ids` to assign it to specific sections. Use `GET /products/{product_id}/sections/{section_id}/features` to retrieve features scoped to a particular section, or use `GET /products/{product_id}/features` to retrieve all features across all sections.

## List features

Retrieve all features for a specific product. This endpoint returns the full list of features regardless of whether sections are enabled for the product.

**Endpoint:** `GET /products/{product_id}/features`

**Parameters:**

- `product_id` (number, required) - ID of the Product

**Query Parameters:**

| Parameter    | Type  | Required | Description                                                                                                                                                                        |
| ------------ | ----- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `includes[]` | array | No       | Optional associations to expand. Supported value: `user_stories`. When included, `user_stories` returns objects with `id`, `path`, `title`, `feature_id` instead of plain strings. |

> To retrieve features for a particular section (when sections are enabled for the product), use `GET /products/{product_id}/sections/{section_id}/features`. See [List features by section](#list-features-by-section) below.

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://api.test.io/customer/v2/products/1/features" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `200 OK`

By default, `user_stories` is an array of path strings:

{% code language="json" showLineNumbers=true %}

```json
{
  "features": [
    {
      "id": 1,
      "title": "Account Management",
      "description": "Manage your account information",
      "location": "Top right of the screen",
      "howtofind": "Top right of the screen",
      "target_idx": null,
      "user_stories": ["User story 1", "User story 2"]
    }
  ]
}
```

{% /code %}

**Example Request (with expanded user stories):**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://api.test.io/customer/v2/products/1/features?includes[]=user_stories" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `200 OK`

When `includes[]=user_stories` is passed, each user story is returned as an object:

{% code language="json" showLineNumbers=true %}

```json
{
  "features": [
    {
      "id": 1,
      "title": "Account Management",
      "description": "Manage your account information",
      "location": "Top right of the screen",
      "howtofind": "Top right of the screen",
      "target_idx": null,
      "user_stories": [
        {
          "id": 10,
          "path": "User story 1",
          "title": "User story 1",
          "feature_id": 1
        },
        {
          "id": 11,
          "path": "User story 2",
          "title": "User story 2",
          "feature_id": 1
        }
      ]
    }
  ]
}
```

{% /code %}

## List features by section

Retrieve all features for a specific section of a product. Use this endpoint for products that have sections enabled.

**Endpoint:** `GET /products/{product_id}/sections/{section_id}/features`

**Parameters:**

- `product_id` (number, required) - ID of the Product
- `section_id` (number, required) - ID of the Section

**Query Parameters:**

| Parameter    | Type  | Required | Description                                                                                                        |
| ------------ | ----- | -------- | ------------------------------------------------------------------------------------------------------------------ |
| `includes[]` | array | No       | Optional associations to expand. Supported value: `user_stories`. See [List features](#list-features) for details. |

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X GET "https://api.test.io/customer/v2/products/1/sections/2/features" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `200 OK`

{% code language="json" showLineNumbers=true %}

```json
{
  "features": [
    {
      "id": 1,
      "title": "Account Management",
      "description": "Manage your account information",
      "location": "Top right of the screen",
      "howtofind": "Top right of the screen",
      "target_idx": null,
      "user_stories": ["User story 1"]
    }
  ]
}
```

{% /code %}

## Create feature

Create a new feature.

**Endpoint:** `POST /features`

**Request Body:**

- `product_id` (number, required) - ID of the Product
- `section_ids` (array[number], optional) - Array of section IDs
- `feature` (object, required) - Feature object
  - `title` (string, required) - Feature title
  - `description` (string, required) - Feature description
  - `howtofind` (string, optional) - Instructions on how to find the feature
  - `target_idx` (string, optional) - Target index
  - `user_stories` (array[string], optional) - Array of user story descriptions
  - `use_markdown` (boolean, optional) - Whether to use markdown formatting

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X POST "https://api.test.io/customer/v2/features" \
  -H "Authorization: Token YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": 1,
    "section_ids": [1],
    "feature": {
      "title": "Account Management",
      "description": "Manage your account information",
      "howtofind": "Top right of the screen",
      "user_stories": ["User story 1"],
      "use_markdown": true
    }
  }'
```

{% /code %}

**Response:** `201 Created`

{% code language="json" showLineNumbers=true %}

```json
{
  "feature": {
    "id": 15,
    "title": "Account Management",
    "description": "Manage your account information",
    "location": "Top right of the screen",
    "howtofind": "Top right of the screen",
    "target_idx": null,
    "user_stories": ["User story 1"]
  }
}
```

{% /code %}

## Update feature

Updates the top-level fields of a feature. All fields are optional — only the fields you provide are updated.

**Endpoint:** `PUT /features/{feature_id}`

**Parameters:**

- `feature_id` (number, required) - ID of the Feature

All attributes must be provided inside the root object `feature`.

**Request Body:**

- `section_ids` (array[number], optional) - Array of section IDs to assign the feature to, replacing its current sections
- `feature` (object, optional) - Feature object
  - `title` (string, optional) - Feature title
  - `description` (string, optional) - Feature description
  - `howtofind` (string, optional) - Instructions on how to find the feature
  - `user_stories` (array[object], optional) - User stories to add, update, or remove
    - `id` (number, optional) - ID of an existing user story to update or remove. Omit to create a new user story.
    - `path` (string, optional) - User story description
    - `_destroy` (boolean, optional) - Set to `true` along with `id` to remove the user story

> `user_stories` in the response is always returned as expanded objects (`id`, `path`, `title`, `feature_id`) — there is no `includes[]=user_stories` toggle for this endpoint, unlike [List features](#list-features).

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X PUT "https://api.test.io/customer/v2/features/15" \
  -H "Authorization: Token YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "feature": {
      "title": "Account Management (updated)"
    }
  }'
```

{% /code %}

**Response:** `200 OK`

Returns the updated feature object, with `user_stories` expanded:

{% code language="json" showLineNumbers=true %}

```json
{
  "feature": {
    "id": 15,
    "title": "Account Management (updated)",
    "description": "Manage your account information",
    "location": "Top right of the screen",
    "howtofind": "Top right of the screen",
    "target_idx": null,
    "user_stories": [
      {
        "id": 10,
        "path": "User story 1",
        "title": "User story 1",
        "feature_id": 15
      }
    ]
  }
}
```

{% /code %}

**Example Request (managing user stories):**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X PUT "https://api.test.io/customer/v2/features/15" \
  -H "Authorization: Token YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "feature": {
      "user_stories": [
        { "path": "As a user I can reset my password" },
        { "id": 10, "path": "As a user I can log in (updated)" },
        { "id": 11, "_destroy": true }
      ]
    }
  }'
```

{% /code %}

**Response:** `200 OK`

## Delete feature

Deletes the specified feature.

**Endpoint:** `DELETE /features/{feature_id}`

**Parameters:**

- `feature_id` (number, required) - ID of the Feature

{% callout type="note" %}
If the feature is already in use by a test cycle, it is not permanently deleted — it is hidden instead so historical test results remain intact. Hidden features no longer appear in [List features](#list-features).
{% /callout %}

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X DELETE "https://api.test.io/customer/v2/features/15" \
  -H "Authorization: Token YOUR_API_TOKEN"
```

{% /code %}

**Response:** `204 No Content`

## Copy features

Copy all features (including their user stories) from one product to another. The features are duplicated into the destination product.

**Endpoint:** `PUT /products/{product_id}/features/copy`

**Parameters:**

- `product_id` (number, required) - ID of the source Product to copy features from
- `destination_product_id` (number, required) - ID of the destination Product to copy features to

**Query Parameters:**

| Parameter    | Type  | Required | Description                                                                                                        |
| ------------ | ----- | -------- | ------------------------------------------------------------------------------------------------------------------ |
| `includes[]` | array | No       | Optional associations to expand. Supported value: `user_stories`. See [List features](#list-features) for details. |

**Example Request:**

{% code language="bash" showLineNumbers=true %}

```bash
curl -X PUT "https://api.test.io/customer/v2/products/1/features/copy" \
  -H "Authorization: Token YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "destination_product_id": 2
  }'
```

{% /code %}

**Response:** `200 OK`

Returns the list of features in the destination product after copying.

{% code language="json" showLineNumbers=true %}

```json
{
  "features": [
    {
      "id": 30,
      "title": "Account Management",
      "description": "Manage your account information",
      "location": "Top right of the screen",
      "howtofind": "Top right of the screen",
      "target_idx": null,
      "user_stories": ["User story 1"]
    }
  ]
}
```

{% /code %}
