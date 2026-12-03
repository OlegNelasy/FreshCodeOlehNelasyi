const express = require('express');
const { tasksController } = require('./controllers');

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
    res.status(200).send('app result');
});

app.get('/tasks', tasksController.getTasks);
app.post('/tasks', tasksController.createTask);
app.get('/tasks/:id', tasksController.getTaskById);
app.patch('/tasks/:id', tasksController.updateTask);
app.delete('/tasks/:id', tasksController.deleteTask);

module.exports = app;