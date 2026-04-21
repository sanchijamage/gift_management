const express = require('express');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const router = express.Router();

// GET /api/products - fetch all products (with optional filters)
router.get('/', getAllProducts);

// POST /api/products - create a new product
router.post('/', createProduct);

// GET /api/products/:id - fetch a single product by id
router.get('/:id', getProductById);

// PUT /api/products/:id - update a product
router.put('/:id', updateProduct);

// DELETE /api/products/:id - delete a product
router.delete('/:id', deleteProduct);

module.exports = router;


