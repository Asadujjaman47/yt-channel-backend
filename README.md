# YouTube Channel Backend

A simple Express.js API for managing YouTube channels, categories, and tags.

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

- **Channels**: CRUD operations with search, filtering, and pagination
- **Categories**: Simple category management
- **Tags**: Tag management for channels
- **Search**: Full-text search across channel names, categories, and tags
- **Filtering**: Filter by category and tags
- **Pagination**: Built-in pagination support

## API Endpoints

- `GET /api/channels` - List channels with search and filtering
- `POST /api/channels` - Create a new channel
- `GET /api/categories` - List all categories
- `POST /api/categories` - Create a new category
- `GET /api/tags` - List all tags
- `POST /api/tags` - Create a new tag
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
```

## Environment Variables

Create a `.env` file in the project root:

```env
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://localhost:27017/yt_channel
MONGODB_DB_NAME=yt_channel
```

## Technologies Used

- **Node.js** with **TypeScript**
- **Express.js** for the web framework
- **Mongoose** for MongoDB ODM
- **Pino** for logging
- **Zod** for validation
- **Helmet** for security headers
- **CORS** for cross-origin requests
