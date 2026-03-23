const express = require('express');
const app = express();
const port = 3000;

const products = [
    { id: 1, name: "Laptop", price: 2500 },
    { id: 2, name: "SmartPhone", price: 1500 },
    { id: 3, name: "Headphones", price: 200 }
];

app.get('/', (req, res) => {
    res.send('Main Page');
});

app.get('/contact', (req, res) => {
    res.send('Contact: productspage@gmail.com');
})

app.get('/products', (req, res) => {
    res.json(products);
})

app.get('/products/:id', (req, res) => {
    const productId = req.params.id;
    res.send(`Product with id: ${productId}`);
})

app.listen(port, () => {
    console.log(`Server Started On Port: ${port}`);
});