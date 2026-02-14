import mongoose from "mongoose";
export const connectDB=async(req,res)=>{
   try{
      await mongoose.connect(process.env.MONGO_URL);
      console.log("Database connected", process.env.MONGO_URL)
   }catch(error){
console.log(`error in connecting database ${error}`)
   }
}