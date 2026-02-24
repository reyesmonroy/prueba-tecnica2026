const fs = require('fs');
const path = require('path');
const Task = require('../models/tasksModel');

const filePath = path.join(__dirname, '../data/tasks.json');

const readTasks = () => {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
};

exports.getAllTasks = (req, res) => {
  try {
    let tasks = readTasks();
    
    const { search, status, page = 1, pageSize = 10 } = req.query;

    if (search) {
      tasks = tasks.filter(task => 
        task.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status) {
      tasks = tasks.filter(task => 
        task.status.toLowerCase() === status.toLowerCase()
      );
    }

    tasks.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const totalItems = tasks.length;
    const startIndex = (parseInt(page) - 1) * parseInt(pageSize);
    const endIndex = startIndex + parseInt(pageSize);
    
    const paginatedTasks = tasks.slice(startIndex, endIndex);

    res.json({
      totalItems,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalItems / pageSize),
      pageSize: parseInt(pageSize),
      data: paginatedTasks
    });

  } catch (error) {
    res.status(500).json({ message: "Error al procesar las tareas", error: error.message });
  }
};

exports.createTask = (req, res) => {
  const tasks = readTasks();
  const { user_id, title, priority, due_date } = req.body;

  const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;
  const newTask = new Task(newId, user_id, title, priority, due_date);

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
  try {
    const tasks = readTasks();
    const { id } = req.params;
    const { title, status } = req.body;

    const index = tasks.findIndex(t => t.id == id);

    if (index !== -1) {
      
      if (title !== undefined) {
        tasks[index].title = title;
      }

      if (status !== undefined) {
        tasks[index].status = status;

        if (status === 'completed') {
          tasks[index].completed_at = new Date().toISOString();
        } else {
          tasks[index].completed_at = null;
        }
      }

      writeTasks(tasks);
      res.json({
        message: "Tarea actualizada correctamente",
        data: tasks[index]
      });
    } else {
      res.status(404).json({ message: "Tarea no encontrada" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar", error: error.message });
  }
};

