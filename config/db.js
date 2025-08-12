 import mongoose from "mongoose";
 
 export default async function connectionMongoDB() {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("connection to mongodb")
    }catch(error){
        console.log("Error");
    }
 }