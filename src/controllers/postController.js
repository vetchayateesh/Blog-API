// In-memory storage for blog posts (instead of a database)
let posts = [
  {
    id: 1,
    title: 'First Blog Post',
    content: 'This is the content of the first post.',
    author: 'Admin',
    createdAt: new Date().toISOString()
  }
];

// Counter for generating new post IDs
let nextId = 2;

// Get all posts
const getAllPosts = (req, res) => {
  console.log('Fetching all posts');
  res.status(200).json({
    success: true,
    count: posts.length,
    data: posts
  });
};

// Create a new post
const createPost = (req, res) => {
  const { title, content, author } = req.body;

  // Validate required fields
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: 'Title and content are required'
    });
  }

  // Create new post object
  const newPost = {
    id: nextId++,
    title: title,
    content: content,
    author: author || 'Anonymous',
    createdAt: new Date().toISOString()
  };

  // Add to posts array
  posts.push(newPost);

  console.log(`Created new post with ID: ${newPost.id}`);

  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: newPost
  });
};

// Update an existing post
const updatePost = (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, content, author } = req.body;

  // Find the post by ID
  const postIndex = posts.findIndex(post => post.id === postId);

  // Check if post exists
  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Post with ID ${postId} not found`
    });
  }

  // Update post fields if provided
  if (title) posts[postIndex].title = title;
  if (content) posts[postIndex].content = content;
  if (author) posts[postIndex].author = author;
  
  // Add updated timestamp
  posts[postIndex].updatedAt = new Date().toISOString();

  console.log(`Updated post with ID: ${postId}`);

  res.status(200).json({
    success: true,
    message: 'Post updated successfully',
    data: posts[postIndex]
  });
};

// Delete a post
const deletePost = (req, res) => {
  const postId = parseInt(req.params.id);

  // Find the post by ID
  const postIndex = posts.findIndex(post => post.id === postId);

  // Check if post exists
  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Post with ID ${postId} not found`
    });
  }

  // Remove post from array
  posts.splice(postIndex, 1);

  console.log(`Deleted post with ID: ${postId}`);

  res.status(200).json({
    success: true,
    message: 'Post deleted successfully'
  });
};

// Export all controller functions
module.exports = {
  getAllPosts,
  createPost,
  updatePost,
  deletePost
};
