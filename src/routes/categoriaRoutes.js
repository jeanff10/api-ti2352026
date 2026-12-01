const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');

// Rota POST
// /produtos/novo
router.post('/novo', categoriaController.criar);
router.get('/listarTodos', categoriaController.listar);
router.get('/listarPorId', categoriaController.listarPorId);
// router.get('/listarPorDescricao', categoriaController.listarDescricao);
router.put('/atualizar/:id', categoriaController.atualizar);
router.delete('/excluir/:id', categoriaController.excluir);


module.exports = router;