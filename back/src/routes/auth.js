const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const router = express.Router();

// Register (opcional)
router.post('/register', async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    if (!nome || !email || !senha) return res.status(400).json({ message: 'Dados incompletos' });

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: 'Email já cadastrado' });

    const salt = await bcrypt.genSalt(10);
    const senha_hash = await bcrypt.hash(senha, salt);

    const user = await User.create({ nome, email, senha_hash });
    return res.status(201).json({ id: user.id, nome: user.nome, email: user.email });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Erro interno' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) return res.status(400).json({ message: 'Dados incompletos' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Credenciais inválidas' });

    const match = await bcrypt.compare(senha, user.senha_hash);
    if (!match) return res.status(401).json({ message: 'Credenciais inválidas' });

    const payload = { id: user.id, email: user.email, nome: user.nome };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

    res.json({ token, user: { id: user.id, nome: user.nome, email: user.email, foto_url: user.foto_url } });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Erro interno' });
  }
});

module.exports = router;
