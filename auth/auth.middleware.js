const jwt = require('../utils/jwt')

const authenticateJWT = (req, res, next) => {
    let token = req.cookies?.token || req.headers.authorization?.split(' ')[1]

    if (!token) {
        if (req.originalUrl.startsWith('/api/')) {
            return res.status(401).json({
                code: 401,
                message: 'Access denied. No token provided.'
            })
            
        } else {
            return res.render('error', {
                title: 'Access Denied',
                message: 'Oops! You must be logged in to access this page.'
            })
        }
    }

    try {
        const decoded = jwt.decode(token)
        req.user = decoded

        next()

    } catch (error) {

        if (req.originalUrl.startsWith('/api/')) {
            return res.status(401).json({
                code: 401,
                message: 'Invalid or expired token'
            })

        } else {
            return res.render('error', {
                title: 'Access Denied',
                message: 'Your session has expired or the token is invalid. Please login again.'
            })

        }
    }
}

module.exports = { authenticateJWT }
