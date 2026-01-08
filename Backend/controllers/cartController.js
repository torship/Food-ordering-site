import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
    try {
        // prefer authenticated user id from middleware, fallback to provided body
        const userId = req.user || req.body.userId;
        const userDats = await userModel.findOne({ _id: userId });
        const cartData = userDats.cartData || {};
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        } else {
            cartData[req.body.itemId] += 1;
        }
        await userModel.findByIdAndUpdate(userId, { cartData: cartData });
        res.json({ success: true, message: "Item added to cart" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: `${error}` });
    }

}

const removeFromCart = async (req, res) =>{
   try {
    const userId = req.user || req.body.userId;
    let userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};
    if (cartData[req.body.itemId] > 0) {
        cartData[req.body.itemId] -= 1;
        await userModel.findByIdAndUpdate(userId, { cartData: cartData });
        res.json({ success: true, message: "Item removed from cart" });

    } else {
        res.json({ success: false, message: 'Item not in cart or already zero' });
    }
   } catch (error) {
       console.log(error);
       res.json({ success:false, message:`${error}` });
   }
}

const getCart = async (req, res) => {
      try {
          const userId = req.user || req.body.userId;
          let userData = await userModel.findById(userId);
          let cartData = userData.cartData || {};
          res.json({ success:true, cartData });
      } catch (error) {
          console.log(error);
          res.json({ success:false, message:`${error}` });
      }
}

export {addToCart, removeFromCart, getCart};
 