const express = require('express')
const dotenv = require('dotenv')
const AuthRouter = require('./auth/auth.routes')
const TaskRouter = require('./tasks/tasks.routes')
const errorHandler = require('./errorhandling')
const requestLogger = require('./configs/requestlogger')
const path = require('path')


const app = express();
dotenv.config();

// Middleware Body-parser
app.use(express.json());

// Request Logger Middleware
app.use(requestLogger);

// Routes
app.use('/api/auth', AuthRouter);
app.use('/api/tasks', TaskRouter);

//Views
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

//Static files
app.use(express.static(path.join(__dirname, 'public')))

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to the Home API!');
})

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;