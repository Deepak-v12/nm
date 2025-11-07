const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = 'mongodb://localhost:27017/amazonCloneDB';

app.use(cors());
app.use(express.json());

// --- MongoDB Connection ---
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    seedDatabase();
  })
  .catch(err => console.error('Could not connect to MongoDB', err));

// --- Mongoose Schema ---
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true, index: true },
  brand: { type: String, required: true },
  imageUrl: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 5 },
  numReviews: { type: Number, required: true, default: 0 },
});

const Product = mongoose.model('Product', productSchema);

// --- Database Seeding ---
const seedProducts = [
    // Electronics
    { name: 'Echo Dot (5th Gen)', description: 'Our most popular smart speaker with Alexa. Features a sleek design and improved audio for vibrant sound anywhere in your home.', price: 49.99, category: 'Electronics', brand: 'Amazon', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Echo+Dot', rating: 4.7, numReviews: 189772 },
    { name: 'Kindle Paperwhite (16 GB)', description: 'Now with a 6.8" display and thinner borders, adjustable warm light, up to 10 weeks of battery life, and 20% faster page turns.', price: 139.99, category: 'Electronics', brand: 'Amazon', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Kindle', rating: 4.8, numReviews: 95432 },
    { name: 'Sony WH-1000XM5 Wireless Headphones', description: 'Industry leading noise canceling with two processors controlling 8 microphones. Auto Noise Canceling Optimizer for automatically optimizing noise cancelation based on your wearing conditions and environment.', price: 398.00, category: 'Electronics', brand: 'Sony', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Sony+Headphones', rating: 4.6, numReviews: 12543 },
    { name: 'Apple MacBook Air M2 Chip', description: 'The 13.6-inch Liquid Retina display features over 500 nits of brightness, P3 wide color, and support for 1 billion colors. So everything you do looks brilliant.', price: 1099.00, category: 'Electronics', brand: 'Apple', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=MacBook+Air', rating: 4.9, numReviews: 3456 },
    { name: 'Samsung 65" Class QLED 4K TV', description: 'QUANTUM PROCESSOR 4K: Elevate your picture to 4K with machine based AI. 100% COLOR VOLUME WITH QUANTUM DOT: A billion stay-true shades of breathtaking color.', price: 997.99, category: 'Electronics', brand: 'Samsung', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Samsung+TV', rating: 4.5, numReviews: 8791 },

    // Books
    { name: 'Atomic Habits by James Clear', description: 'An easy and proven way to build good habits and break bad ones. Tiny Changes, Remarkable Results.', price: 13.79, category: 'Books', brand: 'Penguin Random House', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Atomic+Habits', rating: 4.8, numReviews: 88765 },
    { name: 'The Lord of the Rings by J.R.R. Tolkien', description: 'A single-volume edition of the classic fantasy epic. One Ring to rule them all, One Ring to find them, One Ring to bring them all and in the darkness bind them.', price: 22.50, category: 'Books', brand: 'Mariner Books', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=LOTR', rating: 4.9, numReviews: 45123 },
    { name: 'Dune by Frank Herbert', description: 'The stunning blend of adventure and mysticism, environmentalism and politics, Dune won the first Nebula Award, shared the Hugo Award, and formed the basis of what is undoubtedly the grandest epic in science fiction.', price: 9.99, category: 'Books', brand: 'Ace Books', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Dune', rating: 4.7, numReviews: 34211 },
    { name: 'To Kill a Mockingbird by Harper Lee', description: 'A gripping, heart-wrenching, and wholly remarkable tale of coming-of-age in a South poisoned by virulent prejudice, it views a world of great beauty and savage inequities through the eyes of a young girl, as her father—a crusading local lawyer—risks everything to defend a black man unjustly accused of a terrible crime.', price: 7.99, category: 'Books', brand: 'HarperCollins', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Mockingbird', rating: 4.8, numReviews: 65432 },

    // Home & Kitchen
    { name: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker', description: '7-IN-1 FUNCTIONALITY: Pressure cook, slow cook, rice cooker, yogurt maker, steamer, sauté pan and food warmer.', price: 89.00, category: 'Home & Kitchen', brand: 'Instant Pot', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Instant+Pot', rating: 4.7, numReviews: 154321 },
    { name: 'Keurig K-Classic Coffee Maker', description: 'The Keurig K-Classic Coffee Maker brews a rich, smooth, and delicious cup every time with the quality you expect from Keurig.', price: 109.99, category: 'Home & Kitchen', brand: 'Keurig', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Keurig', rating: 4.6, numReviews: 78901 },
    { name: 'Lodge 10.25 Inch Cast Iron Skillet', description: 'Seasoned with 100% natural vegetable oil for an easy-release finish. Unparalleled in heat retention and even heating.', price: 19.90, category: 'Home & Kitchen', brand: 'Lodge', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Lodge+Skillet', rating: 4.7, numReviews: 112453 },
    { name: 'Bedsure Queen Comforter Set', description: 'Expertly crafted from 100% brushed microfiber, this comforter set offers a soft and cozy feel, ensuring a comfortable sleep all year round.', price: 45.99, category: 'Home & Kitchen', brand: 'Bedsure', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Comforter', rating: 4.5, numReviews: 98765 },

    // Apparel
    { name: 'Carhartt Men\'s Loose Fit T-Shirt', description: 'Durable and comfortable, this men\'s heavyweight t-shirt is made of 100% cotton jersey knit and features a rib-knit crewneck and a tagless neck label.', price: 16.99, category: 'Apparel', brand: 'Carhartt', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Carhartt+T-Shirt', rating: 4.6, numReviews: 132456 },
    { name: 'Levi\'s Men\'s 501 Original Fit Jeans', description: 'The original blue jean since 1873. The original straight fit jean. Sits at waist, regular fit through thigh with a straight leg.', price: 49.99, category: 'Apparel', brand: 'Levi\'s', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Levi+Jeans', rating: 4.5, numReviews: 54321 },
    { name: 'Amazon Essentials Women\'s Classic-Fit Long-Sleeve T-Shirt', description: 'A wardrobe must-have, this pack of two classic-fit long-sleeve crewneck tees features a comfortable cotton blend and a straight hem for easy, everyday wear.', price: 18.50, category: 'Apparel', brand: 'Amazon Essentials', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=Amazon+T-Shirt', rating: 4.4, numReviews: 87654 },
    { name: 'Under Armour Men\'s Tech 2.0 Short-Sleeve T-Shirt', description: 'UA Tech fabric is quick-drying, ultra-soft & has a more natural feel. Material wicks sweat & dries really fast.', price: 25.00, category: 'Apparel', brand: 'Under Armour', imageUrl: 'https://via.placeholder.com/300x300.png/000000/FFFFFF?text=UA+T-Shirt', rating: 4.7, numReviews: 99876 },
];

async function seedDatabase() {
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    console.log('No products found. Seeding database...');
    try {
      await Product.insertMany(seedProducts);
      console.log('Database seeded successfully');
    } catch (err) {
      console.error('Error seeding database', err);
    }
  } else {
    console.log('Database already contains products. Skipping seed.');
  }
}

// --- API Endpoints ---

// GET /api/products - Fetch all products with optional filtering
app.get('/api/products', async (req, res) => {
  try {
    const { category, brand, rating } = req.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }
    if (brand) {
      filter.brand = brand;
    }
    if (rating) {
      filter.rating = { $gte: Number(rating) };
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products', error: err.message });
  }
});

// GET /api/products/:id - Fetch a single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching product', error: err.message });
  }
});

// GET /api/categories - Fetch all unique categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching categories', error: err.message });
  }
});


// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
