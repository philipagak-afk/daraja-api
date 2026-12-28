import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import { mpesaRouter } from "./routes/mpesa.route.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({origin:["http://localhost:5173"]}))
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

export default async function handler(req,res){
    try {
        if(mongoose.connection.readyState !==1){
            await mongoose.connect(process.env.MONGO_URI)
            return app(req,res)
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message:error.message || "Failed to connect to database"
        })
        
    }
}
// mongoose.connect(process.env.MONGO_URI).then(()=>{
//     console.log("connected to database")
// //     app.listen(PORT, () =>{
// //     console.log(`Server is running on: http://localhost:${PORT} `);
// // });
// })
// .catch(error=>{
//     console.log (error.message|| "failed to connect to database")
// })
    
// export default app
