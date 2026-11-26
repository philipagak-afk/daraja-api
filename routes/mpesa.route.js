import express from "express"
import { getAccessToken, stkPush } from "../controllers/mpesa.controller.js";

export const mpesaRouter = express.Router()

mpesaRouter.get("/access_token",getAccessToken)
mpesaRouter.post("/stkpush",stkPush)