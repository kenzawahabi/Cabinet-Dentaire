const SoinRealise = require('../models/SoinRealise');
const Patient = require('../models/Patient');
const Soin = require('../models/Soin');

// CREATE : enregistrer un soin fait à un patient
const creerSoinRealise = async (req, res) => {
  try {
    const patient = await Patient.findById(req.body.patient);
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }

    const soin = await Soin.findById(req.body.soin);
    if (!soin) {
      return res.status(404).json({ message: 'Soin introuvable dans le catalogue' });
    }

    // Le prix vient du catalogue, sauf si on en donne un autre (remise, par exemple)
    const prix = req.body.prix !== undefined ? req.body.prix : soin.tarif;

    const soinRealise = await SoinRealise.create({ ...req.body, prix });
    res.status(201).json(soinRealise);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ : tous les soins, ou ceux d'un patient avec ?patient=ID
const getSoinsRealises = async (req, res) => {
  try {
    const filtre = {};
    if (req.query.patient) {
      filtre.patient = req.query.patient;
    }

    const liste = await SoinRealise.find(filtre)
      .populate('patient', 'nom prenom')
      .populate('soin', 'nom tarif')
      .sort({ date: -1 });
    res.json(liste);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const supprimerSoinRealise = async (req, res) => {
  try {
    const soinRealise = await SoinRealise.findByIdAndDelete(req.params.id);
    if (!soinRealise) {
      return res.status(404).json({ message: 'Soin réalisé introuvable' });
    }
    res.json({ message: 'Soin réalisé supprimé' });
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

module.exports = { creerSoinRealise, getSoinsRealises, supprimerSoinRealise };