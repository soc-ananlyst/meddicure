import session from "express-session";
import crypto from "crypto";


const verifyCart = (req,res,next)=>{
    
    // check whether user is authenticated and populate the id field to assign cart real user
    if(req.user)
    {
        req.cartFilter = {userId:req.user._id}
        return next;
    }
    console.log(req.headers);
    const guestId = req.headers['x-guest-id'] || req.headers['X-Guest-Id'] || req.headers['x-Guest-Id'];
    // let guestId = req.headers['x-Guest-Id'];

    if(!guestId)
    {
        return res.json({success:false,message:"Guest ID not found in headers"})

    }

    req.guestId = guestId;
    req.cartFilter = {guestId};
    next();
}


export default verifyCart;