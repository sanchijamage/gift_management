const express = require('express');
const { getAllCategories, createCategory } = require('../controllers/categoryController');

const router = express.Router();

// GET /api/categories - fetch all categories
router.get('/', getAllCategories);

// POST /api/categories - create a new category
router.post('/', createCategory);

module.exports = router;

