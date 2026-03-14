const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read data
const readData = async (filename) => {
    try {
        const filePath = path.join(__dirname, 'data', filename);
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${filename}:`, error);
        return null;
    }
};

// Helper function to write data
const writeData = async (filename, data) => {
    try {
        const filePath = path.join(__dirname, 'data', filename);
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error(`Error writing to ${filename}:`, error);
        return false;
    }
}

// Routes

// Get all products
app.get('/api/products', async (req, res) => {
    const products = await readData('products.json');
    if (products) {
        res.json(products);
    } else {
        res.status(500).json({ message: 'Error fetching products' });
    }
});

// Get single product details
app.get('/api/products/:id', async (req, res) => {
    const products = await readData('products.json');
    if (products) {
        const product = products.find(p => p.id === parseInt(req.params.id));
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } else {
        res.status(500).json({ message: 'Error fetching product' });
    }
});

// Get user profile (including cart and wishlist)
app.get('/api/user', async (req, res) => {
    const user = await readData('users.json');
    if (user) {
        res.json(user);
    } else {
         res.status(500).json({ message: 'Error fetching user data' });
    }
});

// Add to Cart
app.post('/api/user/cart', async (req, res) => {
    const { productId } = req.body;
    const user = await readData('users.json');
    const products = await readData('products.json');

    if (!user || !products) {
        return res.status(500).json({ message: 'Server error' });
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    // Check if item already in cart
    const cartItem = user.cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
         user.cart.push({ ...product, quantity: 1 });
    }

    const success = await writeData('users.json', user);
    if (success) {
        res.json(user.cart);
    } else {
        res.status(500).json({ message: 'Failed to update cart' });
    }
});

// Remove from Cart
app.delete('/api/user/cart/:productId', async (req, res) => {
     const productId = parseInt(req.params.productId);
     const user = await readData('users.json');

     if (!user) {
         return res.status(500).json({ message: 'Server error' });
     }

     user.cart = user.cart.filter(item => item.id !== productId);

     const success = await writeData('users.json', user);
     if (success) {
         res.json(user.cart);
     } else {
         res.status(500).json({ message: 'Failed to update cart' });
     }
});

// Add to wishlist
app.post('/api/user/wishlist', async (req, res) => {
    const { productId } = req.body;
    const user = await readData('users.json');
    const products = await readData('products.json');

    if (!user || !products) {
        return res.status(500).json({ message: 'Server error' });
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
         return res.status(404).json({ message: 'Product not found' });
    }

    const isInWishlist = user.wishlist.some(p => p.id === productId);
    if (!isInWishlist) {
        user.wishlist.push(product);
    }

    const success = await writeData('users.json', user);
    if (success) {
        res.json(user.wishlist);
    } else {
        res.status(500).json({ message: 'Failed to update wishlist' });
    }
});

// Remove from wishlist
app.delete('/api/user/wishlist/:productId', async (req, res) => {
     const productId = parseInt(req.params.productId);
     const user = await readData('users.json');

     if (!user) {
         return res.status(500).json({ message: 'Server error' });
     }

     user.wishlist = user.wishlist.filter(p => p.id !== productId);

     const success = await writeData('users.json', user);
     if (success) {
         res.json(user.wishlist);
     } else {
         res.status(500).json({ message: 'Failed to update wishlist' });
     }
});

// Default route
app.get('/', (req, res) => {
    res.send('E-Commerce API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
