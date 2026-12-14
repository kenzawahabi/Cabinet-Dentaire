const express = require('express');
const router = express.Router();
const {
  creerRendezVous,
  getRendezVous,
  getUnRendezVous,
  modifierRendezVous,
  supprimerRendezVous,
} = require('../controllers/rendezVousController');

router.route('/').get(getRendezVous).post(creerRendezVous);
router.route('/:id').get(getUnRendezVous).put(modifierRendezVous).delete(supprimerRendezVous);

module.exports = router;