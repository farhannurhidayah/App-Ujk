const express = require('express');
const router = express.Router();
const pemesananController = require('../controllers/pemesananController');

// ✅ Route untuk pemesanan - GUNAKAN '/' karena sudah ada prefix di index.js
router.get('/', pemesananController.getAllDetail);
router.get('/:id', pemesananController.getbyid);
router.post('/', pemesananController.create);
router.put('/:id', pemesananController.update);
router.delete('/:id', pemesananController.remove);

module.exports = router;