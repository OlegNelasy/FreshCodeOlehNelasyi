const { Task } = require('../models');

module.exports.getTasks = (req, res) => {
    const tasks = Task.getTasks();
    res.status(200).send(tasks);
};

module.exports.createTask = (req, res) => {
    const { body } = req;
    const createdTask = Task.createTask(body);
    res.status(201).send(createdTask);
};

module.exports.getTaskById = (req, res) => {
    const {
        params: { id },
    } = req;
    const foundTask = Task.getTaskById(id);

    if (!foundTask) {
        return res.status(404).send('Task not found');
    }

    res.status(200).send(foundTask);
};

module.exports.updateTask = (req, res) => {
    const {
        params: { id },
        body,
    } = req;
    const updatedTask = Task.updateTask(id, body);

    if (!updatedTask) {
        return res.status(404).send('Task not found');
    }

    res.status(200).send(updatedTask);
};

module.exports.deleteTask = (req, res) => {
    const {
        params: { id },
    } = req;
    const deletedTask = Task.deleteTask(id);

    if (!deletedTask) {
        return res.status(404).send('Task not found');
    }

    res.status(200).send(deletedTask);
};