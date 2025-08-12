
 import mongoose from "mongoose";
 
const dbConnection=() =>{

    mongoose.connect(
    "mongodb+srv://gemyelsadany27:Gamalmohamed@gamalmo.2i6crzt.mongodb.net/udemy-ecomerce?retryWrites=true&w=majority&appName=Gamalmo"
    )
    .then(()=>{
    console.log("connnect succsessfully");
    })
    .catch((error)=>{
    console.error("error with conect to database ",error);
    process.exit(1);
    });
};
module.exports =dbConnection ;
