const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');

// GET /api/posts - Get all posts (no authentication required)
router.get('/', postController.getAllPosts);

// POST /api/posts - Create a new post (requires authentication)
router.post('/', auth, postController.createPost);

// PUT /api/posts/:id - Update a post (requires authentication)
router.put('/:id', auth, postController.updatePost);

// DELETE /api/posts/:id - Delete a post (requires authentication)
router.delete('/:id', auth, postController.deletePost);

module.exports = router;
