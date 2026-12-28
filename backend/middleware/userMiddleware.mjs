import { request, response } from 'express'
import jwt from 'jsonwebtoken'


const userMiddleware  = async(request,response,next)=>{
    const authorizationHeader = request.headers.authorization
    
   
    if(!authorizationHeader)
    {
        return response.status(401).json({succes:false,errorMessage:"Not Authenticated Please Login"})
    }

    const token = authorizationHeader.split(' ')[1]

    if(!token)
    {
        return response.json({succes:false,errorMessage:"JWT Bearer token missing in the request"})
    }

    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        request.user = decoded

        next()
    } catch (error) {

        request.user = null
        return response.json({succes:false,errorMessage:"JWT Bearer provided is invalid or Expired"})

    }
}

export const attachCart = async(request,response,next)=>{

    try{

        if(request.user)
        {
            request.cartFilter = {userId:request.user._id}
            return next();
        }

        //guest user identity fix and check

        let guestId = request.headers['x-Guest-Id']

        if(!guestId)
        {
            response.status(400).json({success:false,message:"Guest header not found in the request"})
        }

        request.guestId = guestId
        request.cartFilter = {guestId}
        next();


    }catch(error)
    {
        console.log(error)
        response.status(500).json({success:false,message:"Could not attach cart"})

    }
}

export default userMiddleware