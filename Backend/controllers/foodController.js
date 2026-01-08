import FoodModel from "../models/FoodModel.js";
import fs from "fs";  


// ADD Food Item 
const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    const food = new FoodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    });
    try {
        await food.save();
        res.status(201).json({ success:true, message: "Food added", food });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success:false, message:`${error}` });
    }

};


const listFood = async (req, res) => {

    try {
        const foods = await FoodModel.find({});
        res.status(200).json({ success:true, data:foods });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success:false, message:`${error}` });
    } 
};


const removeFood = async (req, res) => {
   try {
    const food =  await FoodModel.findById(req.body.id);
    fs.unlinkSync(`uploads/${food.image}`,()=>{});
    await FoodModel.findByIdAndDelete(req.body.id);
    res.status(200).json({ success:true, message:"Food item removed" });
   } catch (error) {
    console.log(error);
    res.status(500).json({ success:false, message:`${error}` });
   }
}

export { addFood, listFood, removeFood };