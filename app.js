const express = require("express");
const app = express();

const { getTasks, createTasks } = require("./controllers/taskController");

app.use(express.json());

app.get("/tasks", getTasks);
app.post("/tasks", createTasks);

module.exports = app;
