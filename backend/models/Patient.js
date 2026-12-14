const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    prenom: { type: String, required: true, trim: true },
    dateNaissance: { type: Date },
    telephone: { type: String, required: true },
    email: { type: String, trim: true, lowercase: true },
    adresse: { type: String },
    antecedents: { type: String }, // allergies, maladies, notes médicales
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);