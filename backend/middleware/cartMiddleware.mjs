import { request, response } from 'express'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'

const cartMiddleware  = async(request,response,next)=>{
    const authorizationHeader = request.headers.authorization
    
   
    if(!authorizationHeader)
    {
        request.user = null;
        return next();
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
        return response.status(400).json({succes:false,message:"Jwt is invalid or expired"})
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

        let guestId = request.headers['x-guest-id']

        if(!guestId)
        {
            const id = crypto.randomUUID();
            response.setHeader('x-guest-id',id);
        }

        request.guestId = guestId
        request.cartFilter = {guestId}
        next();


    }catch(error)
    {
        console.log(error)
        response.status(500).json({success:false,message:"Could not attach cart"})

    }
};




export default cartMiddleware