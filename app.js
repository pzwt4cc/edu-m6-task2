const express = require("express");
const { validate } = require("./middleware");

const { errorHandler } = require("./middleware/errorHandler");

const app = express();

const {
  getTasks,
  createTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("./controllers/taskController");
const { validationTaskOnCreate } = require("./middleware/validate");

app.use(express.json());

app.get("/tasks", getTasks);
app.post("/tasks", validationTaskOnCreate, createTasks);
app.get("/tasks/:id", getTaskById);
app.patch("/tasks/:id", validate.validationTaskOnUpdate, updateTask);
app.delete("/tasks/:id", deleteTask);

app.use(validationErrorHandler, errorHandler);

module.exports = app;
