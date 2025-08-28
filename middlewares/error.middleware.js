const errorMiddleware = (err,req,res,next)=>{
    try {
        let error={...err};
        error.message=err.message

        console.error(err);
        

        //type of errors
    //bad objectId
    if (err.name==='CastError') {
        const message ='Resource not found';
        error=new Error(message)
        error.statusCode=404;
    }
    //duplicate key
    if (err.code===1100) {
        const message='Duplicate field value entered';
        error=new Error(message);
        error.statusCode=400;
        
    }

    //validation error
    // const err = {
    //     errors: {
    //         name: { message: "Name is required" },
    //         email: { message: "Email is invalid" },
    //         password: { message: "Password must be at least 6 characters" }
    //     }
    // };
                // console.log(Object.values(err.errors));
    // [
    //     { message: "Name is required" },
    //     { message: "Email is invalid" },
    //     { message: "Password must be at least 6 characters" }
    // ]             
    if (err.name==='ValidationError') {
        const message= Object.values(err.errors).map(val=val.message);
        error=new Error(message.join(', '));
        error.statusCode=400;
    }

    res.status(error.statusCode||500).json({
        success:false, error:error.message||'Server Error'
    });
    } catch (error) {
        next(error)
        
    }

}

export default errorMiddleware

