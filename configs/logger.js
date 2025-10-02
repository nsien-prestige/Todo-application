const winston = require('winston')

const logger = winston.createLogger({
    level: 'info', // default log level
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({ level, message, timestamp }) => {
            return `${timestamp} [${level.toUpperCase()}]: ${JSON.stringify(message)}`;
        })
    ),
    transports: [
        new winston.transports.Console(), // logs to console
        new winston.transports.File({ filename: 'logs/error.log', level: 'error' }), 
        new winston.transports.File({ filename: 'logs/combined.log' })
    ]
})

module.exports = logger
