const express = require('express');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myshop')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String
});

const Product = mongoose.model('Product', productSchema);


const app = express();
app.use(express.json());

// Create Product
app.post('/products', (req, res) => {
    Product.create(req.body)
    .then(newProduct => {
        res.status(201).json(newProduct);
    })
    .catch(err => {
        res.status(400).json({ error: err.message });
    });
});

// Get all products
app.get('/products', (req, res) => {
    Product.find({})
    .then(products => {
        res.status(200).json(products);
    })
    .catch(err => {
        res.status(500).json({ error: err.message });
    });
});

app.listen(5001, () => {
    console.log('Server running on http://localhost:5001');
});