const supertest = require('supertest')
const app = require('../app')
const mockDB = require('./mockdb')

let token = ''

beforeAll(async () => {
  await mockDB.connect()

  // Signup and login to get token
  await supertest(app)
    .post('/api/auth/signup')
    .send({ username: 'taskuser', password: 'password123' })

  const loginRes = await supertest(app)
    .post('/api/auth/login')
    .send({ username: 'taskuser', password: 'password123' })

  token = loginRes.body.data.token
}, 30000)

afterAll(async () => {
  await mockDB.closeDatabase()
})

beforeEach(async () => {
  await mockDB.clearDatabase()
})

describe('Task Routes should work as intended', () => {

  it('should create a task successfully', async () => {

    const res = await supertest(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Test Task', description: 'Testing tasks' })

    expect(res.status).toBe(201)
    expect(res.body.data.newTask.title).toBe('Test Task')

  }, 30000)

  it('should return all tasks successfully', async () => {

    await supertest(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Task1', description: 'desc1' })

    const res = await supertest(app)
      .get('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .timeout(10000)

    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)

  }, 30000)

  it('should update a task successfully', async () => {

    const createRes = await supertest(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Task to Update' })

    const taskId = createRes.body.data.newTask._id

    const res = await supertest(app)
      .put(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'completed' })

    expect(res.status).toBe(200)
    expect(res.body.data.task.status).toBe('completed')

  }, 30000)

  it('should delete a task successfully', async () => {

    const createRes = await supertest(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Task to Delete' })

    const taskId = createRes.body.data.newTask._id

    const res = await supertest(app)
      .delete(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${token}`)
      .timeout(10000)

    expect(res.status).toBe(200)

  }, 30000)
})
