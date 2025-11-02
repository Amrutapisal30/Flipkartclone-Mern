const express = require('express')
const mongoose = require('mongoose')
const cors=require("cors")
const app = express()
const ProductDetails = require('./product.js')
const bodyParser = require('body-parser')

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

app.use(cors())
mongoose.connect("mongodb://localhost:27017/810")

app.get('/', function(req, res) {
    res.send("Hello world")
})

//1.get all records
 app.get("/list",async(req,res)=>
 {
   try{
         const stud = await ProductDetails.find()
        res.send(stud)
    }catch(error)
     {
         console.log(error)
     }
})

// 2.get specific data
app.get("/list/:id",async(req,res)=>
    {
        try{
            const info = await ProductDetails.findById(req.params.id);
            res.send(info)
        }catch(error)
        {
            res.status(500).send(error.message);
        }
})

// 3.
app.get('/product', async (req, res) => {
    try {
      const Students = await ProductDetails.find();
      res.json(Students);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  // 4. Get product by ID
app.get('/product/:id', async (req, res) => {
    try {
      const student = await ProductDetails.findById(req.params.id);
      res.json(student);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

//5. to search a name
app.get('/product/name/:name', async (req, res) => {
    try {
        const name = req.params.name;
        const student = await ProductDetails.find({ name: name });
        res.send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

//search product by price
//search product by price between 10000 to 20000
//search product by brand and category and price-5000

app.delete('/delete/:id',async(req,res)=>
{
    try{
        const data=await ProductDetails.findByIdAndDelete(req.params.id);
        res.send("record deleted");
    }
    catch(error)
    {
        res.status(404).send({message:"student not found"});
    }
});

app.put('/update/:id',async(req,res)=>
{
    try{
        const data=await ProductDetails.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.send("record update")
    }catch(error){
        res.send(404).send({message:"student not found"})
    }
})

app.post('/create', async (req, res) => {
    try {
        const data = new ProductDetails(req.body)
        await data.save()
        res.status(201).send(data)
    } catch (err) {
        console.log(err)
    }
})


app.listen(5008)
console.log("Server listening")
