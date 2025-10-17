const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// Public category endpoints (no auth required)
router.get('/', categoryController.listCategories);
router.post('/', categoryController.createCategory);
router.put('/:id', categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
