const express = require('express');
const router = express.Router();

const produtoRoutes = require('./produtoRoutes');
const categoriaRoutes = require('./categoriaRoutes');

// Associa o prefixo /produtos ao arquivo produtoRoutes
router.use('/produtos', produtoRoutes);
router.use('/categorias', categoriaRoutes);

// Associação com a rota /usuarios

module.exports = router;