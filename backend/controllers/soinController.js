const Soin = require('../models/Soin');

// CREATE : ajouter un soin au catalogue
const creerSoin = async (req, res) => {
  try {
    const soin = await Soin.create(req.body);
    res.status(201).json(soin);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ : tout le catalogue
const getSoins = async (req, res) => {
  try {
    const soins = await Soin.find().sort({ nom: 1 });
    res.json(soins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE : changer le tarif ou la description
const modifierSoin = async (req, res) => {
  try {
    const soin = await Soin.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!soin) {
      return res.status(404).json({ message: 'Soin introuvable' });
    }
    res.json(soin);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const supprimerSoin = async (req, res) => {
  try {
    const soin = await Soin.findByIdAndDelete(req.params.id);
    if (!soin) {
      return res.status(404).json({ message: 'Soin introuvable' });
    }
    res.json({ message: 'Soin supprimé' });
  } catch (error) {
    res.status(400).json({ message: 'Id invalide' });
  }
};

module.exports = { creerSoin, getSoins, modifierSoin, supprimerSoin };