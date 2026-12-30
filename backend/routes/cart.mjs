import { Router } from "express";
import mongoose from "mongoose";
import userMiddleware from "../middleware/userMiddleware.mjs";
import cartMiddleware, { attachCart } from "../middleware/cartMiddleware.mjs";
import pharmacy from "../models/pharmacy.mjs";
import User from "../models/users.mjs";
import Cart from "../models/cart.mjs";

import verifyCart from "../middleware/guestSession.mjs";

const router = Router();

router.post("/api/cart/add", cartMiddleware, attachCart, async (request, response) => {
    try {
        const { productId, quantity = 1 } = request.body;

        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
            return response.status(400).json({ success: false, message: "Invalid product ID" });
        }
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return response.status(400).json({ success: false, message: "Quantity must be a positive integer" });
        }

        const product = await pharmacy.findById(productId);
        if (!product) {
            return response.status(404).json({ success: false, message: "Product not found" });
        }

        let cart = await Cart.findOne(request.cartFilter);
        if (!cart) {
            cart = new Cart({
                ...request.cartFilter,
                items: [],
                expiresAt: request.cartFilter.guestId
                    ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                    : null
            });
        }

        const existing = cart.items.find(item => item.productId.toString() === productId);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.items.push({ productId: new mongoose.Types.ObjectId(productId), quantity });
        }

        let total = 0;
        for (const item of cart.items) {
            const productDetails = await pharmacy.findById(item.productId);
            if (productDetails) {
                total += productDetails.price * item.quantity;
            }
        }
        cart.total = total;
        await cart.save();

        return response.status(200).json({
            success: true,
            message: "Cart updated successfully",
            cart
        });
    } catch (error) {
        console.error("Error adding to cart:", error);
        return response.status(500).json({ success: false, message: "Error adding to cart" });
    }
});

// update the cart quantity
router.post("/api/cart/update", cartMiddleware, attachCart, async (request, response) => {
    try {
        const { productId, quantity } = request.body;

        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
            return response.status(400).json({ success: false, message: "Invalid product ID" });
        }
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return response.status(400).json({ success: false, message: "Quantity must be a positive integer" });
        }

        let cart = await Cart.findOne(request.cartFilter);
        if (!cart) {
            cart = new Cart({
                ...request.cartFilter,
                items: [],
            });
            await cart.save();
        }

        const item = cart.items.find(item => item.productId.toString() === productId);
        if (!item) {
            return response.status(404).json({ success: false, message: "Product not found in cart" });
        }
        
        item.quantity = quantity;
        let total = 0;
        for (const item of cart.items) {
            const productDetails = await pharmacy.findById(item.productId);
            if (productDetails) {
                total += productDetails.price * item.quantity;
            }
        }
        cart.total = total;
        await cart.save();

        return response.status(200).json({
            success: true,
            message: "Cart updated successfully",
            cart
        });
    } catch (error) {
        console.error("Error updating cart:", error);
        return response.status(500).json({ success: false, message: "Error updating cart" });
    }
});

// Route to remove a product from the cart
router.post("/api/cart/remove", cartMiddleware, attachCart, async (request, response) => {
    try {
        const { productId } = request.body;

        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
            return response.status(400).json({ success: false, message: "Invalid product ID" });
        }

        let cart = await Cart.findOne(request.cartFilter);
        if (!cart) {
            cart = new Cart({
                ...request.cartFilter,
                items: [],
            });
            await cart.save();
        }

        const before = cart.items.length;
        cart.items = cart.items.filter(item => item.productId.toString() !== productId);
        if (cart.items.length === before) {
            return response.status(404).json({ success: false, message: "Product not found in cart" });
        }

        let total = 0;
        for (const item of cart.items) {
            const productDetails = await pharmacy.findById(item.productId);
            if (productDetails) {
                total += productDetails.price * item.quantity;
            }
        }
        cart.total = total;
        await cart.save();

        return response.status(200).json({
            success: true,
            message: "Product removed from cart successfully",
            cart
        });
    } catch (error) {
        console.error("Error removing from cart:", error);
        return response.status(500).json({ success: false, message: "Error removing from cart" });
    }
});



// Route to get the cart for the authenticated user or guest user
router.get("/api/tmp/cart", cartMiddleware, attachCart, async (request, response) => {
    try {
        let cart = await Cart.findOne(request.cartFilter).populate("items.productId");
        if (!cart) {
            cart = new Cart({
                ...request.cartFilter,
                items: [],
                expiresAt: request.cartFilter.guestId
                    ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                    : null
            });
            await cart.save();
        }

        return response.status(200).json({
            success: true,
            message: "Cart retrieved successfully",
            cart
        });
    } catch (error) {
        console.error("Error retrieving cart:", error);
        return response.status(500).json({ success: false, message: "Error retrieving cart" });
    }
});


