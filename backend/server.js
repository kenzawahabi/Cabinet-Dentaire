require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { proteger } = require('./middleware/authMiddleware');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API du cabinet dentaire fonctionne !' });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/patients', proteger, require('./routes/patientRoutes'));
app.use('/api/rendezvous', proteger, require('./routes/rendezVousRoutes'));
app.use('/api/soins', proteger, require('./routes/soinRoutes'));
app.use('/api/soinsrealises', proteger, require('./routes/soinRealiseRoutes'));
app.use('/api/paiements', proteger, require('./routes/paiementRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});