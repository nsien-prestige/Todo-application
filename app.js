const express = require('express')
const dotenv = require('dotenv')
const AuthRouter = require('./auth/auth.routes')
const TaskRouter = require('./tasks/tasks.routes')
const errorHandler = require('./errorhandling')
const requestLogger = require('./configs/requestlogger')
const path = require('path')
const expressLayouts = require('express-ejs-layouts')
const methodOverride = require('method-override')
const cookieParser = require('cookie-parser')

const app = express()
dotenv.config()

// Middleware Body-parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))
app.use(cookieParser())

// Request Logger Middleware
app.use(requestLogger)

app.use(expressLayouts)
app.set('layout', 'layout')

// Views
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// API Routes
app.use('/api/auth', AuthRouter)
app.use('/api/tasks', TaskRouter)

// EJS Pages
app.use('/auth', AuthRouter)
app.use('/tasks', TaskRouter)

// Static files
app.use(express.static(path.join(__dirname, 'public')))

// Home Route
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' })
})

// Error Handling Middleware
app.use(errorHandler)

module.exports = app
