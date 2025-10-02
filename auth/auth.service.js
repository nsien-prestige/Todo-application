const AuthModel = require('./auth.model');
const JWT = require('../utils/jwt');

const SignUp = async ({ username, password }) => {
    const userExists = await AuthModel.findOne({ username: username.toLowerCase() })

    if (userExists) {
        return{
            code: 400,
            message: 'User already exists'
        }
    }

    if (!username || !password) {
        return {
            code: 400,
            message: 'Username and password are required'
        }
    }

    const newUser = await AuthModel.create({ 
        username: username.toLowerCase(),
        password,
        usertype: 'user', 
    })

    const token = JWT.encode({ // <--- Users are authenticated immediately after signup
        id: newUser._id,
        username: newUser.username,
        usertype: newUser.usertype
    })


    return {
        code: 201,
        message: 'User created successfully',
        data: {
            user: {
                id: newUser._id,
                username: newUser.username,
                usertype: newUser.usertype
            },
            token
        }
    }
}

const createAdmin = async ({ username, password, requester }) => {

    if (requester.usertype !== 'admin') { // <--- Only admins can create other admins
        return {
            code: 403,
            message: 'Access denied. Admins only.'
        }
    }

    if (!username || !password) {
        return {
            code: 400,
            message: 'Username and password are required'
        }
    }

    const newAdmin = await AuthModel.create({ 
        username: username.toLowerCase(),
        password,
        usertype: 'admin',
    })

    const token = JWT.encode({ 
        id: newUser._id,
        username: newUser.username,
        usertype: newUser.usertype
    })

    return {
        code: 201,
        message: 'Admin created successfully',
        data: {
            admin: {
                id: newAdmin._id,
                username: newAdmin.username,
                usertype: newAdmin.usertype
            },
            token
        }
    }
}


const Login = async ({ username, password }) => {
    const userExists = await AuthModel.findOne({ username: username.toLowerCase() })

    if (!userExists) {
        return {
            code: 404,
            message: 'Username not found! Signup to continue'
        }
    }

    // password verification
    const isPasswordValid = await userExists.isPasswordMatch(password);
    
    if (!isPasswordValid) {
        return {
            code: 401,
            message: 'Invalid password'
        }
    }

    const token = JWT.encode({
        id: userExists._id,
        username: userExists.username,
        usertype: userExists.usertype
    })

    return {
        code: 200,
        message: 'Login successful',
        data: {
            user: {
                id: userExists._id,
                username: userExists.username,
                usertype: userExists.usertype
            } , 
            token
        }
    }
}

const getAllUsers = async (requester) => {

    if (requester.usertype !== 'admin') { 
        return {
            code: 403,
            message: 'Only admins can view all users'
        }
    }

    return {
        code: 200,
        message: 'Users retrieved successfully',
        data: await AuthModel.find({}, '-password') 
    }
}

const deleteUser = async (username, requester) => {

    if (requester.usertype !== 'admin') { 
        return {
            code: 403,
            message: 'Only admins can view all users'
        }
    }

    const userToDelete = await AuthModel.findOne({ username: username.toLowerCase() });

    if (!userToDelete) {
        return {
            code: 404,
            message: 'User not found'
        }
    }

    await AuthModel.deleteOne({ _id: userToDelete._id })

    return {
        code: 200,
        message: 'User deleted successfully',
        data: {
            id: userToDelete._id,
            username: userToDelete.username,
            usertype: userToDelete.usertype
        }
    }
}

module.exports = { 
    SignUp,
    createAdmin,
    Login,
    getAllUsers,
    deleteUser,
};