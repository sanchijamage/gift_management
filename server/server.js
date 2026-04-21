const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const errorHandler = require('./middleware/errorHandler');
const seedProducts = require('./seed/seedProducts');

// Load environment variables from .env file
dotenv.config();

const app = express();

// Connect to MongoDB
connectDB()
  .then(async () => {
    // Seed sample data only when collection is empty
    await seedProducts();
  })
  .catch((err) => {
    console.error('Error during DB connection/seed:', err.message);
  });

// Enable CORS for all origins (for development)
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);

// Parse JSON bodies
app.use(express.json());

// Basic health check route
app.get('/', (req, res) => {
  res.send('Gift Shop API is running');
});

// Product routes
app.use('/api/products', productRoutes);

// Category routes
app.use('/api/categories', categoryRoutes);

// Error handling middleware (should be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

