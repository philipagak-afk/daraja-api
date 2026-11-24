import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { mpesaRouter } from "./routes/mpesa.route.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(helmet())
app.use(morgan("dev"))

app.use("/api/v1",mpesaRouter)

app.get("/",(req,res) =>{
    res.json({
        message: "Welcome to daraja api with express"
    });
});

app.listen(PORT, () =>{
    console.log(`Server is running on: http://localhost:${PORT} `);
});