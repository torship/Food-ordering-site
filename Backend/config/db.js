import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://shouvikchand07092005:HFbgqmMrqDOHhGZG@cluster0.zcj50bj.mongodb.net/food_del")
    .then(()=>console.log("database connected"))
}
