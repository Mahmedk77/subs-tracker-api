import User from '../model/user.model.js';

export const getUsers=async (req,res,next) => {  //For multiple Users
    try {
        const users=await User.find();

        res.status(200).json({
            success:true,
            data:users,
        });
        
    } catch (error) {
        next(error);
    }
}

export const getUser=async (req,res,next) => {  //For single User
    try{ 

        const user=await User.findById(req.params.id).select('-password'); //.select() is used to minus a feild from infromation
        //so we need all data without password
        if(!user){
            const error= new Error('User not found');
            error.statusCode=404;
            throw error;
        }

        res.status(200).json({success:true,data:user});
    }
    catch(error){
        next(error);
    }
}


// 404 — Not Found

// 401 — Unauthorized

// 403 — Forbidden

// 500 — Server Error