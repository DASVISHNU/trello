import mongoose from "mongoose";


const UserSchema=new mongoose.Schema({
    username:String,
    password:String,

})


const TodoSchema=new mongoose.Schema({
    title:String,
    description:String,
    userId:mongoose.Types.ObjectId
})

const userModel=mongoose.model("users",UserSchema);

const todoModel=mongoose.model("todos",TodoSchema);

export {userModel,todoModel};