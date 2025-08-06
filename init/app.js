
const mongoose= require( "mongoose");
const initData = require( "./data.js");

const Product = require("../models/product.js");
console.log("product is:",Product);
const Mongo_url=  "mongodb://127.0.0.1:27017/ourshop";
mongoose.connect(Mongo_url)
.then(()=> console.log("connected to db"))
.catch((err)=> console.log("error", err));

const initDB= async()=>{
    try{
    await Product.deleteMany({});
    await Product.insertMany(initData.data);
    console.log("data was initialized");}
    catch(err){
        console.log("error:",err);
    }
};
initDB();