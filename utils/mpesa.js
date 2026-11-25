import axios from "axios";

export const fetchAccesToken = async () => {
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

        return{
            success:true,
            access_token:data.access_token
        }
        }catch (error)
        return{
            success:false,
            message:error.message || "something went wrong"
        }

};

export const getTimeStamp = () => {
    const date = new Date();

    const YYYY = date.getFullYear();
    const MM = string(date.getMonth() +1).padstart(2, "0");
    const DD = string(date.getDate() ).padstart(2, "0");
    const HH = string(date.getHours() ).padstart(2, "0");
    const mm = string(date.getMinutes() ).padstart(2, "0");
    const ss = string(date.getSeconds() ).padstart(2, "0");

    return `${YYYY}${MM}${DD}${HH}${mm}${ss}`;
};