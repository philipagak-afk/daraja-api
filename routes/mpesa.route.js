import express from "express"
import { getAccessToken } from "../controllers/mpesa.controller.js";

export const mpesaRouter = express.Router()

mpesaRouter.get("/access_token",getAccessToken)