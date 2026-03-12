# Blog API

A simple RESTful Blog API built with Node.js and Express.js featuring JWT authentication and in-memory storage.

## Features

- ✅ CRUD operations for blog posts
- ✅ JWT authentication middleware
- ✅ Request validation
- ✅ Centralized error handling
- ✅ Simple logging
- ✅ In-memory storage (no database required)
- ✅ Postman collection included

## Project Structure

```
Blog-API/
├── server.js
├── package.json
├── .env.example
├── README.md
├── postman-collection.json
└── src/
    ├── controllers/
    │   └── postController.js
    ├── routes/
    │   └── postRoutes.js
    └── middleware/
        ├── auth.js
        └── errorHandler.js
```

## Installation

1. Clone the repository or download the files

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. (Optional) Edit `.env` file and change the JWT_SECRET to a secure random string

## Running the Server

Start the server:
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Health Check
- **GET** `/api/health` - Check if API is running (no auth required)

### Blog Posts
- **GET** `/api/posts` - Get all posts (no auth required)
- **POST** `/api/posts` - Create a new post (requires auth)
- **PUT** `/api/posts/:id` - Update a post (requires auth)
- **DELETE** `/api/posts/:id` - Delete a post (requires auth)

## Authentication

Protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```


## Notes

- This API uses in-memory storage. All data is lost when the server restarts.
- For production use, replace in-memory storage with a real database.
- Change the JWT_SECRET in production to a secure random string.
- The API includes one sample blog post by default.


