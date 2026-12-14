const express = require('express');
const router = express.Router();
const {
  creerPatient,
  getPatients,
  getPatient,
  modifierPatient,
  supprimerPatient,
} = require('../controllers/patientController');

router.route('/').get(getPatients).post(creerPatient);
router.route('/:id').get(getPatient).put(modifierPatient).delete(supprimerPatient);

module.exports = router;