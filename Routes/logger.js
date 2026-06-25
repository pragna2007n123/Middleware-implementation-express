//logger.js - logs every incoming request
function logger(req,res,next){
    const timestamp=new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();  //important:must call next() to continue
}
module.exports=logger;