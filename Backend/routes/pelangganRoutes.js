const express = require('express');
const router = express.Router()

const pelangganController = require('../controllers/pelangganController.js')
// const auth = require('../middleware/auth')

// const{validateMovieUpdate, validateMovieCreate} = require('../middleware/validation')

router.get('/', pelangganController.getAllDetail);
router.get('/:id', pelangganController.getbyid);
router.post('/', pelangganController.create);
router.put('/:id', pelangganController.update);
router.delete('/:id',  pelangganController.remove);

module.exports = router;