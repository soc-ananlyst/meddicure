import session from "express-session";
import crypto from "crypto";


const verifyCart = (req, res, next) => {
    const decodedId = req.user?.payload?.id || req.user?.id || req.user?._id

    if (decodedId) {
        req.cartFilter = { userId: decodedId }
        return next()
    }

    const guestId = req.headers['x-guest-id']

    if (!guestId) {
        return res.status(400).json({ success: false, message: "Guest ID not found in headers" })
    }

    req.guestId = guestId
    req.cartFilter = { guestId }
    return next()
}


export default verifyCart;