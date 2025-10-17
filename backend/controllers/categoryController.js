const Category = require('../models/Category');

exports.listCategories = async (req, res) => {
  try {
    const cats = await Category.find().sort({ name: 1 });
    return res.json(cats);
  } catch (err) {
    console.error('Category list error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

exports.createCategory = async (req, res) => {
  try {
    // Diagnostic logging to help debug 401 / routing issues
    try {
      console.log('createCategory invoked');
      console.log('Remote IP:', req.ip || req.connection && req.connection.remoteAddress);
      console.log('Request path:', req.originalUrl || req.path);
      console.log('Request method:', req.method);
      // Log a subset of headers - avoid spamming secrets
      console.log('Auth header:', req.headers && req.headers.authorization);
      console.log('Content-Type header:', req.headers && req.headers['content-type']);
      console.log('Request body:', req.body);
    } catch (logErr) {
      console.error('Error while logging request in createCategory:', logErr && logErr.message ? logErr.message : logErr);
    }

    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    const cat = new Category({ name, slug });
    await cat.save();
    console.log('Category created with id:', cat._id);
    return res.status(201).json(cat);
  } catch (err) {
    console.error('Category create error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    const cat = await Category.findByIdAndUpdate(req.params.id, { name, slug }, { new: true });
    if (!cat) return res.status(404).json({ error: 'Not found' });
    return res.json(cat);
  } catch (err) {
    console.error('Category update error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    console.error('Category delete error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
