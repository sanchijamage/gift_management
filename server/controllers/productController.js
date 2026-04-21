const Product = require('../models/Product');

// Build a dynamic query object based on request query params
const buildProductQuery = (queryParams) => {
  const { category, minPrice, maxPrice, search } = queryParams;
  const query = {};

  if (category) {
    query.category = category;
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) {
      query.price.$gte = Number(minPrice);
    }
    if (maxPrice) {
      query.price.$lte = Number(maxPrice);
    }
  }

  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }

  return query;
};

// Build sort option from query params
const buildProductSort = (queryParams) => {
  const { sort } = queryParams;

  // Default: newest first
  if (!sort || sort === 'default') {
    return { createdAt: -1 };
  }

  if (sort === 'price_asc') {
    return { price: 1 };
  }

  if (sort === 'price_desc') {
    return { price: -1 };
  }

  return { createdAt: -1 };
};

// Get all products (with optional filters)
const getAllProducts = async (req, res, next) => {
  try {
    const query = buildProductQuery(req.query);
    const sort = buildProductSort(req.query);

    const products = await Product.find(query)
      .populate('category')
      .sort(sort);

    res.json(products);
  } catch (error) {
    next(error);
  }
};

// Get product by ID
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate('category');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Create a new product
const createProduct = async (req, res, next) => {
  try {
    const { name, price, description, category, image, stock } = req.body;

    if (!name || price == null || !category) {
      return res
        .status(400)
        .json({ message: 'Name, price and category are required' });
    }

    const product = await Product.create({
      name: name.trim(),
      price,
      description: description || '',
      category,
      image: image || '',
      stock: stock != null ? stock : 0,
    });

    const populated = await product.populate('category');
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

// Update a product
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).populate('category');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Delete a product
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};


