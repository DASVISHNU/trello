import express from "express"
import authMiddleware from "./middleware.js";
import jwt from "jsonwebtoken"
import { userModel } from "./models.js";
import { todoModel } from "./models.js";
import dotenv from "dotenv";

import connectDB from "./db/index.js";
dotenv.config();
const app=express();
app.use(express.json());



app.post("/signup",async (req,res)=>{
    const username=req.body.username;
    const password=req.body.password;

    const existingUser=await userModel.findOne({
        username:username,
        password:password
    });

    if(existingUser)
    {
        res.status(403).json({
            message:"user already exist"
        })
        return;
    }

    const newUser=await userModel.create({
        username:username,
        password:password
    })
    res.json({
        id:newUser._id
    })
})

app.post("/signin", async (req,res)=>{
        const username=req.body.username;
        const password=req.body.password;
        const userExist=await userModel.findOne({
            username:username,
            password:password
        });
        if(!userExist)
        {
            res.status(403).json({
                message:"user does not exist"
            })

        }

        const token=jwt.sign({
            userID:userExist._id
        },"secret123123")

        res.json({
            token
        })
})

app.post("/todo",authMiddleware,async (req,res)=>{
   try
   {
    const userId=req.userID;
    const title=req.body.title;
    const description=req.body.description;
    
   const todo=await todoModel.create({
        title:title,
        description:description,
        userId:userId
    })
    res.status(200).json({
        todoid:todo._id
    })
    
}
catch(error)
{
    res.status(500).json({
        message:"Internal sever error"
    })

}
})

app.get("/todos",authMiddleware,async (req,res)=>{
    const userid=req.headers.userID
    try{
        const userId=req.body.userID
        todos=await todoModel.find({
            userId:userid
        })
        res.status(200).json({
            todos:todos
        });

    }
    catch(error){
        res.status(500).json({
            message:"Internal sever error"
        });
    }
})


connectDB()
.then(
    ()=>{
        app.listen(3000,()=>{
    console.log("sever has started");
})
    }
)
.catch((err)=>{
    console.log("mogodb connection error");
    process.exit(1);
})