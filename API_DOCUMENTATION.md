# YouTube Channel Backend API Documentation

## Overview
This API provides full CRUD (Create, Read, Update, Delete) operations for managing YouTube channels, categories, and tags.

## Base URL
```
http://localhost:4000/api
```

## Authentication
Currently, no authentication is required for API endpoints.

## Response Format
All responses are in JSON format with appropriate HTTP status codes.

## Endpoints

### Health Check
- **GET** `/health`
- **Description**: Check if the API is running
- **Response**: `{"status": "ok"}`

---

## Channels API

### Get All Channels
- **GET** `/channels`
- **Description**: Retrieve all channels with search, filtering, and pagination
- **Query Parameters**:
  - `q` (string): Search query for name, category, or tags
  - `category` (string): Filter by category
  - `tags` (string|array): Filter by tags (comma-separated or multiple parameters)
  - `page` (number): Page number (default: 1)
  - `limit` (number): Items per page (default: 20, max: 100)
- **Response**:
```json
{
  "items": [...],
  "meta": {
    "total": 2719,
    "page": 1,
    "limit": 20,
    "totalPages": 136,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Get Channel by ID
- **GET** `/channels/:id`
- **Description**: Retrieve a specific channel by its ID
- **Response**: Channel object or 404 if not found

### Create Channel
- **POST** `/channels`
- **Description**: Create a new channel
- **Request Body**:
```json
{
  "name": "Channel Name",
  "slug": "optional-slug",
  "description": "Channel description",
  "category": "Category Name",
  "tags": "tag1, tag2, tag3",
  "url": "https://www.youtube.com/@channelname"
}
```
- **Response**: Created channel object (201 status)

### Update Channel (Full Update)
- **PUT** `/channels/:id`
- **Description**: Replace entire channel data
- **Request Body**: Same as POST (all fields required)
- **Response**: Updated channel object

### Update Channel (Partial Update)
- **PATCH** `/channels/:id`
- **Description**: Update specific fields of a channel
- **Request Body**: Any combination of fields (all optional)
- **Response**: Updated channel object

### Delete Channel
- **DELETE** `/channels/:id`
- **Description**: Delete a channel
- **Response**: 204 No Content

---

## Categories API

### Get All Categories
- **GET** `/categories`
- **Description**: Retrieve all categories
- **Response**: Array of category objects

### Get Category by ID
- **GET** `/categories/:id`
- **Description**: Retrieve a specific category by its ID
- **Response**: Category object or 404 if not found

### Create Category
- **POST** `/categories`
- **Description**: Create a new category
- **Request Body**:
```json
{
  "name": "Category Name",
  "slug": "optional-slug",
  "description": "Category description"
}
```
- **Response**: Created category object (201 status)

### Update Category (Full Update)
- **PUT** `/categories/:id`
- **Description**: Replace entire category data
- **Request Body**: Same as POST (all fields required)
- **Response**: Updated category object

### Update Category (Partial Update)
- **PATCH** `/categories/:id`
- **Description**: Update specific fields of a category
- **Request Body**: Any combination of fields (all optional)
- **Response**: Updated category object

### Delete Category
- **DELETE** `/categories/:id`
- **Description**: Delete a category
- **Response**: 204 No Content

---

## Tags API

### Get All Tags
- **GET** `/tags`
- **Description**: Retrieve all tags
- **Response**: Array of tag objects

### Get Tag by ID
- **GET** `/tags/:id`
- **Description**: Retrieve a specific tag by its ID
- **Response**: Tag object or 404 if not found

### Create Tag
- **POST** `/tags`
- **Description**: Create a new tag
- **Request Body**:
```json
{
  "name": "Tag Name",
  "slug": "optional-slug"
}
```
- **Response**: Created tag object (201 status)

### Update Tag (Full Update)
- **PUT** `/tags/:id`
- **Description**: Replace entire tag data
- **Request Body**: Same as POST (all fields required)
- **Response**: Updated tag object

### Update Tag (Partial Update)
- **PATCH** `/tags/:id`
- **Description**: Update specific fields of a tag
- **Request Body**: Any combination of fields (all optional)
- **Response**: Updated tag object

### Delete Tag
- **DELETE** `/tags/:id`
- **Description**: Delete a tag
- **Response**: 204 No Content

---

## Data Models

### Channel
```json
{
  "_id": "ObjectId",
  "name": "string",
  "slug": "string",
  "description": "string",
  "category": "string",
  "tags": "string",
  "url": "string",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Category
```json
{
  "_id": "ObjectId",
  "name": "string",
  "slug": "string",
  "description": "string",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Tag
```json
{
  "_id": "ObjectId",
  "name": "string",
  "slug": "string",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Error Responses

### Validation Error (400)
```json
{
  "error": {
    "formErrors": [],
    "fieldErrors": {
      "name": ["String must contain at least 1 character(s)"],
      "url": ["Invalid url"]
    }
  }
}
```

### Not Found (404)
```json
{
  "error": "Channel not found"
}
```

### Conflict (409)
```json
{
  "error": "Slug already exists"
}
```

### Internal Server Error (500)
```json
{
  "error": "Internal Server Error"
}
```

---

## Examples

### Create a Channel
```bash
curl -X POST http://localhost:4000/api/channels \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Channel",
    "description": "Technology tutorials and reviews",
    "category": "Technology & Gadgets",
    "tags": "tech, tutorials, reviews",
    "url": "https://www.youtube.com/@techchannel"
  }'
```

### Search Channels
```bash
curl "http://localhost:4000/api/channels?q=tech&category=Technology&limit=10"
```

### Update Channel Description
```bash
curl -X PATCH http://localhost:4000/api/channels/CHANNEL_ID \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'
```

### Delete a Channel
```bash
curl -X DELETE http://localhost:4000/api/channels/CHANNEL_ID
```

---

## Features

### Auto-slug Generation
- If no slug is provided, one is automatically generated from the name
- Slugs are URL-friendly versions of names (lowercase, hyphens instead of spaces)

### Search and Filtering
- Full-text search across channel names, categories, and tags
- Filter by category or tags
- Support for multiple tag filters

### Pagination
- Built-in pagination with metadata
- Configurable page size (max 100 items per page)

### Validation
- Input validation using Zod schemas
- Proper error messages for invalid data
- Unique constraint validation for slugs

### Error Handling
- Comprehensive error handling with appropriate HTTP status codes
- Detailed error messages for debugging
