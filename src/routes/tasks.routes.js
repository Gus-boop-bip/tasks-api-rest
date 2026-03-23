const express = require('express');
const router = express.Router();

const controller = require('../controllers/tasks.controller');
const validateTask = require('../middlewares/validateTask');

router.get('/', controller.getAllTasks);
router.get('/:id', controller.getTaskById);
router.post('/', validateTask, controller.createTask);
router.put('/:id', validateTask, controller.updateTask);
router.delete('/:id', controller.deleteTask);

module.exports = router;