const { SignUp, Login, createAdmin } = require('./auth.service')

// ----- API Controllers (for tests / JSON responses) -----
const SignUpAPIController = async (req, res) => {

    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ code: 400, message: 'Username and password are required' })
    }

    try {
        const result = await SignUp({ username, password })

        return res.status(result.code).json(result)
    } catch (err) {
        return res.status(500).json({ code: 500, message: err.message })
    }

}

const LoginAPIController = async (req, res) => {

    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ code: 400, message: 'Username and password are required' })
    }

    try {
        const result = await Login({ username, password })

        return res.status(result.code).json(result)
    } catch (err) {
        return res.status(500).json({ code: 500, message: err.message })
    }

}

const createAdminAPIController = async (req, res) => {

    const { username, password } = req.body
    const requester = req.user

    if (!requester || requester.usertype !== 'admin') {
        return res.status(403).json({ code: 403, message: 'Access denied. Admins only.' })
    }

    try {
        const result = await createAdmin({ username, password, requester })

        return res.status(result.code).json(result)
    } catch (err) {
        return res.status(500).json({ code: 500, message: err.message })
    }

}

// ----- Frontend Controllers (for rendering / redirects) -----
const SignUpController = async (req, res) => {

    const { username, password } = req.body

    if (!username || !password) {
        return res.render('signup', { title: 'Signup', error: 'Username and password are required' })
    }

    const result = await SignUp({ username, password })

    if (result.code !== 201) {
        return res.render('signup', { title: 'Signup', error: result.message })
    }

    // Set JWT as cookie
    res.cookie('token', result.data.token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000, 
        sameSite: 'lax'
    })

    res.redirect('/tasks/tasks')
}

const LoginController = async (req, res) => {

    const { username, password } = req.body

    if (!username || !password) {
        return res.render('login', { title: 'Login', error: 'Username and password are required' })
    }

    const result = await Login({ username, password })

    if (result.code !== 200) {
        return res.render('login', { title: 'Login', error: result.message })
    }

    res.cookie('token', result.data.token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000, 
        sameSite: 'lax'
    })

    res.redirect('/tasks/tasks')
}

const createAdminController = async (req, res) => {

    const { username, password } = req.body
    const requester = req.user

    if (!requester || requester.usertype !== 'admin') {
        return res.render('create-admin', { title: 'Create Admin', error: 'Access denied. Admins only.' })
    }

    const result = await createAdmin({ username, password, requester })

    if (result.code !== 201) {
        return res.render('create-admin', { title: 'Create Admin', error: result.message })
    }

    res.cookie('token', result.data.token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000,
        sameSite: 'lax'
    })

    res.render('create-admin', { title: 'Create Admin', success: 'Admin created successfully' })
}

module.exports = {
    SignUpAPIController,
    LoginAPIController,
    createAdminAPIController,
    SignUpController,
    LoginController,
    createAdminController
}
