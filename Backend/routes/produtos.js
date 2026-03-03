const router = require("express").Router();
const Produto = require("../Backend/models/Produto");

// Criar produto
router.post("/", async (req, res) => {
  const produto = await Produto.create(req.body);
  res.json(produto);
});

// Listar produtos
router.get("/", async (req, res) => {
  const produtos = await Produto.find();
  res.json(produtos);
});

// Atualizar produto
router.put("/:id", async (req, res) => {
  const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(produto);
});

// Deletar produto
router.delete("/:id", async (req, res) => {
  await Produto.findByIdAndDelete(req.params.id);
  res.json({ mensagem: "Produto deletado" });
});

module.exports = router;
