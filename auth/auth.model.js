const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const AuthSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    usertype: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    }
})  

// Hook to hash password before saving
AuthSchema.pre('save', async function(next) {
    const user = this;

    const hashedPassword =  await bcrypt.hash(user.password, 10)
    this.password = hashedPassword
    next();
})

AuthSchema.methods.isPasswordMatch = async function(password) {
    return await bcrypt.compare(password, this.password)
}

const AuthModel = mongoose.model('auth', AuthSchema);

module.exports = AuthModel;