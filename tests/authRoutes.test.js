const supertest = require('supertest')
const app = require('../app')
const mockDB = require('./mockdb')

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
  
  const username = 'testuser'

  it('should fail successfully when username/password missing', async () => {

    const incompleteUser = { username: '' }

    const res = await supertest(app)
      .post('/api/auth/signup')
      .send(incompleteUser)

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('message')

  }, 30000)

  it('should signup a user successfully', async () => {

    const res = await supertest(app)
      .post('/api/auth/signup')
      .send({ username, password: 'password123' })

    expect(res.status).toBe(201)
    expect(res.body.message).toBe('User created successfully')

  }, 30000)

  it('should login a user successfully', async () => {

    await supertest(app)
      .post('/api/auth/signup')
      .send({ username, password: 'password123' })

    const res = await supertest(app)
      .post('/api/auth/login')
      .send({ username, password: 'password123' })

    expect(res.status).toBe(200)
    expect(res.body.data).toHaveProperty('token')
    expect(res.body.data.token).not.toBeNull()
    expect(res.body.data).toHaveProperty('user')

  }, 30000)

  it('should not login with wrong password', async () => {

    await supertest(app)
      .post('/api/auth/signup')
      .send({ username, password: 'password123' })

    const res = await supertest(app)
      .post('/api/auth/login')
      .send({ username, password: 'wrongpassword' })

    expect(res.status).toBe(401)
    expect(res.body).toHaveProperty('message')
    expect(res.body.message).toBe('Invalid password')

  }, 30000)

  it('should not allow a non-admin to create another admin', async () => {
    // Signup regular user
    await supertest(app)
      .post('/api/auth/signup')
      .send({ username: 'regularuser', password: 'password123' })

    const userToken = (await supertest(app)
      .post('/api/auth/login')
      .send({ username: 'regularuser', password: 'password123' }))
      .body.data.token

    const res = await supertest(app)
      .post('/api/auth/create-admin')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ username: 'newadmin', password: 'password123' })

    expect(res.status).toBe(403)
    expect(res.body).toHaveProperty('message')
    expect(res.body.message).toBe('Access denied. Admins only.')

  }, 30000)
})
