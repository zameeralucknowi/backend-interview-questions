const express = require('express')
const router = express.Router();
const {getAllTasks,createTask,
updateTask,deleteTask,filteredTasks} = require('../controllers/task.controller')

router.get('/',getAllTasks);
router.get('/search',filteredTasks)
router.post('/create',createTask);
router.put('/',updateTask);
router.delete('/',deleteTask)


module.exports = router;