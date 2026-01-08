import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({
    userid: {type: String, required: true},
    items: {type: Array, required: true},
    amount: {type: Number, required: true},
    // allow address to be an object (frontend sends address object)
    address: {type: mongoose.Schema.Types.Mixed, required: true},
    status: {type: String, default: "Food processing"},
    date: {type: Date, default: Date.now()},
    payment:{type:Boolean,default:false}
})

const OrderModel = mongoose.models.order || mongoose.model("orders", orderSchema);

export default OrderModel;