// backend/controllers/authController.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email déjà utilisé' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ firstName, lastName, email, password: hashed });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ token, user: { _id: user._id, firstName, email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(400).json({ message: 'Identifiants incorrects' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { _id: user._id, firstName: user.firstName, email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
};

export const updateProfile = async (req, res) => {
  const updates = req.body;
  const user = await User.findById(req.user.id);

  if (updates.email && updates.email !== user.email) {
    const exists = await User.findOne({ email: updates.email });
    if (exists) return res.status(400).json({ message: 'Email déjà utilisé' });
  }

  Object.keys(updates).forEach(key => {
    if (key !== 'password') user[key] = updates[key];
  });

  await user.save();
  res.json({ message: 'Profil mis à jour', user });
};

export const changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const user = await User.findById(req.user.id);

  if (!await bcrypt.compare(oldPassword, user.password)) {
    return res.status(400).json({ message: 'Ancien mot de passe incorrect' });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();
  res.json({ message: 'Mot de passe changé' });
};