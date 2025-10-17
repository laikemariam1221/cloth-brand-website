const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authController = require('../controllers/authController');

// public submit
router.post('/', contactController.submitContact);

// list messages (public)
router.get('/', contactController.listMessages);

// admin: delete message by id
router.delete('/:id', authController.verifyToken, contactController.deleteMessage);

module.exports = router;
