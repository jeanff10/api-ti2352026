const categoriaModel = require('../models/categoriaModel');

// POST /categorias
const criar = async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        if (!nome || typeof nome !== 'string' || nome.trim() === '') {
            return res.status(400).json({ sucesso: false, mensagem: 'O campo "nome" é obrigatório.' });
        }

        const categoria = await categoriaModel.create({
            data: {
                nome: nome.trim(),
                descricao: descricao ? String(descricao).trim() : null
            }
        });

        return res.status(201).json({
            sucesso: true,
            mensagem: 'Categoria criada com sucesso!',
            categoria
        });
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({ sucesso: false, mensagem: 'Esta categoria já existe!' });
        }
        return res.status(500).json({ sucesso: false, erro: error.message });
    }
};

// GET /categorias
const listar = async (req, res) => {
    try {
        const categorias = await categoriaModel.findMany({
            include: { _count: { select: { produtos: true } } },
            orderBy: { nome: 'asc' }
        });

        return res.json({ sucesso: true, total: categorias.length, categorias });
    } catch (error) {
        return res.status(500).json({ sucesso: false, erro: error.message });
    }
};

// GET /categorias/:id
const listarPorId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ sucesso: false, mensagem: 'ID inválido.' });
        }

        const categoria = await categoriaModel.findUnique({
            where: { id },
            include: { produtos: true }
        });

        if (!categoria) {
            return res.status(404).json({ sucesso: false, mensagem: 'Categoria não encontrada.' });
        }

        return res.json({ sucesso: true, categoria });
    } catch (error) {
        return res.status(500).json({ sucesso: false, erro: error.message });
    }
};

// PUT /categorias/:id
const atualizar = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome, descricao } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ sucesso: false, mensagem: 'ID inválido.' });
        }
        if (!nome || typeof nome !== 'string' || nome.trim() === '') {
            return res.status(400).json({ sucesso: false, mensagem: 'O campo "nome" é obrigatório.' });
        }

        const categoria = await categoriaModel.update({
            where: { id },
            data: {
                nome: nome.trim(),
                descricao: descricao ? String(descricao).trim() : null
            }
        });

        return res.json({ sucesso: true, mensagem: 'Categoria atualizada com sucesso!', categoria });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ sucesso: false, mensagem: 'Categoria não encontrada.' });
        }
        if (error.code === 'P2002') {
            return res.status(409).json({ sucesso: false, mensagem: 'Já existe uma categoria com esse nome.' });
        }
        return res.status(500).json({ sucesso: false, erro: error.message });
    }
};

// DELETE /categorias/:id
const excluir = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ sucesso: false, mensagem: 'ID inválido.' });
        }

        await categoriaModel.delete({ where: { id } });

        return res.json({ sucesso: true, mensagem: 'Categoria excluída com sucesso!' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ sucesso: false, mensagem: 'Categoria não encontrada!' });
        }
        if (error.code === 'P2003') {
            return res.status(409).json({
                sucesso: false,
                mensagem: 'Não é possível excluir: existem produtos vinculados a esta categoria.'
            });
        }
        return res.status(500).json({ sucesso: false, erro: error.message });
    }
};

module.exports = { criar, listar, listarPorId, atualizar, excluir };