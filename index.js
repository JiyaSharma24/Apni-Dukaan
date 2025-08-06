const express= require("express");
const app =express();
const port= 3000;
const Product = require("./models/product");
const path = require("path");
const mongoose= require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/ourshop")
.then(()=> console.log( " connect to db"))
.catch((err)=>console.log("error :", err));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.get("/", (req,res)=>{
    res.send("jai siya ram");
});
//  index route to display the data
app.get("/Product", async(req,res)=>{
    const allProduct= await Product.find({});
    res.render("products/index",{allProduct});
})
//  to send request for  new product
app.get('/Product/new',(req,res)=>{
    res.render('products/new');
});
//  show route to tell more data about specific product
//  first find id from the url and then find detail in db and render it
app.get("/Product/:id", async(req,res)=>{
    const {id }= req.params; 
    const product= await Product.findById(id);
    res.render("products/show", {product});});
// to save the form data
app.post('/Product', async (req,res)=>{
const newproduct = new Product(req.body.product);
    await newproduct.save();
    console.log("Saved product:", newproduct);
res.redirect('/Product');
});
//  to display all product
app.get('/Product',async(req,res)=>{
const allProduct = await Product.find({});
 console.log("Fetched products from DB:", allProduct); 
res.render('product/index', {allProduct});
})

app.listen(port,()=>{
console.log (`app is listening to port ${port}`);
}) ;