require('dotenv').config()
const AuthModel = require('./auth/auth.model')
const db = require('./configs/database')

const createFirstAdmin = async () => {
  try {
    await db.connectDB()

    const existingAdmin = await AuthModel.findOne({ usertype: 'admin' })
    if (existingAdmin) {
      console.log('An admin already exists:', existingAdmin.username)
      process.exit(0)
    }

    const admin = await AuthModel.create({
      username: 'prestige',
      password: 'bootstrappassword',
      usertype: 'admin'
    })

    console.log('First admin created successfully:', admin.username)
    process.exit(0)

  } catch (error) {
    console.error('Error creating admin:', error)
    process.exit(1)
  }
}

createFirstAdmin()

