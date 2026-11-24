
export const getAccessToken = async (req,res) =>{
    try{

    }catch(error){
        res.json({
            success: false,
            message: error.message || "something went wrong",
            error,
        });
    }
};