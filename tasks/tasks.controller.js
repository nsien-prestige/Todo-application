const TaskService = require('./tasks.service')
const logger = require('../configs/logger')

// ----- API Controllers -----
const createTaskController = async (req, res, next) => {
    
    try {
        const { title, description } = req.body
        const userId = req.user.id

        const result = await TaskService.createTask({ title, description, user: userId })

        return res.status(result.code).json(result)

    } catch (err) {

        logger.error({ action: 'createTask', error: err })

        return res.status(500).json({ 
            code: 500, 
            message: err.message 
        })
    }
}

const getTasksController = async (req, res, next) => {

    try {
        const userId = req.user.id
        const { status, page, limit } = req.query

        const result = await TaskService.getUserTasks({
            userId,
            status,
            page: parseInt(page) || 1,
            limit: parseInt(limit) || 10
        })

        return res.status(result.code).json(result)

    } catch (err) {
        logger.error({ 
            action: 'getUserTasks', 
            error: err 
        })

        return res.status(500).json({ 
            code: 500, 
            message: err.message 
        })
    }
}

const updateTaskController = async (req, res, next) => {

    try {
        const userId = req.user.id
        const { taskId } = req.params
        const { status } = req.body

        const result = await TaskService.updateTask({ userId, taskId, status })

        return res.status(result.code).json(result)

    } catch (err) {

        logger.error({ 
            action: 'updateTask', 
            taskId: req.params.taskId, 
            error: err 
        })

        return res.status(500).json({ code: 500, message: err.message })
    }
}

const deleteTaskController = async (req, res, next) => {

    try {

        const userId = req.user.id
        const { taskId } = req.params

        const result = await TaskService.deleteTask({ userId, taskId })

        return res.status(result.code).json(result)

    } catch (err) {

        logger.error({ 
            action: 'deleteTask', 
            taskId: req.params.taskId, 
            error: err
        })

        return res.status(500).json({ 
            code: 500, 
            message: err.message 
        })
    }
}

// ----- Frontend Controllers -----

const renderTasks = async (req, res, next) => {

    try {
        const userId = req.user.id
        const result = await TaskService.getUserTasks({ userId })

        res.render('tasks', { 
            title: 'Tasks',
            tasks: result.data || [] 
        })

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
