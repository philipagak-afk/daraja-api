import { Mongoose } from "mongoose";

const TransactionSchema = new Mongoose.Schema(
    {
        CheckoutRequestID:{
            type:String,
            required:true
        },
        MpesaReceiptNumber:{
            type:String,
            required:true
        },
        Amount:{
            type:Number,
            required:true
        },
        TransactionDate:{
            type:Number,
            required:true
        },
        PhoneNumber:{
            type:Number,
            required:true
        }
    },
    {
        timestamps:true
    }

)
 
export const  Transaction = mongoose.model
("Transaction", TransactionnSchema)