const mongoose = require('mongoose');

const soinRealiseSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    soin: { type: mongoose.Schema.Types.ObjectId, ref: 'Soin', required: true },
    rendezVous: { type: mongoose.Schema.Types.ObjectId, ref: 'RendezVous' }, // optionnel
    date: { type: Date, default: Date.now },
    dent: { type: String },                         // ex: "12" ou "molaire haut gauche"
    prix: { type: Number, required: true, min: 0 }, // prix copié du tarif
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SoinRealise', soinRealiseSchema);