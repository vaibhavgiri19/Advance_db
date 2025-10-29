const express = require('express');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myshop')
  .then(() => console.log(' MongoDB Connected'))
  .catch(err => console.error(' MongoDB connection error:', err));

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String
});

const Product = mongoose.model('Product', productSchema);

const app = express();
app.use(express.json());

app.post('/products',(req,res)=>{
  Product.create(req.body)
  .then(newProduct=>{
    res.status(201).json(newProduct)
  })
  .catch(newProduct=>{
    res.status(404).json({err:err.message})
  })
})

app.get('/products',(req,res)=>{
  Product.find({})
  .then(product=>{
    res.status(200).json(product)
  })
  .catch(product=>{
    res.status(404).json({err:err.message})
  })
})





app.listen(5000, () => {
  console.log('🚀 Server running on http://localhost:5000');
});
