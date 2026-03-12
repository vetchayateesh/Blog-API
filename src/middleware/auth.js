const jwt = require('jsonwebtoken');

// Middleware to check if request has valid JWT token
const auth = (req, res, next) => {
  // Get token from Authorization header
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists
  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: 'No token provided. Access denied.'
    });
  }

  // Extract token (format: "Bearer TOKEN")
  const token = authHeader.split(' ')[1];

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token format. Use: Bearer <token>'
    });
  }

  try {
    // Verify token with secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Attach user info to request object
    req.user = decoded;
    
    console.log(`Authenticated user: ${decoded.username || decoded.id}`);
    
    // Continue to next middleware or route handler
    next();
  } catch (error) {
    // Token is invalid or expired
    console.log('Authentication failed: Invalid token');
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = auth;
