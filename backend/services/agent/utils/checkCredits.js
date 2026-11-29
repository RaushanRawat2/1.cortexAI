import axios from "axios"

// throws (like checkAgentLimit) when the user can't afford the agent,
// so the agent stops before calling the LLM
export const checkCredits=async (userId,agent)=>{
    let data
    try {
       ({data}=await axios.post(`${process.env.AUTH_SERVICE}/check-credits`,{userId,agent}))
    } catch (error) {
        console.log(error)
        data=error?.response?.data
    }

    if(!data?.allowed){
        const error=new Error("Not enough credits")
        error.status=402
        error.data={
            success:false,
            agent,
            message:data?.message || "Unable to verify your credits. Please try again."
        }
        throw error
    }

    return data
}
