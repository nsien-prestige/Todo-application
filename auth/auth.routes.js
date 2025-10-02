const express = require('express')
const AuthController = require('./auth.controller');
const authenticateJWT = require('./auth.middleware');

const AuthRouter = express.Router();

// Render pages

AuthRouter.get('/signup', (req, res) => res.render('signup', { title: 'Signup' }));
AuthRouter.get('/login', (req, res) => res.render('login', { title: 'Login' }));
AuthRouter.get('/create-admin', (req, res) => res.render('create-admin', { title: 'Create Admin' }));

// Handle Form Submissions

AuthRouter.post('/signup', AuthController.SignUpController);
AuthRouter.post('/login', AuthController.LoginController)
AuthRouter.post('/create-admin', authenticateJWT, AuthController.createAdminController)



module.exports = AuthRouter;