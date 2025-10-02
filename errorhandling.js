const logger = require('./configs/logger');

function errorHandler(err, req, res, next) {

    logger.error({
        status: err.status || 500,
        message: err.message,
        stack: err.stack
    });
    
    res.status(err.status || 500).json({
        code: err.status || 500,
        message: err.message || 'Internal Server Error'
    });
}

module.exports = errorHandler;
