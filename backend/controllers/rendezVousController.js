const RendezVous = require('../models/RendezVous');
const Patient = require('../models/Patient');

// CREATE
const creerRendezVous = async (req, res) => {
  try {
    // Le patient existe-t-il vraiment ?
    const patient = await Patient.findById(req.body.patient);
    if (!patient) {
      return res.status(404).json({ message: 'Patient introuvable' });
    }

    const rdv = await RendezVous.create(req.body);
    res.status(201).json(rdv);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ : tous les rendez-vous (avec les infos du patient)
const getRendezVous = async (req, res) => {
  try {
    const rdvs = await RendezVous.find()
      .populate('patient', 'nom prenom telephone')
      .sort({ date: 1 });
    res.json(rdvs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ : un rendez-vous
const getUnRendezVous = async (req, res) => {
  try {
    const rdv = await RendezVous.findById(req.params.id).populate(
      'patient',
      'nom prenom telephone'
    );
    if (!rdv) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    res.json(rdv);
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

// UPDATE
const modifierRendezVous = async (req, res) => {
  try {
    const rdv = await RendezVous.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!rdv) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    res.json(rdv);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const supprimerRendezVous = async (req, res) => {
  try {
    const rdv = await RendezVous.findByIdAndDelete(req.params.id);
    if (!rdv) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    res.json({ message: 'Rendez-vous supprimé' });
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

module.exports = {
  creerRendezVous,
  getRendezVous,
  getUnRendezVous,
  modifierRendezVous,
  supprimerRendezVous,
};