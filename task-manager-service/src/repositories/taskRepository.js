let nextId = 1; 
const tasks = [];

function addTask({title,description}){
    const task = {
        id : nextId++,
        title : title,
        description : description || '',
        createdAt : new Date().toISOString()
    }
    tasks.push(task);
    return task;
}

function allTasks(){
    return tasks
}

module.exports = {
    addTask,allTasks
}