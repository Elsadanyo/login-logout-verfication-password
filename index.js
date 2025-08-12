import express from "express";
const app = express();
import dotenv from "dotenv";
app.use(express.json());
dotenv.config({path:'config.env'});


import authRoutes from "./routes/auth-route.js";

import connectionMongoDB from "./config/db.js";
connectionMongoDB();

app.use('/api/v1/auth',authRoutes);






const PORT= process.env.PORT || 3000 ;
app.listen(PORT,() => {
    console.log("iam les the port ");
});

