import userModel from "../models/userModel.js";
import orderModel from "../models/orderModel.js";
import Stripe from "stripe";

// Initialize Stripe with better error handling
let stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const palceOrder = async (req, res) => {

    const frontend_url = "http://localhost:5173";  

   try {
    // prefer authenticated user id from middleware
    const userId = req.user || req.body.userId;
    const items = req.body.items || req.body.itemId || [];
    const amount = Number(req.body.amount) || 0;
    const address = req.body.address;

    const newOrder = new orderModel({
        userid: userId,
        items: items,
        amount: amount,
        address: address,
    });

     await newOrder.save();
     // clear user's cart if userId available
     if (userId) await userModel.findByIdAndUpdate(userId, {cartData:{}});
    
     const line_items = items.map((item)=>({
        price_data:{
            currency:"inr",
            product_data:{
                name:item.name,
            },
            unit_amount:item.price * 100 * 80

        },
         quantity:item.quantity
     }))


     line_items.push({
        price_data:{
            currency:"inr",
            product_data:{
                name:"Delivery Charges",
            },
            unit_amount:2 * 100 * 80
        },
            quantity:1
        
     })

        const session = await stripe.checkout.sessions.create({
            line_items: line_items,
            mode: 'payment',
            success_url: `${frontend_url}/varify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${frontend_url}/varify?success=false&orderId=${newOrder._id}`
        })

        res.json({ success:true, session_url: session.url});
   } catch (error) {
     console.log(error);
     res.status(500).json({ success:false, message:`${error}` });
     
   }
};


const varifyOrder = async(req, res) =>{
  const { success, orderId } = req.body;
  try {
     if(success == "true"){
        await orderModel.findByIdAndUpdate(orderId,{payment:true});
        res.json({ success:true, message:"Payment varified and order placed successfully" });
     }else{
        await orderModel.findByIdAndDelete(orderId);
        res.json({ success:false, message:"Payment failed, order cancelled" });
     }
  } catch (error) {
    console.log(error);
    res.status(500).json({ success:false, message:`${error}` });
  }
}



const userOrders = async(req, res) =>{
  try {
    const orders = await orderModel.find({userId: req.body.userId})
    res.json({ success:true, data:orders });
  } catch (error) {
   console.log(error);
   res.status(500).json({ success:false, message:`${error}` });
  }
}


export { palceOrder, varifyOrder, userOrders };


 