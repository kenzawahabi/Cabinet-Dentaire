const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Fabrique un token valable 7 jours
const genererToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// INSCRIPTION
const inscription = async (req, res) => {
  try {
    const { nom, email, password, role } = req.body;

    if (!nom || !email || !password) {
      return res.status(400).json({ message: 'Nom, email et mot de passe sont obligatoires' });
    }

    // L'email est-il déjà utilisé ?
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // On chiffre le mot de passe (jamais en clair dans la base)
    const salt = await bcrypt.genSalt(10);
    const passwordChiffre = await bcrypt.hash(password, salt);

    const user = await User.create({
      nom,
      email,
      password: passwordChiffre,
      role,
    });

    res.status(201).json({
      _id: user._id,
      nom: user.nom,
      email: user.email,
      role: user.role,
      token: genererToken(user._id),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// CONNEXION
const connexion = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    // On compare le mot de passe saisi avec le mot de passe chiffré
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        nom: user.nom,
        email: user.email,
        role: user.role,
        token: genererToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { inscription, connexion };