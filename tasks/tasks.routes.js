const TaskController = require('./tasks.controller');
const authenticateJWT = require('../auth/auth.middleware');

const TaskRouter = require('express').Router();

// Handle tasks
TaskRouter.get('/', authenticateJWT, TaskController.getTasksController);
TaskRouter.post('/', authenticateJWT, TaskController.createTaskController);
TaskRouter.patch('/:taskId', authenticateJWT, TaskController.updateTaskController);
TaskRouter.delete('/:taskId', authenticateJWT, TaskController.deleteTaskController);

// Rendering pages
TaskRouter.get('/tasks', authenticateJWT, TaskController.renderTasks);


module.exports = TaskRouter;