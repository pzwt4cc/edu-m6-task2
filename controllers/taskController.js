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

const getTaskById = (req, res) => {
  const { id } = req.params;

  const searchTask = tasks.find((t) => {
    return t.id === id;
  });

  if (searchTask) {
    res.status(200).send(searchTask);
  } else {
    res.status(404).send("Not Found");
  }
};

const updateTask = (req, res) => {
  const { id } = req.params;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex !== -1) {
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...req.body,
      id,
    };

    res.status(200).send(tasks[taskIndex]);
  } else {
    res.status(404).send("Not Found");
  }
};

const deleteTask = (req, res) => {
  const { id } = req.params;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex !== -1) {
    tasks.splice(taskIndex, 1);

    res.status(204).send();
  } else {
    res.status(404).send("not Found");
  }
};

module.exports = {
  getTasks,
  createTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
