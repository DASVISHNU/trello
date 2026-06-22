import mongoose from "mongoose";
const connectDB=async ()=>{

    try
{
   await mongoose.connect(process.env.MONGO_URI)
    console.log("connection Done");
}
catch(error)
{
    console.log("error while connecting the DB");
    process.exit(1);
}
}
export default connectDB;

