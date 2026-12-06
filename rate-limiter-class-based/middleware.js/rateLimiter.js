class RateLimiter{

    constructor(options){
        this.ipStore = new Map();
        this.options = options;
    }

    middleware(req,res,next){
        const ip = req.ip;
        const {MAX_REQUESTS,MAX_TIMEOUT} = this.options;
        const now = Date.now();
        let record = this.ipStore.get(ip);
        if(!record){
            this.ipStore.set(ip,{count:1,requestTime : now});
            record = this.ipStore.get(ip);
        }
        else if(now - record.requestTime >=MAX_TIMEOUT){
            record.count=1;
            record.requestTime = now;
        }
        else if(record.count > MAX_REQUESTS){
            this.setHeaders(req,res,record,now);
            return res.status(429).json({
                message : 'No of requests execeeded the limit. Please try again later'
            })
        }
        else{
            record.count += 1;
        }

        this.setHeaders(req,res,record,now);
        return next()
    }


    setHeaders(req,res,record,now){
        const {MAX_REQUESTS,MAX_TIMEOUT} = this.options;
        const remaining = MAX_REQUESTS - record.count;
        const elapsed = now - record.requestTime;
        const reset = Math.ceil((MAX_TIMEOUT - elapsed)/1000);

        res.set('X-RateLimit-limit', String(MAX_REQUESTS));
        res.set('X-RateLimit-Remaining',String(remaining));
        res.set('X-RateLimit-Reset',String(reset));

        req.headers['x-ratelimit-limit'] = String(MAX_REQUESTS)
        req.headers['x-ratelimit-remaining'] = String(remaining)
        req.headers['x-ratelimit-reset'] = String(reset)
    }

    reset(){

    }
}

module.exports={
    RateLimiter
}