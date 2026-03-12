// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const postRoutes = require('./src/routes/postRoutes');
const errorHandler = require('./src/middleware/errorHandler');

// Create Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Simple logging middleware - logs every request
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Welcome page at root with HTML
app.get('/', (req, res) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog API - Home</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            max-width: 800px;
            width: 100%;
            padding: 40px;
        }
        h1 { 
            color: #667eea;
            margin-bottom: 10px;
            font-size: 2.5em;
        }
        .version { 
            color: #999;
            font-size: 0.9em;
            margin-bottom: 30px;
        }
        .status {
            background: #10b981;
            color: white;
            padding: 10px 20px;
            border-radius: 50px;
            display: inline-block;
            margin-bottom: 30px;
            font-weight: bold;
        }
        h2 { 
            color: #333;
            margin: 30px 0 15px 0;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }
        .endpoint {
            background: #f8f9fa;
            padding: 15px;
            margin: 10px 0;
            border-radius: 10px;
            border-left: 4px solid #667eea;
        }
        .method {
            font-weight: bold;
            color: #667eea;
            font-family: 'Courier New', monospace;
        }
        .auth {
            color: #ef4444;
            font-size: 0.85em;
            margin-left: 10px;
        }
        .url {
            color: #059669;
            font-family: 'Courier New', monospace;
        }
        .description {
            color: #666;
            margin-top: 5px;
            font-size: 0.9em;
        }
        .link-box {
            background: #e0e7ff;
            padding: 20px;
            border-radius: 10px;
            margin-top: 30px;
        }
        .link-box a {
            color: #667eea;
            text-decoration: none;
            font-weight: bold;
            margin-right: 20px;
        }
        .link-box a:hover {
            text-decoration: underline;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            color: #999;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Blog API</h1>
        <div class="version">Version 1.0.0</div>
        <div class="status">✓ Server Running</div>

        <h2>📚 Available Endpoints</h2>

        <div class="endpoint">
            <div><span class="method">GET</span> <span class="url">/api/health</span></div>
            <div class="description">Check if the API is running</div>
        </div>

        <div class="endpoint">
            <div><span class="method">GET</span> <span class="url">/api/posts</span></div>
            <div class="description">Get all blog posts (public)</div>
        </div>

        <div class="endpoint">
            <div><span class="method">POST</span> <span class="url">/api/posts</span> <span class="auth">🔒 Auth Required</span></div>
            <div class="description">Create a new blog post</div>
        </div>

        <div class="endpoint">
            <div><span class="method">PUT</span> <span class="url">/api/posts/:id</span> <span class="auth">🔒 Auth Required</span></div>
            <div class="description">Update an existing blog post</div>
        </div>

        <div class="endpoint">
            <div><span class="method">DELETE</span> <span class="url">/api/posts/:id</span> <span class="auth">🔒 Auth Required</span></div>
            <div class="description">Delete a blog post</div>
        </div>

        <div class="link-box">
            <strong>Quick Links:</strong><br><br>
            <a href="/api/health" target="_blank">Health Check →</a>
            <a href="/api/posts" target="_blank">View All Posts →</a>
        </div>

        <div class="footer">
            📖 See README.md for full documentation and examples
        </div>
    </div>
</body>
</html>
  `;
  res.send(html);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Blog API is running',
    timestamp: new Date().toISOString()
  });
});

// Register post routes
app.use('/api/posts', postRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

// Get port from environment or use default
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
