
import axios from "axios";
import { fetchAccessToken, getTimeStamp } from "../utils/mpesa.js";
import { Transaction } from "../models/mpesa.model.js";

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
  const{phone,amount}=req.body
    try{
        const{access_token}= await fetchAccessToken()
        console.log(access_token);
        
        const timestamp=getTimeStamp()
        const password=Buffer.from(`${process.env.SHORTCODE}${process.env.PASSKEY}${timestamp}`).toString("base64")
        const response=await axios.post("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",{
  BusinessShortCode:process.env.SHORTCODE,          
  Password: password,
  Timestamp: timestamp,
  Amount: amount,
  PartyA: phone,
  PartyB: process.env.SHORTCODE,
  TransactionType: "CustomerPayBillOnline",
  PhoneNumber: phone,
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
            error: error.response.data || error.response || error
        })
    }
}
const results=[]
export const callback = async (req, res) => {
  try {
    
    console.log("Callback received!");

    const stkCallback = req.body?.Body?.stkCallback;

    if (!stkCallback) {
      console.log("Invalid callback structure:", req.body);
      return res.status(400).json({
        success: false,
        message: "Invalid callback structure",
      });
    }

    console.log("Result Code:", stkCallback.ResultCode);
    console.log("Result Description:", stkCallback.ResultDesc);

    // Check whether payment was successful
    if (stkCallback.ResultCode !== 0) {
      console.log("Payment failed:", stkCallback.ResultDesc);
      results.push(stkCallback)
      

      return res.status(200).json({
        success: false,
        message: stkCallback.ResultDesc,
      });
    }

    const callbackMetadata = stkCallback.CallbackMetadata;

    if (!callbackMetadata?.Item) {
      console.log("Callback metadata missing:", stkCallback);

      return res.status(200).json({
        success: false,
        message: "Callback metadata missing",
      });
    }

    results.push(stkCallback)

    // Extract metadata
    const metadata = callbackMetadata.Item.reduce((acc, item) => {
      acc[item.Name] = item.Value;
      return acc;
    }, {});

    console.log("Test:", metadata);

    const transaction = await Transaction.create({
      CheckoutRequestID: stkCallback.CheckoutRequestID,
      Amount: metadata.Amount,
      MpesaReceiptNumber: metadata.MpesaReceiptNumber,
      TransactionDate: metadata.TransactionDate,
      PhoneNumber: metadata.PhoneNumber,
    });

    console.log("Transaction saved:", transaction );
    console.log("Reaches here!!");

    return res.status(200).json({
      success: true,
      transaction,
      message: "Callback received",
    });

  } catch (error) {
    console.error("Callback error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
};




export const getTransactions = async (req, res) =>{
  try{
  const transactions = await Transaction.find().sort({createdAt:-1})
  
  res.status(200).json({
    success:true,
    transactions
  })
  }catch(error) {
    res.status(500).json({
      success:false,
      message:error.message || "something went wrong",
    })
  }
}
export const getTransaction = async (req, res) =>{
 const{mpesaReceiptNumber}=req.params
  try{
  const transaction = await Transaction.findOne({MpesaReceiptNumber:mpesaReceiptNumber})
  if(!transaction){
    return res .status(404).json({
      success:false,
      message:"transaction not found"
    })
  }
  }catch(error) {
    res.status(500).json({
      success:false,
      message:error.message || "something went wrong",
    })
  }
}

export const checkPayment = (req,res)=>{
  const{checkoutRequestId}=req.params
  try {
    const payment=results.find((result=> result.CheckoutRequestId===
      checkoutRequestId ))

      if(!payment){
        return res.status(200).json({
          success:false,
          message:"payment result not found"
        })
      }
    
  } catch (error) {
    res.status(500).json({
      success:false,
      message:error.message || "somehing went wrong"
    })
    
  }
}