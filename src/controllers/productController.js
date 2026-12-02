import { Product } from '../models/Product.js';
import { SEED_PRODUCTS } from '../data/seedProducts.js';

export async function getProducts(req, res, next) {
  try {
    const { category, metal, search, sort } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (metal && metal !== 'All Metals') {
      filter.metal = metal;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: regex }, { gemstone: regex }, { metal: regex }];
    }

    let count = await Product.countDocuments();
    if (count === 0 && Object.keys(filter).length === 0) {
      await Product.insertMany(SEED_PRODUCTS);
      count = SEED_PRODUCTS.length;
    }

    let query = Product.find(filter);
    if (sort === 'price-asc') query = query.sort({ price: 1 });
    else if (sort === 'price-desc') query = query.sort({ price: -1 });
    else query = query.sort({ createdAt: 1 });

    const products = await query.exec();
    res.json(products);
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Jewelry piece not found' });
    }
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}
