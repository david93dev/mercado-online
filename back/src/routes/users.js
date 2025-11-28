const express = require('express');
const multer = require('multer');
const path = require('path');
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', '..', process.env.UPLOAD_DIR || 'uploads');
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`)
});
const upload = multer({ storage });

// GET all (protected)
router.get('/', authMiddleware, async (req, res) => {
  const users = await User.findAll({ attributes: ['id','nome','email','foto_url','telefone','endereco','criado_em','atualizado_em'] });
  res.json(users);
});

// GET by id
router.get('/:id', authMiddleware, async (req, res) => {
  const u = await User.findByPk(req.params.id, { attributes: ['id','nome','email','foto_url','telefone','endereco','criado_em','atualizado_em'] });
  if (!u) return res.status(404).json({ message: 'Usuário não encontrado' });
  res.json(u);
});

// POST create
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { nome, email, senha, telefone, endereco } = req.body;
    if (!nome || !email || !senha) return res.status(400).json({ message: 'Dados incompletos' });

    const exists = await User.findOne({ where: { email }});
    if (exists) return res.status(409).json({ message: 'Email já cadastrado' });

    const hash = await bcrypt.hash(senha, 10);
    const newUser = await User.create({ nome, email, senha_hash: hash, telefone, endereco });
    res.status(201).json({ id: newUser.id, nome: newUser.nome, email: newUser.email });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Erro' }); }
});

// PUT update (inclui foto)
router.put('/:id', authMiddleware, upload.single('foto'), async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

    const { nome, email, senha, telefone, endereco } = req.body;
    if (nome) user.nome = nome;
    if (email) user.email = email;
    if (telefone) user.telefone = telefone;
    if (endereco) user.endereco = endereco;
    if (senha) user.senha_hash = await bcrypt.hash(senha, 10);
    if (req.file) {
      const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
      user.foto_url = url;
    }
    user.atualizado_em = new Date();
    await user.save();
    res.json({ message: 'Atualizado', user: { id: user.id, nome: user.nome, email: user.email, foto_url: user.foto_url } });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Erro' }); }
});

// DELETE (bloqueia excluir a si mesmo)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // usuário logado vem do token (authMiddleware)
    const usuarioLogadoId = req.user.id;

    // 🚫 regra de segurança
    if (Number(id) === Number(usuarioLogadoId)) {
      return res
        .status(403)
        .json({ message: "Você não pode excluir o próprio usuário logado." });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    await user.destroy();
    return res.json({ message: "Usuário deletado com sucesso." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Erro ao excluir usuário." });
  }
});

module.exports = router; 