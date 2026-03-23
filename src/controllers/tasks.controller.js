const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const filePath = path.join(__dirname, '../data/tasks.json');

const readData = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

exports.getAllTasks = (req, res) => {
  const tasks = readData();
  res.status(200).json({ ok: true, data: tasks });
};

exports.getTaskById = (req, res) => {
  const tasks = readData();
  const task = tasks.find(t => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
  }

  res.status(200).json({ ok: true, data: task });
};

exports.createTask = (req, res) => {
  const tasks = readData();
  const newTask = {
    id: uuidv4(),
    ...req.body
  };

  tasks.push(newTask);
  writeData(tasks);

  res.status(201).json({ ok: true, data: newTask });
};

exports.updateTask = (req, res) => {
  const tasks = readData();
  const index = tasks.findIndex(t => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
  }

  tasks[index] = { ...tasks[index], ...req.body };
  writeData(tasks);

  res.status(200).json({ ok: true, data: tasks[index] });
};

exports.deleteTask = (req, res) => {
  const tasks = readData();
  const newTasks = tasks.filter(t => t.id !== req.params.id);

  if (tasks.length === newTasks.length) {
    return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
  }

  writeData(newTasks);
  res.status(204).send();
};