const path = require('path');
const fs = require('fs');

exports.uploadImage = (req, res) => {
  try {
    console.log('Upload request received');
    if (!req.file) {
      console.warn('No file in upload request', { body: req.body });
      return res.status(400).json({ error: 'No file uploaded' });
    }
    console.log('Uploaded file info:', {
      originalname: req.file.originalname,
      filename: req.file.filename,
      size: req.file.size,
      path: req.file.path,
    });

    const url = `/uploads/${req.file.filename}`;
    return res.json({ success: true, url });
  } catch (err) {
    console.error('Error in uploadImage:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, error: 'Upload failed' });
  }
};

exports.listUploads = (req, res) => {
  try {
    const uploadsDir = path.join(__dirname, '..', 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) return res.json({ files: [] });
    const files = fs.readdirSync(uploadsDir).filter(f => f !== '.gitkeep');
    return res.json({ files });
  } catch (err) {
    console.error('Error listing uploads:', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Could not list uploads' });
  }
};
