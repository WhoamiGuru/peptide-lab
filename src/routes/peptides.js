const express = require('express');
const router = express.Router();
const peptidesController = require('../controllers/peptidesController');

// Маршруты ресурса /peptides
router.get('/', peptidesController.getAllPeptides);
router.get('/:id', peptidesController.getPeptideById);
router.post('/', peptidesController.createPeptide);
router.patch('/:id', peptidesController.updatePeptide);
router.delete('/:id', peptidesController.deletePeptide);

module.exports = router;
