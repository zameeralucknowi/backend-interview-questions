const express = require('express')
const app = express();
const taskRoutes = require('./routes/tasks')

app.use(express.json());


app.get('/',(req,res)=>{
    return res.status(200).json({
        msg:'hello from express'
    })
})

app.use('/api/task',taskRoutes)

app.listen(3000,()=>{
    console.log('server listening on port: 3000')
})