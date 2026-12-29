import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null, // Set default to null for guest users when logged in
    required: function (){
      return !this.guestId
    },
  },
  guestId: {
    type: String,
    default: null,
    index:true,
     required: function (){
      return !this.userId
    }, // Set default to null for registered users
  },
  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "pharmacy",
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
    },
  ],
  total:{
    type:Number,
    default:0.00,
    min:0.00
  },
  expiresAt: {
    type: Date,
    default: null, // Set default to null for registered users
  }, 
},
{timestamps: true},
)

cartSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // Set TTL index for automatic expiration

const Cart = mongoose.models.cart || mongoose.model("cart", cartSchema);

export default Cart;