const mongoose = require('mongoose');
const Paiement = require('../models/Paiement');
const Patient = require('../models/Patient');
const SoinRealise = require('../models/SoinRealise');

// CREATE : enregistrer un paiement
const creerPaiement = async (req, res) => {
  try {
    const patient = await Patient.findById(req.body.patient);
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }
    const paiement = await Paiement.create(req.body);
    res.status(201).json(paiement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ : paiements, ou ceux d'un patient avec ?patient=ID
const getPaiements = async (req, res) => {
  try {
    const filtre = {};
    if (req.query.patient) {
      filtre.patient = req.query.patient;
    }
    const liste = await Paiement.find(filtre)
      .populate('patient', 'nom prenom')
      .sort({ date: -1 });
    res.json(liste);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const supprimerPaiement = async (req, res) => {
  try {
    const paiement = await Paiement.findByIdAndDelete(req.params.id);
    if (!paiement) {
      return res.status(404).json({ message: 'Paiement introuvable' });
    }
    res.json({ message: 'Paiement supprimé' });
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

// SOLDE d'un patient : total des soins - total payé
const getSolde = async (req, res) => {
  try {
    const patientId = new mongoose.Types.ObjectId(req.params.patientId);

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }

    const soins = await SoinRealise.aggregate([
      { $match: { patient: patientId } },
      { $group: { _id: null, total: { $sum: '$prix' } } },
    ]);
    const paiements = await Paiement.aggregate([
      { $match: { patient: patientId } },
      { $group: { _id: null, total: { $sum: '$montant' } } },
    ]);

    const totalSoins = soins.length ? soins[0].total : 0;
    const totalPaye = paiements.length ? paiements[0].total : 0;

    res.json({
      patient: `${patient.prenom} ${patient.nom}`,
      totalSoins,
      totalPaye,
      resteAPayer: totalSoins - totalPaye,
    });
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

module.exports = { creerPaiement, getPaiements, supprimerPaiement, getSolde };