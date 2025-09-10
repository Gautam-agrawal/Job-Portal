import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
dotenv.config({});
const app = express();

//middleware
app.use(express.json()); // we will pass the data to server in JSON format
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

const corsOptions = {
    origin : 'http//localhost:5173',
    credentials:true
}


const PORT = process.env.PORT || 3000;
app.listen(PORT,()=> {
    connectDB();
    console.log(`Server Running at port ${PORT}`);
})
