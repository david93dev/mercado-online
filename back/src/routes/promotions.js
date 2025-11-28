const express = require('express');
const { Promotion, Product } = require('../models');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

// Criar promoção (aplicar)
router.post("/", async (req, res) => {
  try {
    const { produto_id, desconto_percentual } = req.body;

    // Busca o produto
    const produto = await Product.findByPk(produto_id);
    if (!produto) {
      return res.status(404).json({ error: "Produto não encontrado" });
    }

    // Calcula novo preço
    const precoFinal = produto.preco - (produto.preco * desconto_percentual / 100);

    // Cria promoção
    const promocao = await Promotion.create({
      produto_id,
      desconto_percentual,
    });

    // Atualiza produto com o preço final
    produto.preco_final = precoFinal;
    await produto.save();

    return res.json({
      id: promocao.id,
      produto_id,
      desconto_percentual,
      preco_final: precoFinal
    });

  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: "Erro ao aplicar promoção." });
  }
});


// Remover promoção (desativar)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // busca a promoção
    const promocao = await Promotion.findByPk(id);
    if (!promocao) {
      return res.status(404).json({ error: "Promoção não encontrada" });
    }

    // busca o produto para restaurar preço original
    const produto = await Product.findByPk(promocao.produto_id);

    if (produto) {
      produto.preco_final = produto.preco; // volta para o preço normal
      await produto.save();
    }

    // remove promoção
    await promocao.destroy();

    return res.json({ message: "Promoção removida com sucesso" });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao remover promoção" });
  }
});

// Listar promoções
router.get('/', authMiddleware, async (req, res) => {
  const promos = await Promotion.findAll({ where: { ativo: true } });
  res.json(promos);
});

module.exports = router;
