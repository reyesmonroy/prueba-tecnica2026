const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { validateTask } = require('../middlewares/taskValidator');
const { validateStatus } = require('../middlewares/statusValidator');

router.get('/', taskController.getAllTasks);
router.post('/', validateTask, taskController.createTask);
router.put('/:id', validateStatus, taskController.updateTask);

module.exports = router;