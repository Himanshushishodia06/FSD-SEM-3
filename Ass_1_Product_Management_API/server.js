const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 999.99, quantity: 10 },
    { id: 2, name: 'T-Shirt', category: 'Clothing', price: 19.99, quantity: 50 },
    { id: 3, name: 'Headphones', category: 'Electronics', price: 79.99, quantity: 25 },
    { id: 4, name: 'Backpack', category: 'Accessories', price: 49.99, quantity: 15 },
    { id: 5, name: 'Watch', category: 'Accessories', price: 129.99, quantity: 8 }
];

function parseProductId(id) {
    if (!/^\d+$/.test(id)) {
        return null;
    }

    const productId = Number(id);
    return Number.isSafeInteger(productId) && productId > 0 ? productId : null;
}

function validateProductFields(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return 'Request body must be a JSON object';
    }

    if (typeof body.name !== 'string' || body.name.trim() === '') {
        return 'name must be a non-empty string';
    }

    if (typeof body.category !== 'string' || body.category.trim() === '') {
        return 'category must be a non-empty string';
    }

    if (typeof body.price !== 'number' || !Number.isFinite(body.price) || body.price < 0) {
        return 'price must be a non-negative number';
    }

    if (!Number.isInteger(body.quantity) || body.quantity < 0) {
        return 'quantity must be a non-negative integer';
    }

    return null;
}

function getProductId(req, res) {
    const id = parseProductId(req.params.id);
    if (id === null) {
        res.status(400).json({ error: 'Product ID must be a positive integer' });
        return null;
    }

    return id;
}

app.get('/products', (req, res) => {
    res.status(200).json(products);
});

app.get('/products/category/:category', (req, res) => {
    const category = req.params.category.toLowerCase();
    const matchingProducts = products.filter(
        (product) => product.category.toLowerCase() === category
    );

    if (matchingProducts.length === 0) {
        return res.status(404).json({
            error: `No products found in category '${req.params.category}'`
        });
    }

    return res.status(200).json(matchingProducts);
});

app.get('/products/:id', (req, res) => {
    const id = getProductId(req, res);
    if (id === null) {
        return;
    }

    const product = products.find((item) => item.id === id);
    if (!product) {
        return res.status(404).json({ error: `Product with ID ${id} not found` });
    }

    return res.status(200).json(product);
});

app.post('/products', (req, res) => {
    const validationError = validateProductFields(req.body);
    if (validationError) {
        return res.status(400).json({ error: validationError });
    }

    const nextId = products.reduce((maxId, product) => Math.max(maxId, product.id), 0) + 1;
    const product = {
        id: nextId,
        name: req.body.name.trim(),
        category: req.body.category.trim(),
        price: req.body.price,
        quantity: req.body.quantity
    };

    products.push(product);
    return res.status(201).json(product);
});

app.put('/products/:id', (req, res) => {
    const id = getProductId(req, res);
    if (id === null) {
        return;
    }

    const productIndex = products.findIndex((item) => item.id === id);
    if (productIndex === -1) {
        return res.status(404).json({ error: `Product with ID ${id} not found` });
    }

    const validationError = validateProductFields(req.body);
    if (validationError) {
        return res.status(400).json({ error: validationError });
    }

    const updatedProduct = {
        id,
        name: req.body.name.trim(),
        category: req.body.category.trim(),
        price: req.body.price,
        quantity: req.body.quantity
    };

    products[productIndex] = updatedProduct;
    return res.status(200).json(updatedProduct);
});

app.delete('/products/:id', (req, res) => {
    const id = getProductId(req, res);
    if (id === null) {
        return;
    }

    const productIndex = products.findIndex((item) => item.id === id);
    if (productIndex === -1) {
        return res.status(404).json({ error: `Product with ID ${id} not found` });
    }

    products.splice(productIndex, 1);
    return res.status(200).json({ message: `Product with ID ${id} deleted successfully` });
});

app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({ error: 'Invalid JSON request body' });
    }

    return next(error);
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Product API is running at http://localhost:${port}`);
    });
}

module.exports = app;
