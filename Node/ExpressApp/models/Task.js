const { v4: uuidv4 } = require('uuid');
// const { format, addDays } = require('date-fns');

const tasksDB = [
    {
        id: '0',
        text: 'Настроить сервер на Express',
        isDone: true,
    },
    {
        id: '1',
        text: 'Вынести обработчики запросов в controllers',
        isDone: false,
    },
    {
        id: '2',
        text: 'Протестировать CRUD-маршруты',
        isDone: false,
    },
];

class TasksDB {
    constructor(arr = []) {
        this.tasks = [...arr];
    }

    getTasks() {
        return [...this.tasks];
    }

    createTask(newTask) {
        // this.tasks.push({ ...newTask, id: uuidv4(), isDone: false});
        // return this.tasks[this.tasks.length -1];

        const createdTask = { ...newTask, id: uuidv4(), isDone: false };
        this.tasks.push(createdTask);
        return createdTask;
    }

    getTaskById(id) {
        const foundIndex = this.tasks.findIndex(t => t.id === id);
        return foundIndex === -1 ? null : this.tasks[foundIndex];
    }

    updateTask(id, values) {
        const foundTaskIndex = this.tasks.findIndex(t => t.id === id);
        if (foundTaskIndex !== -1) {
            this.tasks[foundTaskIndex] = {
                ...this.tasks[foundTaskIndex],
                ...values,
            };
        }
        return foundTaskIndex === -1 ? null : this.tasks[foundTaskIndex];
    }

    deleteTask(id) {
        const foundTaskIndex = this.tasks.findIndex(t => t.id === id);
        return foundTaskIndex === -1 ? null : this.tasks.splice(foundTaskIndex, 1);
    }
}

const tasksDbInstance = new TasksDB(tasksDB);

module.exports = tasksDbInstance;