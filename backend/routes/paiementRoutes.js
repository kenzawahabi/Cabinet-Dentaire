const express = require('express');
const router = express.Router();
const {
  creerPaiement,
  getPaiements,
  supprimerPaiement,
  getSolde,
} = require('../controllers/paiementController');

router.route('/').get(getPaiements).post(creerPaiement);
router.get('/solde/:patientId', getSolde);
router.delete('/:id', supprimerPaiement);

module.exports = router;