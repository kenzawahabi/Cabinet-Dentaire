const mongoose = require('mongoose');

const rendezVousSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId, // l'id d'un patient
      ref: 'Patient',                       // dit à Mongoose : cet id pointe vers la collection Patient
      required: true,
    },
    date: { type: Date, required: true },
    motif: { type: String, required: true, trim: true },
    statut: {
      type: String,
      enum: ['prevu', 'termine', 'annule'],
      default: 'prevu',
    },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RendezVous', rendezVousSchema);