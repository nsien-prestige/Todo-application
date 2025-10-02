const supertest = require('supertest');
const app = require('../app');
const mockDB = require('./mockdb');
const AuthModel = require('../auth/auth.model');
const TaskModel = require('../tasks/tasks.model');
const JWT = require('jsonwebtoken');


beforeAll(async () => {
  await mockDB.connect();
})

afterAll(async () => {
  await mockDB.closeDatabase();
})

beforeEach(async () => {
  await mockDB.clearDatabase();
})

const signupAndGetToken = async (username = 'testuser') => {

    const res = await supertest(app)
        .post('/api/auth/signup')
        .send({ username, password: 'password123' })

    return res.body.data.token;
}



describe('Task Routes should work as intended', () => {

    it('should create a task successfully', async () => {
        
        const token = await signupAndGetToken()

        const res = await supertest(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Test Task',
                description: 'This is a test task'
            })
        
        expect(res.status).toBe(201)
        expect(res.body).toHaveProperty('message', 'Task created successfully')
        expect(res.body.result.data.newTask).toHaveProperty('title', 'Test Task')
        expect(res.body.result.data.newTask).toHaveProperty('description', 'This is a test task')

    }, 30000)

    it('should return all tasks successfully', async () => {
        
        const token = await signupAndGetToken()

        const tasks = [
            { title: 'Task 1', description: 'This is task 1' },
            { title: 'Task 2', description: 'This is task 2' },
            { title: 'Task 3', description: 'This is task 3' },
        ]

        for (task of tasks){
            await supertest(app)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${token}`)
                .send(task)
        }

        const res = await supertest(app)
            .get('/api/tasks')
            .set('Authorization', `Bearer ${token}`)
            .query({ page: 1, limit: 10 })
        
        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty('data')

        expect(res.body.data[0]).toHaveProperty('title', 'Task 3')
        expect(res.body.data[1]).toHaveProperty('title', 'Task 2')
        expect(res.body.data[2]).toHaveProperty('title', 'Task 1')

        expect(res.body.data[0]).toHaveProperty('description', 'This is task 3')
        expect(res.body.data[1]).toHaveProperty('description', 'This is task 2')
        expect(res.body.data[2]).toHaveProperty('description', 'This is task 1')

        expect(res.body.pagination).toHaveProperty('totalTasks', tasks.length)

    }, 30000)

    it('should update a task successfully', async () => {
        const token = await signupAndGetToken()

        const task = { title: 'Task to be updated', description: 'This task will be updated' }

        const createRes = await supertest(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${token}`)
            .send(task)

        const taskId = createRes.body.result.data.newTask._id
        
        const updateRes = await supertest(app)
            .patch(`/api/tasks/${taskId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'completed' })

        expect(updateRes.status).toBe(200)
        expect(updateRes.body).toHaveProperty('message', 'Task updated successfully')
        expect(updateRes.body.data.task).toHaveProperty('status', 'completed')  

    }, 30000)


    it('should delete a task successfully', async () => {
        const token = await signupAndGetToken()

        const createRes = await supertest(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Task to delete',
                description: 'This task will be deleted'
            })
         
        const taskId = createRes.body.result.data.newTask._id

        const deleteRes = await supertest(app)
            .delete(`/api/tasks/${taskId}`)
            .set('Authorization', `Bearer ${token}`)

        expect(deleteRes.status).toBe(200)
        expect(deleteRes.body).toHaveProperty('message', 'Task deleted successfully')

        const getRes = await supertest(app)
            .get('/api/tasks')
            .set('Authorization', `Bearer ${token}`)

        expect(getRes.body.data.find( t => t._id === taskId )).toBeUndefined()

    }, 30000)

})    
