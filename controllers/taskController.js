const { v4: uuidv4 } = require("uuid");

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

module.exports = {
  getTasks,
  createTasks,
};
