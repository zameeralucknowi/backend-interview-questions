const express = require('express');
const options = require('./middleware.js/limitOptions');
const {RateLimiter} = require('./middleware.js/rateLimiter')
const app = express();

app.use(express.json());

const rateLimiter = new RateLimiter(options); 
app.use((req,res,next)=>rateLimiter.middleware(req,res,next))

app.get('/',(req,res)=>{
    return res.status(200).json({
        message : 'Hello from express'
    })
})

app.listen(5000,()=>{
    console.log('server started on port 5000')
})