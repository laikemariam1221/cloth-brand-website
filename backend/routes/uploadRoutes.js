const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const uploadController = require('../controllers/uploadController');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'public', 'uploads'));
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, name);
  }
});

const upload = multer({ storage });

router.post('/image', upload.single('image'), (req, res, next) => {
  // debug middleware
  console.log('Upload route hit:', req.method, req.originalUrl);
  next();
}, uploadController.uploadImage);

router.get('/list', uploadController.listUploads);

module.exports = router;
