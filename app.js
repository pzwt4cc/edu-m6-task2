const express = require("express");
const app = express();

const {
  getTasks,
  createTasks,
  getTaskById,
  updateTask,
} = require("./controllers/taskController");

app.use(express.json());

app.get("/tasks", getTasks);
app.post("/tasks", createTasks);
app.get("/tasks/:id", getTaskById);
app.patch("/tasks/:id", updateTask);

module.exports = app;