//initialize cart or merge cart if user is authenticated
export const mergeCart = async (req, res, userId) => {
    try {
        const guestId = req.guestId || req.headers['x-guest-id'];
        if (!guestId) return null;

        const guestCart = await Cart.findOne({ guestId });
        if (!guestCart || guestCart.items.length === 0) return null;

        let userCart = await Cart.findOne({ userId });
        if (!userCart) {
            userCart = new Cart({ userId, items: [], expiresAt: null });
        }

        for (const guestItem of guestCart.items) {
            const existing = userCart.items.find(item =>
                item.productId.toString() === guestItem.productId.toString()
            );
            if (existing) {
                existing.quantity += guestItem.quantity;
            } else {
                userCart.items.push({
                    productId: guestItem.productId,
                    quantity: guestItem.quantity
                });
            }
        }

        await userCart.save();
        await guestCart.deleteOne();
        return userCart;
    } catch (error) {
        console.error("Error merging carts:", error);
        throw error;
    }
}

router.get("/api/cart", cartMiddleware, attachCart, async (req, res) => {
    try {
        let cart = await Cart.findOne(req.cartFilter).populate("items.productId");
        if (!cart) {
            cart = new Cart({
                ...req.cartFilter,
                items: [],
                expiresAt: req.cartFilter.guestId
                    ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                    : null
            });
            await cart.save();
        }
        return res.status(200).json({
            success: true,
            message: "Cart retrieved successfully",
            cart
        });
    } catch (error) {
        console.error("Error retrieving cart:", error);
        return res.status(500).json({ success: false, message: "Error retrieving cart" });
    }
});


// Route to get user's cart
// This route retrieves the cart data for the authenticated user
// It assumes that the user ID is stored in the request object by middleware
// and that the cart data is stored in the user's document in the database.
// It populates the product details from the pharmacy model for better response.
// If the user is not authenticated or the cart is empty, it returns appropriate error messages.
// If successful, it returns the cart data with a success message.
// The response includes the user's cart items with product details.
// The user must be authenticated to access this route, enforced by the userMiddleware.
// The userMiddleware checks if the user is authenticated and adds the user ID to the request object
// before this route handler is executed.
// If the user is not authenticated, it returns a 401 Unauthorized status.
// If the user is authenticated but the cart is empty, it returns a 404 Not Found status with a message indicating that the cart is empty.
// If the user is authenticated and the cart is not empty, it retrieves the cart data from the database,
// populates the product details, and returns a 200 OK status with the cart data.
// The response structure includes a message and the cart items
// Each cart item includes the product ID, quantity, and populated product details from the pharmacy model
// The response is in JSON format, making it easy to consume by the client-side application.
// The user must be authenticated to access this route, enforced by the userMiddleware.
// The userMiddleware checks if the user is authenticated and adds the user ID to the request object
// before this route handler is executed.
// If the user is not authenticated, it returns a 401 Unauthorized status.
// If the user is authenticated but the cart is empty, it returns a 404 Not Found status with a message indicating that the cart is empty.
// If the user is authenticated and the cart is not empty, it retrieves the cart data from the database,
// populates the product details, and returns a 200 OK status with the cart data.
// The response structure includes a message and the cart items
// Each cart item includes the product ID, quantity, and populated product details from the pharmacy model
// The response is in JSON format, making it easy to consume by the client-side application.

/**
 * @swagger
 * /api/user/cart:
 *   get:
 *     summary: Get user's cart
 *     description: Retrieve the cart data for the authenticated user.
 *     tags: [Cart]
 *     responses:
 *      200:
 *        description: Successfully retrieved cart data.
 *        content:
 *          application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartResponse'
 *      401:
 *        description: Unauthorized access. User must be authenticated.
 *      404:
 *        description: User not found or cart is empty.
 *      500:
 *        description: Internal server error while retrieving cart data.
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/AddToCartError'
 */ 
router.get("/api/user/cart", userMiddleware, async (request, response) => {
    const userId = request.user?.payload?.id || request.user?.id || request.user?._id;
    if (!userId) return response.status(401).json({ success: false, error: "Unauthorized" });

    try {
        const cart = await Cart.findOne({ userId }).populate("items.productId");
        return response.status(200).json({ success: true, message: "Cart retrieved successfully", cartData: cart?.items || [] });
    } catch (error) {
        console.error("Error retrieving cart:", error);
        return response.status(500).json({ success: false, error: "Internal server error" });
    }
});

// Route to add a product to the user's cart
// This route allows the authenticated user to add a product to their cart.
// It checks if the user is authenticated and if the product exists in the pharmacy model.
// If the user is not authenticated, it returns a 401 Unauthorized status.
// If the product does not exist, it returns a 404 Not Found status.



