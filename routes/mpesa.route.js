import express from "express"
import { callback, getAccessToken, stkPush } from "../controllers/mpesa.controller.js";

export const mpesaRouter = express.Router()

mpesaRouter.get("/access_token",getAccessToken)
mpesaRouter.post("/stkpush",stkPush)
mpesaRouter.post("/callback",callback)