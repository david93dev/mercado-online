const express = require('express');
const { Product, Promotion } = require('../models');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  // incluir promoção (se existir)
  const products = await Product.findAll({
    include: [{ model: Promotion, as: 'promocao', required: false }]
  });
  // calcular preço final
  const result = products.map(p => {
    const promocao = p.promocao;
    let preco_final = parseFloat(p.preco);
    if (promocao && promocao.ativo) {
      const desconto = parseFloat(promocao.desconto_percentual);
      preco_final = +(preco_final * (1 - desconto / 100)).toFixed(2);
    }
    return { id: p.id, nome: p.nome, descricao: p.descricao, preco: parseFloat(p.preco), preco_final, img: p.img, promocao };
  });
  res.json(result);
});

router.get('/:id', authMiddleware, async (req, res) => {
  const p = await Product.findByPk(req.params.id, { include: [{ model: Promotion, as: 'promocao', required: false }] });
  if (!p) return res.status(404).json({ message: 'Produto não encontrado' });
  let preco_final = parseFloat(p.preco);
  if (p.promocao && p.promocao.ativo) {
    const desconto = parseFloat(p.promocao.desconto_percentual);
    preco_final = +(preco_final * (1 - desconto / 100)).toFixed(2);
  }
  res.json({ id: p.id, nome: p.nome, descricao: p.descricao, preco: parseFloat(p.preco), preco_final, img: p.img, promocao: p.promocao });
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { nome, descricao, preco, img } = req.body;
    if (!nome || preco == null) return res.status(400).json({ message: 'Dados incompletos' });
    const p = await Product.create({ nome, descricao, preco, img });
    res.status(201).json(p);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Erro' }); }
});

router.put('/:id', authMiddleware, async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ message: 'Produto não encontrado' });
  const { nome, descricao, preco, img } = req.body;
  if (nome) p.nome = nome;
  if (descricao) p.descricao = descricao;
  if (preco != null) p.preco = preco;
  if (img) p.img = img;
  p.atualizado_em = new Date();
  await p.save();
  res.json(p);
});

router.delete('/:id', authMiddleware, async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ message: 'Produto não encontrado' });
  await p.destroy();
  res.json({ message: 'Deletado' });
});

module.exports = router;
