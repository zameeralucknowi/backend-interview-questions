const {addTask,allTasks} = require('../repositories/taskRepository')

const getAllTasks =async (req,res,next)=>{
    const tasks = allTasks()
    return res.status(200).json(tasks)
}

const createTask = async (req,res,next) =>{
    const { title,description } = req.body; 
    if(!title){
        return res.status(400).json({
            msg:'title is a required field'
        })
    }
    addTask({title,description});
    return res.status(201).json({
        msg:'created task'
    })
}

const updateTask = async (req,res,next)=>{

}

const deleteTask = async (req,res,next)=>{

}

const filteredTasks = async (req,res,next)=>{
    const {q,status} =req.query;
    let {limit,page} = req.query;
    const MAX_LIMIT=100;
    const MAX_PAGE = 20;

    if(Number.isNaN(limit) || Number.isNaN(page)){
        return res.status(400).json({
            message : 'limit and page must be numbers'
        })
    }

    limit = limit!== undefined? Number(limit) : MAX_LIMIT;
    page = page!== undefined? Number(page) : MAX_PAGE;

    limit = Math.max(1, Math.min(limit,MAX_LIMIT));
    page = Math.max(1,Math.min(page,MAX_PAGE));

    let tasks = allTasks();

    if(q && q.trim() !==''){
        tasks = tasks.filter((task)=>{
            const title = (task.title || '').toLowerCase();
            const desc = (task.description || '').toLowerCase();
            return title.includes('q') || desc.includes('q')
        })
    }

    if(status && status.trim() !== ''){
        tasks = tasks.filter((task)=>{
            return task.status.toLowerCase() === status.toLowerCase();
        })
    }

    const total = tasks.length;
    const offset = (page-1)*limit;
    const start = offset;
    const end = start + limit;
    const data = tasks.slice(start,end);
    return res.status(200).json({
        total,
        limit,
        offset,
        data
    })
}


module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
    filteredTasks
}