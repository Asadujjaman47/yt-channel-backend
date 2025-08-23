# YouTube Channel Backend

A simple Express.js API for managing YouTube channels, categories, and tags with full CRUD operations.

## Project Structure

```
src/
├── config/          # Environment configuration and validation
├── models/          # Mongoose models (Channel, Category, Tag)
├── routes/          # Express route handlers
├── middleware/      # Express middleware (empty for now)
├── validators/      # Request validation schemas (empty for now)
├── utils/           # Utility functions
├── db.ts           # Database connection and exports
├── logger.ts       # Pino logger configuration
└── index.ts        # Main application entry point
```

## Features

- **Full CRUD Operations**: Create, Read, Update, Delete for all resources
- **Channels**: Complete channel management with search, filtering, and pagination
- **Categories**: Category management with auto-slug generation
- **Tags**: Tag management for channels
- **Search**: Full-text search across channel names, categories, and tags
- **Filtering**: Filter by category and tags
- **Pagination**: Built-in pagination support
- **Validation**: Input validation with Zod schemas
- **Auto-slug Generation**: SEO-friendly URLs automatically generated

## API Endpoints

### Channels
- `GET /api/channels` - List channels with search and filtering
- `GET /api/channels/:id` - Get channel by ID
- `POST /api/channels` - Create a new channel
- `PUT /api/channels/:id` - Full update of a channel
- `PATCH /api/channels/:id` - Partial update of a channel
- `DELETE /api/channels/:id` - Delete a channel

### Categories
- `GET /api/categories` - List all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create a new category
- `PUT /api/categories/:id` - Full update of a category
- `PATCH /api/categories/:id` - Partial update of a category
- `DELETE /api/categories/:id` - Delete a category

### Tags
- `GET /api/tags` - List all tags
- `GET /api/tags/:id` - Get tag by ID
- `POST /api/tags` - Create a new tag
- `PUT /api/tags/:id` - Full update of a tag
- `PATCH /api/tags/:id` - Partial update of a tag
- `DELETE /api/tags/:id` - Delete a tag

### Health Check
- `GET /health` - Health check endpoint

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run CRUD tests
./test-crud.sh
```

## Environment Variables

Create a `.env` file in the project root:

```env
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://localhost:27017/yt_channel
MONGODB_DB_NAME=yt_channel
```

## API Documentation

For detailed API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## Example Usage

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

### Update Channel
```bash
curl -X PATCH http://localhost:4000/api/channels/CHANNEL_ID \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'
```

### Delete Channel
```bash
curl -X DELETE http://localhost:4000/api/channels/CHANNEL_ID
```

## Technologies Used

- **Node.js** with **TypeScript**
- **Express.js** for the web framework
- **Mongoose** for MongoDB ODM
- **Pino** for logging
- **Zod** for validation
- **Helmet** for security headers
- **CORS** for cross-origin requests

## CRUD Operations Summary

| Resource | Create | Read | Update | Delete |
|----------|--------|------|--------|--------|
| Channels | POST /channels | GET /channels, GET /channels/:id | PUT/PATCH /channels/:id | DELETE /channels/:id |
| Categories | POST /categories | GET /categories, GET /categories/:id | PUT/PATCH /categories/:id | DELETE /categories/:id |
| Tags | POST /tags | GET /tags, GET /tags/:id | PUT/PATCH /tags/:id | DELETE /tags/:id |

## Features

### Auto-slug Generation
- Slugs are automatically generated from names if not provided
- URL-friendly format (lowercase, hyphens instead of spaces)

### Search and Filtering
- Full-text search across multiple fields
- Category and tag filtering
- Support for multiple tag filters

### Pagination
- Built-in pagination with metadata
- Configurable page size (max 100 items)

### Validation
- Comprehensive input validation
- Proper error messages
- Unique constraint validation

### Error Handling
- Appropriate HTTP status codes
- Detailed error messages
- Graceful error handling
