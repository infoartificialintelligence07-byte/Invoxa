// auth.js

const jwt = require('jsonwebtoken');

// Middleware to authenticate JWT tokens
const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Bearer <token>
    
    if (!token) return res.sendStatus(401); // Unauthorized
    
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) return res.sendStatus(403); // Forbidden
        req.user = user; // Attach user information to request object
        next(); // Proceed to the next middleware or route handler
    });
};

module.exports = authenticateToken;