import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.get("/",(req,res) =>{
    res.json({
        message: "Welcome to daraja api with express"
    });
});

app.listen(PORT, () =>{
    console.log(`Server is running on: http://localhost:${PORT} `);
});