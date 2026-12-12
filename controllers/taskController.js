const { v4: uuidv4 } = require("uuid");
const createError = require("http-errors");

const tasks = [
  {
    id: uuidv4(),
    body: "Repair server",
    deadline: "2026-12-06",
    isDone: false,
  },
];

const getTasks = (req, res) => {
  res.status(200).send(tasks);
};

const createTasks = (req, res) => {
  const newTask = {
    ...req.body,
    id: uuidv4(),
    isDone: false,
  };

  tasks.push(newTask);

  res.status(201).send(newTask);
};

const getTaskById = (req, res, next) => {
  const { id } = req.params;

  const searchTask = tasks.find((t) => {
    return t.id === id;
  });

  if (searchTask) {
    return res.status(200).send(searchTask);
  }

  next(createError(404, "Task Not Found"));
};

const updateTask = (req, res, next) => {
  const { id } = req.params;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex !== -1) {
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...req.body,
      id,
    };

    return res.status(200).send(tasks[taskIndex]);
  }
  next(createError(404, "Task Not Found"));
};

const deleteTask = (req, res, next) => {
  const { id } = req.params;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex !== -1) {
    tasks.splice(taskIndex, 1);

    return res.status(204).send();
  }
  next(createError(404, "Task Not Found"));
};

module.exports = {
  getTasks,
  createTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
