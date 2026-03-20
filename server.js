const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title required" });
  }

  const newTask = {
    id: Date.now(),
    title,
    completed: false,
  };

  tasks.push(newTask);
  res.json(newTask);
});

// TOGGLE task
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  res.json({ message: "Updated" });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== id);

  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));