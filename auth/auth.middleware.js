const jwt = require('../utils/jwt');

const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            code: 401,
            message: 'Access denied. No token provided.'
        })
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            code: 401,
            message: 'No token provided'
        })
    }

    try {
        const decoded = jwt.decode(token);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            code: 401,
            message: 'Invalid or expired token'
        })
    }
};

module.exports = authenticateJWT;