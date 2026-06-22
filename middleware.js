import jwt from "jsonwebtoken"

function authMiddleware(req,res,next){
    const token=req.headers.token;

        const decoded=jwt.verify(token,"secret123123");

        if(decoded.userID)
        {
            req.userIF=parseInt(decoded.userID);
            next();
        }
        else{
            res.status(403).json({
                message:"Token invalid or not found"
            })
        }


    }
    export default authMiddleware;