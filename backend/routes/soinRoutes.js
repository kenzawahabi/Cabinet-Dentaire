const express = require('express');
const router = express.Router();
const {
  creerSoin,
  getSoins,
  modifierSoin,
  supprimerSoin,
} = require('../controllers/soinController');

router.route('/').get(getSoins).post(creerSoin);
router.route('/:id').put(modifierSoin).delete(supprimerSoin);

module.exports = router;