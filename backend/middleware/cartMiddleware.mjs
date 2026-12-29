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
        request.user = null;
        return next();
    }

    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        request.user = decoded

        return next()
    } catch (error) {

        request.user = null
        return next();
}
}

export const attachCart = async(request,response,next)=>{

    try{

        if(request.user && request.user !== null && request.user !== undefined)
        {
            request.cartFilter = {userId:request.user.id}
            return next();
        }

        //guest user identity fix and check

        let guestId = request.headers['x-guest-id']

        if(!guestId)
        {
            guestId = crypto.randomUUID();
            response.setHeader('x-guest-id',guestId);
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