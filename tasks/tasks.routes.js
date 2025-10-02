const express = require('express')
const {
  createTaskController,
  getTasksController,
  updateTaskController,
  deleteTaskController,
  renderTasks
} = require('./tasks.controller')
const { authenticateJWT } = require('../auth/auth.middleware')

const TaskRouter = express.Router()

// ----- API Routes -----
TaskRouter.post('/', authenticateJWT, createTaskController)
TaskRouter.get('/', authenticateJWT, getTasksController)
TaskRouter.put('/:taskId', authenticateJWT, updateTaskController)
TaskRouter.delete('/:taskId', authenticateJWT, deleteTaskController)

// ----- Frontend Routes -----
TaskRouter.get('/tasks', authenticateJWT, renderTasks)

module.exports = TaskRouter
