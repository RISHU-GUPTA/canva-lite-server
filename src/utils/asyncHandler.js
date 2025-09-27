

const asyncHandler = (fn) =>async (req, res, next) => {
    try{
       return await fn(req, res, next);
    }catch(err){
       res.status(err.status||500).json({success:false,message:err.message});
    }
}

export {asyncHandler};
//to handle databse calls as always need to be await and try catch