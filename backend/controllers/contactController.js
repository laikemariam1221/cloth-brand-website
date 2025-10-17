const Message = require('../models/Message');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ success: false, error: 'Missing required fields' });
    const doc = await Message.create({ name, email, message });
    return res.json({ success: true, entry: { id: doc._id.toString(), name: doc.name, email: doc.email, message: doc.message, createdAt: doc.createdAt } });
  } catch (err) {
    console.error('Contact submit error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

exports.listMessages = async (req, res) => {
  try {
    const docs = await Message.find().sort({ createdAt: -1 }).lean();
    const out = docs.map(d => ({ id: d._id.toString(), name: d.name, email: d.email, message: d.message, createdAt: d.createdAt }));
    return res.json(out);
  } catch (err) {
    console.error('Contact list error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const id = req.params.id;
    await Message.deleteOne({ _id: id });
    return res.json({ success: true });
  } catch (err) {
    console.error('Contact delete error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// No-op: file fallback removed, all messages are now stored in MongoDB only
