const Product = require('../models/Product');
const Category = require('../models/Category');

// Basic seed data for categories
const sampleCategories = [
  { name: 'Housewarming', image: '' },
  { name: 'Anniversary', image: '' },
  { name: 'Birthday', image: '' },
  { name: 'Others', image: '' },
];

// Basic seed data for 8–10 gift products
const sampleProducts = [
  {
    name: 'Lavender Scented Candle',
    price: 19.99,
    description: 'A calming lavender soy candle in a frosted glass jar.',
    categoryName: 'Housewarming',
    image: 'https://images.pexels.com/photos/3097880/pexels-photo-3097880.jpeg',
    stock: 25,
  },
  {
    name: 'Pastel Gift Box Set',
    price: 29.99,
    description: 'Elegant pastel gift boxes perfect for birthdays and celebrations.',
    categoryName: 'Birthday',
    image: 'https://images.pexels.com/photos/264787/pexels-photo-264787.jpeg',
    stock: 15,
  },
  {
    name: 'Rose Gold Bracelet',
    price: 39.99,
    description: 'Delicate rose gold bracelet with minimalist charm.',
    categoryName: 'Anniversary',
    image: 'https://images.pexels.com/photos/1158438/pexels-photo-1158438.jpeg',
    stock: 10,
  },
  {
    name: 'Cozy Knit Throw',
    price: 49.99,
    description: 'Soft pastel knit throw blanket for cozy evenings.',
    categoryName: 'Housewarming',
    image: 'https://images.pexels.com/photos/3738088/pexels-photo-3738088.jpeg',
    stock: 8,
  },
  {
    name: 'Floral Ceramic Mug',
    price: 14.99,
    description: 'Hand-painted floral ceramic mug with gold rim.',
    categoryName: 'Housewarming',
    image: 'https://images.pexels.com/photos/7691531/pexels-photo-7691531.jpeg',
    stock: 40,
  },
  {
    name: 'Pastel Stationery Kit',
    price: 24.99,
    description: 'Notebook, pens, and stickers in soft pastel colors.',
    categoryName: 'Others',
    image: 'https://images.pexels.com/photos/4467852/pexels-photo-4467852.jpeg',
    stock: 20,
  },
  {
    name: 'Mini Succulent Trio',
    price: 22.5,
    description: 'Three mini succulents in pastel ceramic pots.',
    categoryName: 'Housewarming',
    image: 'https://images.pexels.com/photos/450327/pexels-photo-450327.jpeg',
    stock: 18,
  },
  {
    name: 'Luxury Bath Bomb Box',
    price: 34.99,
    description: 'Set of six pastel bath bombs with essential oils.',
    categoryName: 'Anniversary',
    image: 'https://images.pexels.com/photos/3738374/pexels-photo-3738374.jpeg',
    stock: 12,
  },
];

const seedProducts = async () => {
  const productCount = await Product.countDocuments();

  if (productCount > 0) {
    return;
  }

  // Create categories if not present
  const existingCategories = await Category.find();
  let categoriesByName = {};

  if (existingCategories.length === 0) {
    const created = await Category.insertMany(sampleCategories);
    created.forEach((cat) => {
      categoriesByName[cat.name] = cat._id;
    });
    console.log('Sample categories seeded');
  } else {
    existingCategories.forEach((cat) => {
      categoriesByName[cat.name] = cat._id;
    });
  }

  // Map products to use category ObjectId
  const productsToInsert = sampleProducts.map((p) => ({
    name: p.name,
    price: p.price,
    description: p.description,
    category: categoriesByName[p.categoryName],
    image: p.image,
    stock: p.stock,
  }));

  await Product.insertMany(productsToInsert);
  console.log('Sample products seeded');
};

module.exports = seedProducts;


