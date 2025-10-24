const express = require('express');
const router = express.Router();
const layananController = require('../controllers/layananController');

router.get('/', layananController.getAllDetail);
router.get('/:id', layananController.getbyid);
router.post('/', layananController.create);
router.put('/:id', layananController.update);
router.delete('/:id', layananController.remove);

module.exports = router;