const mongoose = require('mongoose');
let Product;
try {
  Product = require('../models/Product');
} catch (e) {
  Product = null;
}

// In-memory fallback store
const memoryStore = {
  products: [],
  nextId: 1,
};

function isDbAvailable() {
  return Product && mongoose.connection && mongoose.connection.readyState === 1;
}

// Flush in-memory products to MongoDB once connection becomes available
async function flushMemoryToDb() {
  if (!Product) return;
  if (!memoryStore.products.length) return;
  if (!mongoose.connection || mongoose.connection.readyState !== 1) return;

  try {
    console.log('Flushing in-memory products to MongoDB...', memoryStore.products.length);
    for (const p of memoryStore.products) {
      // Remove placeholder numeric _id if present
      const { _id, ...rest } = p;
      const doc = new Product(rest);
      await doc.save();
    }
    // clear memory store after migration
    memoryStore.products = [];
    memoryStore.nextId = 1;
    console.log('Flush complete.');
  } catch (err) {
    console.error('Failed to flush memory products to DB:', err && err.message ? err.message : err);
  }
}

module.exports.flushMemoryToDb = flushMemoryToDb;

exports.getAllProducts = async (req, res) => {
  if (isDbAvailable()) {
    const products = await Product.find();
    return res.json(products);
  }
  return res.json(memoryStore.products);
};

exports.getProductById = async (req, res) => {
  if (isDbAvailable()) {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Not found' });
    return res.json(product);
  }
  const p = memoryStore.products.find(x => String(x._id) === String(req.params.id));
  if (!p) return res.status(404).json({ error: 'Not found' });
  return res.json(p);
};

exports.createProduct = async (req, res) => {
  if (isDbAvailable()) {
    const product = new Product(req.body);
    await product.save();
    return res.status(201).json(product);
  }
  const newProduct = { ...req.body, _id: memoryStore.nextId++ };
  memoryStore.products.push(newProduct);
  return res.status(201).json(newProduct);
};

exports.updateProduct = async (req, res) => {
  if (isDbAvailable()) {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Not found' });
    return res.json(product);
  }
  const idx = memoryStore.products.findIndex(x => String(x._id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  memoryStore.products[idx] = { ...memoryStore.products[idx], ...req.body };
  return res.json(memoryStore.products[idx]);
};

exports.deleteProduct = async (req, res) => {
  if (isDbAvailable()) {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Not found' });
    return res.json({ success: true });
  }
  const idx = memoryStore.products.findIndex(x => String(x._id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  memoryStore.products.splice(idx, 1);
  return res.json({ success: true });
};
