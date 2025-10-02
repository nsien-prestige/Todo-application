const express = require('express')
const {
  SignUpAPIController,
  LoginAPIController,
  createAdminAPIController,
  SignUpController,
  LoginController,
  createAdminController
} = require('./auth.controller')
const { authenticateJWT } = require('./auth.middleware')

const AuthRouter = express.Router()

// ----- API Routes -----
AuthRouter.post('/signup', SignUpAPIController)
AuthRouter.post('/login', LoginAPIController)
AuthRouter.post('/create-admin', authenticateJWT, createAdminAPIController) 

// ----- Frontend form submissions -----
AuthRouter.post('/signup-form', SignUpController)
AuthRouter.post('/login-form', LoginController)
AuthRouter.post('/create-admin-form', authenticateJWT, createAdminController)

// ----- EJS Pages -----
AuthRouter.get('/signup', (req, res) => {
    res.render('signup', { title: 'Signup', error: null })
})

AuthRouter.get('/login', (req, res) => {
    res.render('login', { title: 'Login', error: null })
})

AuthRouter.get('/create-admin', (req, res) => {
    res.render('create-admin', { title: 'Create Admin', error: null, success: null })
})


module.exports = AuthRouter
