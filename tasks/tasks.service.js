const TaskModel = require('./tasks.model');

const createTask = async ({ title, description, user }) => {

    if (!title) {
        return {
            code: 400,
            message: 'Title is required'
        }
    }

    const newTask = await TaskModel.create({
        title,
        description,
        user
    })

    return {
        code: 201,
        message: 'Task created successfully',
        data: { newTask }
    }
}

const getUserTasks = async({ userId, status, page = 1, limit = 10 }) => {

    const filter = { 
        user: userId, 
        status: { $ne: 'deleted' } 
    }

    if (status === "deleted") {
        return {
            code: 400,
            message: "Cannot fetch deleted tasks here."
        }
    }

    if (status) {
        filter.status = status;
    }

    const skip = (page - 1) * limit;

    const tasks = await TaskModel.find(filter)
        .sort({ createdAt: -1 }) // <---- returns newest tasks first 
        .skip(skip)
        .limit(limit)
        .lean()

    const totalTasks = await TaskModel.countDocuments(filter);
    const totalPages = Math.ceil(totalTasks / limit);    

    return {
        code: 200,
        message: 'Tasks retrieved successfully',
        data: tasks,
        pagination: {
            totalTasks, 
            totalPages,
            currentPage: page,
            pageSize: limit,
        }
    }
}

const updateTask = async ({ taskId, userId, status}) => {
    const task = await TaskModel.findOne({ _id: taskId, user: userId }, { status }, { new: true })

    if (!task) {
        return {
            code: 404,
            message: 'Task not found'
        }
    }

    const validStatuses = ['pending', 'completed', 'deleted'];

    if (!validStatuses.includes(status)) {
        return {
            code: 400,
            message: 'Invalid status value'
        }
    
    }

    task.status = status || task.status;

    await task.save();

    return {
        code: 200,
        message: 'Task updated successfully',
        data: { task }
    }
}

const deleteTask = async ({ taskId, userId }) => {
    const task = await TaskModel.findOne({ _id: taskId, user: userId })

    if (!task) {
        return {
            code: 404,
            message: 'Task not found'
        }
    }

    await task.deleteOne()

    return {
        code: 200,
        message: 'Task deleted successfully',
        data: { task }
    }
}

module.exports = {
    createTask,
    getUserTasks,
    updateTask,
    deleteTask,
}