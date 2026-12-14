const mongoose = require('mongoose');

const paiementSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    montant: { type: Number, required: true, min: 0.001 },
    date: { type: Date, default: Date.now },
    mode: {
      type: String,
      enum: ['especes', 'carte', 'cheque', 'virement'],
      default: 'especes',
    },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Paiement', paiementSchema);