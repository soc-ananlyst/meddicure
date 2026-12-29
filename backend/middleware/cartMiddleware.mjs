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

    const parts = authorizationHeader.split(' ')
    const token = parts.length === 2 && /^Bearer$/i.test(parts[0]) ? parts[1] : null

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

        const decodedId = request.user?.payload?.id || request.user?.id || request.user?._id

        if (decodedId) {
            request.cartFilter = { userId: decodedId }
            return next()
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