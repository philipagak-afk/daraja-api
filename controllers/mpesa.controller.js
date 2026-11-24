import axios from "axios";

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