require("dotenv").config();
const express=require("express");
const mongoose=require("mongoose");
const app=express();
const port=process.env.PORT||3000;
app.use(express.json());

async function dbconnection(){
    try{
const url=process.env.URL;
await mongoose.connect(url);
console.log("connected");

    }
    catch(err){
        console.log(err);
        
    }
}
dbconnection();

//models
const Product=require("./models/Product");

//routes
//create product
app.post("/products",async(req,res)=>{
    try{
        const {name,category,price}=req.body;   
        if(!name || !category || !price){
            return res.status(400).json({
                msg:"all fields are required"
            });
        }

        const product=await Product.create({
            name,
            category,   
            price
        });
        res.status(201).json({
            msg:"product created",
            data:product
        });
        console.log("done");
        
    }
    catch(err){
        console.log(err);
    }
});



//get  products
app.get("/products",async(req,res)=>{
    try{
        const products=await Product.find(req.query);
        res.status(200).json( {
    msg:"products retrieved",
    data:products
});
    }       
    catch(err){
        console.log(err);
    }});













    
    app.listen(port,()=>{
    console.log("server running on port "+ port)
})