/**
 * @swagger
 * /api/user/cart/add:
 *   post:
 *     summary: Add a product to the user's cart    
 *     description: Add a product to the authenticated user's cart.
 *     tags: [Cart]
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/AddToCartRequest'
 *     responses:
 *       
 *       200:
 *         description: Successfully added product to cart.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AddToCartResponse'
 *       400:
 *         description: Bad request. Missing required fields or invalid data.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 * 
 *  
 */
router.post("/api/user/cart/add", userMiddleware, async (request, response) => {
    try {
        const userId = request.user?.payload?.id || request.user?.id || request.user?._id;
        const { productId, quantity = 1 } = request.body;
        if (!userId) return response.status(401).json({ success: false, error: "Login to keep track of your cart" });
        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) return response.status(400).json({ success: false, error: "Invalid product ID" });
        if (!Number.isInteger(quantity) || quantity <= 0) return response.status(400).json({ success: false, error: "Quantity must be a positive integer" });

        const exists = await pharmacy.findById(productId);
        if (!exists) return response.status(404).json({ success: false, error: "Product not found" });

        let cart = await Cart.findOne({ userId });
        if (!cart) cart = new Cart({ userId, items: [], expiresAt: null });

        const existing = cart.items.find(item => item.productId.toString() === productId);
        if (existing) existing.quantity += quantity;
        else cart.items.push({ productId: new mongoose.Types.ObjectId(productId), quantity });

        await cart.save();
        return response.status(200).json({ success: true, message: "Product added to cart successfully", cart });
    } catch (error) {
        console.error("Error adding to cart:", error);
        return response.status(500).json({ success: false, error: "Error adding to cart" });
    }
});

// Route to remove a product from the user's cart
// This route allows the authenticated user to remove a product from their cart.
// It checks if the user is authenticated and if the product exists in their cart.
// If the user is not authenticated, it returns a 401 Unauthorized status.
// If the product does not exist in the cart, it returns a 404 Not Found status

/**
 * @swagger
 * /api/user/cart/remove:
 *   post:
 *     summary: Remove a product from the user's cart
 *     description: Remove a product from the authenticated user's cart.
 *     tags: [Cart]
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/RemoveCartItemRequest'
 *     responses:
 *       200:
 *         description: Successfully removed product from cart.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RemoveCartItemResponse'
 *       400:
 *         description: Bad request. Missing required fields or invalid data.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/api/user/cart/remove", userMiddleware, async (request, response) => {
    try {
        const userId = request.user?.payload?.id || request.user?.id || request.user?._id;
        const { productId } = request.body;

        if (!userId) return response.status(401).json({ success: false, error: "Login to continue" });
        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) return response.status(400).json({ success: false, error: "Invalid product ID" });

        const cart = await Cart.findOne({ userId });
        if (!cart) return response.status(404).json({ success: false, error: "Cart not found" });

        const before = cart.items.length;
        cart.items = cart.items.filter(item => item.productId.toString() !== productId);
        if (cart.items.length === before) return response.status(404).json({ success: false, error: "Product not found in cart" });

        await cart.save();
        return response.status(200).json({ success: true, message: "Product removed from cart successfully", cart });
    } catch (error) {
        console.error("Error removing cart item:", error);
        return response.status(500).json({ success: false, error: "Error removing cart item" });
    }
});

// update the cart quantity
// This route allows the authenticated user to update the quantity of a product in their cart.
// It checks if the user is authenticated and if the product exists in their cart.

/**
 * @swagger
 * /api/user/cart/update:
 *   post:
 *     summary: Update product quantity in the user's cart
 *     description: Update the quantity of a product in the authenticated user's cart.
 *     tags: [Cart]
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/UpdateCartRequest'
 *     responses:
 *       200:
 *         description: Successfully updated product quantity in cart.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateCartResponse'
 *       400:
 *         description: Bad request. Missing required fields or invalid data.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateCartError'
 */
router.post("/api/user/cart/update", userMiddleware, async (request, response) => {
    try {
        const userId = request.user?.payload?.id || request.user?.id || request.user?._id;
        const { productId, quantity } = request.body;

        if (!userId) return response.status(401).json({ success: false, error: "Login to continue" });
        if (!productId || !mongoose.Types.ObjectId.isValid(productId)) return response.status(400).json({ success: false, error: "Invalid product ID" });
        if (!Number.isInteger(quantity) || quantity <= 0) return response.status(400).json({ success: false, error: "Quantity must be a positive integer" });

        const cart = await Cart.findOne({ userId });
        if (!cart) return response.status(404).json({ success: false, error: "Cart not found" });

        const item = cart.items.find(item => item.productId.toString() === productId);
        if (!item) return response.status(404).json({ success: false, error: "Product not found in cart" });

        item.quantity = quantity;
        await cart.save();
        return response.status(200).json({ success: true, message: "Product quantity updated successfully", cart });
    } catch (error) {
        console.error("Error updating cart item:", error);
        return response.status(500).json({ success: false, error: "Error updating cart item" });
    }
});

export default router;