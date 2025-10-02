const supertest = require('supertest')
const AuthService = require('../auth/auth.service.js')
const AuthModel = require('../auth/auth.model.js')
const mockDB = require('./mockdb.js')
const mongoose = require('mongoose')
const app = require('../app.js');


beforeAll(async () => {
  await mockDB.connect()
})

afterAll(async () => {
  await mockDB.closeDatabase()
})

beforeEach(async () => {
  await mockDB.clearDatabase()
})

describe('Auth routes should work as intended', () => {

  it('should fail successfully', async () => {

    const incompleteUser = {
      email: 'prestigensien45@gmail.com',
      password: ''
    }

    const res = await supertest(app)
      .post('/api/auth/signup')
      .send(incompleteUser)

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('message')

  })

  it('should signup a user successfully', async () => {
    const res = await supertest(app)
      .post('/api/auth/signup')
      .send({
        username: 'prestigensien',
        password: 'mypassword123'
      })

    expect(res.status).toBe(201)
    expect(res.body.message).toBe('User created successfully')
  })

  it('should login a user successfully', async () => {
    
    // First, signup the user
    await supertest(app)
      .post('/api/auth/signup')
      .send({
        username: 'prestigensien',
        password: 'mypassword123'
      })

    // Then, login the user
    const res = await supertest(app)
      .post('/api/auth/login')
      .send({
        username: 'prestigensien',
        password: 'mypassword123'
      })

    expect(res.status).toBe(200)
    expect(res.body.data).toHaveProperty('token')
    expect(res.body.data.token).not.toBeNull()
    expect(res.body.data).toHaveProperty('user')
    expect(res.body.message).toBe('Login successful')

  })

  it('should not login with wrong password', async () => {
    
    // First, signup the user
    await supertest(app)
      .post('/api/auth/signup')
      .send({
        username: 'prestigensien',
        password: 'mypassword123'
      })

    // Then, attempt to login with wrong password
    const res = await supertest(app)
      .post('/api/auth/login')
      .send({
        username: 'prestigensien',
        password: 'wrongpassword'
      })  

    expect(res.status).toBe(401)
    expect(res.body).toHaveProperty('message')
    expect(res.body.message).toBe('Invalid password')

  })

  it('should not allow a non-admin to create anothr admin', async () => {
    
    // First, signup a regular user
    const signupRes = await supertest(app)
      .post('/api/auth/signup')
      .send({
        username: 'regularuser',
        password: 'userpassword'
      })

    const userToken = signupRes.body.data.token;

    // Then, attempt to create an admin with the regular user's token
    const res = await supertest(app)
      .post('/api/auth/create-admin')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        username: 'newadmin',
        password: 'adminpassword'
      })

    expect(res.status).toBe(403)
    expect(res.body).toHaveProperty('message')
    expect(res.body.message).toBe('Access denied. Admins only.')
  })

})


