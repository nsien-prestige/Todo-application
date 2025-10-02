const { SignUp, Login, createAdmin } = require('./auth.service')

const SignUpController =  async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            code: 400,
            message: 'Username and password are required'
        })
    }

    const result = await SignUp({
        username: username,
        password: password
    })

    return res.status(result.code).json(result)
}

const createAdminController =  async (req, res) => {
    const { username, password } = req.body;
    const requester = req.user; 

    if (requester.usertype !== 'admin') {
        return res.status(403).json({
            code: 403,
            message: 'Access denied. Admins only.'
        })
    }

    const result = await createAdmin({
        username: username, 
        password: password, 
        requester
    })

    return res.status(result.code).json(result)
}

const LoginController =  async (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({
            code: 400,
            message: 'Username and password are required'
        })
    }

    const result = await Login({
        username: username, 
        password: password
    })

    return res.status(result.code).json(result)
}

module.exports = {
    SignUpController,
    LoginController,
    createAdminController,
}