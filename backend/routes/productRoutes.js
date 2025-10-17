const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authController = require('../controllers/authController');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', authController.verifyToken, productController.createProduct);
router.put('/:id', authController.verifyToken, productController.updateProduct);
router.delete('/:id', authController.verifyToken, productController.deleteProduct);

module.exports = router;
