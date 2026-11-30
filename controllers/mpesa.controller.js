import axios from "axios";
import { fetchAccessToken, getTimeStamp } from "../utils/mpesa.js";

export const getAccessToken = async (req,res) =>{
    try{
        const auth = Buffer.from(   
            `${process.env.CONSUMER_KEY}:${process.env.CONSUMER_SECRET}`,
        ).toString("base64");

        const response = await axios.get(
            "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
            {
                headers:{
                    Authorization: `Basic ${auth}`,
                },
            },
        ) ;   

        const data = response.data
        res.json({
            success: true,
            access_token:data.access_token
        })

    } catch (error){
        res.json({
            success: false,
            message: error.message || "something went wrong",
            error,
        });
    }
};


export const stkPush = async(req,res) => {
    try{
        const{access_token}= await fetchAccessToken()
        const timestamp=getTimeStamp()
        const password=Buffer.from(`${process.env.SHORTCODE}${process.env.PASSKEY}${timestamp}`).toString("base64")
        const response=await axios.post("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",{
            BusinessShortCode:process.env.SHORTCODE,
            
  Password: password,
  Timestamp: timestamp,
  Amount: 1,
  PartyA: "254741791788",
  PartyB: process.env.SHORTCODE,
  TransactionType: "CustomerPayBillOnline",
  PhoneNumber: "254741791788",
  TransactionDesc: "order123",
  AccountReference: "payment",
  CallBackURL: process.env.CALLBACK_URL

        },{
            headers:{
                Authorization:`Bearer ${access_token}`
            }
        })

        const data=response.data
        res.json({
            success:true,
            data

        })

    
    }catch(error){
        res.json({
            success:false,
            message:error.message || "something went wrong",
            error:error.response.data || error.response || error
        })
    }
}

  export const callback = async (req,res) => {
    try{
        console.log("callback received")
        console.log(req.body.Body.stkCallback)

    }catch(error){
         res.json({
            success:false,
            message:error.message || "something went wrong",
            error:error.response.data

    })
  }
}