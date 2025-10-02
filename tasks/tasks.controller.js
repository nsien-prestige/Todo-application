const TaskService = require('./tasks.service');
const logger = require('../configs/logger');

const createTaskController = async (req, res, next) => {
    try {
        const { title, description } = req.body
        const userId = req.user.id

        const result = await TaskService.createTask({ title, description, user: userId })

        return res.status(201).json({
            message: 'Task created successfully',
            result 
        })
    } catch (err) {
        logger.error({ action: 'createTask', error: err });
        next(err);
    }
}

const getTasksController = async (req, res, next) => {

    try {
        const userId = req.user.id
        const { status, page, limit } = req.query

        const result = await TaskService.getUserTasks({ userId, status, page: parseInt(page) || 1, limit: parseInt(limit) || 10 });

        return res.status(200).json(result)

    } catch (err) {
        logger.error({ action: 'getUserTask', error: err })
        next(err);
    }
}

const updateTaskController = async (req, res, next) => {
    try{
        const userId = req.user.id
        const { taskId } = req.params
        const { status } = req.body

        const result = await TaskService.updateTask({ userId, taskId, status })

        if (!result) {
            throw {
                status: 404,
                message: 'Task not found'
            }
        }
        
        return res.status(200).json(result)

    } catch (err){
        logger.error({ action: 'updateTask', taskId: req.params.taskId, error: err })
        next(err)
    }
}

const deleteTaskController = async (req, res, next) => {

    try {
        const userId = req.user.id
        const { taskId } = req.params

        const result = await TaskService.deleteTask({ userId, taskId })

        if (!result) {
            throw {
                status: 404,
                message: 'Task not found'
            }
        }

        return res.status(200).json(result)

    } catch (err) {
        logger.error({ action: 'deleteTask', taskId: req.params.taskId, error: err })
        next(err)
    }
}

const renderTasks = async (req, res, next) => {
    try {
        const tasks = await TaskService.getUserTasks({ userId: req.user.id });
        res.render('tasks', { tasks: result.data })
    } catch (err) {
        next(err)
    }
}


module.exports = {
    createTaskController,
    getTasksController,
    updateTaskController,
    deleteTaskController,
    renderTasks
}
    