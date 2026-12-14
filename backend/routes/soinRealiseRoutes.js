const express = require('express');
const router = express.Router();
const {
  creerSoinRealise,
  getSoinsRealises,
  supprimerSoinRealise,
} = require('../controllers/soinRealiseController');

router.route('/').get(getSoinsRealises).post(creerSoinRealise);
router.route('/:id').delete(supprimerSoinRealise);

module.exports = router;