const Patient = require('../models/Patient');

// CREATE : ajouter un patient
const creerPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ : lire tous les patients
const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ : lire un patient par son id
const getPatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }
    res.json(patient);
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

// UPDATE : modifier un patient
const modifierPatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
      new: true,           // renvoie la fiche modifiée
      runValidators: true, // vérifie les règles du modèle
    });
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }
    res.json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE : supprimer un patient
const supprimerPatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }
    res.json({ message: 'Patient supprimé' });
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

module.exports = {
  creerPatient,
  getPatients,
  getPatient,
  modifierPatient,
  supprimerPatient,
};