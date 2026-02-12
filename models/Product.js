const { mongoose } = require("mongoose")

const productSchema=new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
},{Timestamps:true});

const Product= mongoose.model("Product",productSchema);
module.exports=Product;