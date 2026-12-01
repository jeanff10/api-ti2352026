const categoriaModel = require('../models/categoriaModel');

// POST /categorias
const criar = async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        if (!nome || typeof nome !== 'string' || nome.trim() === '') {
            return res.status(400).json({ erro: 'O campo "nome" é obrigatório.' });
        }

        const novaCategoria = await categoriaModel.criar({
            nome: nome.trim(),
            descricao: descricao ? String(descricao).trim() : null
        });

        return res.status(201).json({
            mensagem: 'Categoria criada com sucesso!',
            categoria: novaCategoria
        });
    } catch (error) {
            if( error.code === 'P2002'){
                return res.status(409).json({
                    sucesso: false,
                    mensagem: 'Esta categoria já existe!'
                })

            }
            return res.status(500).json({
                sucesso: false,
                erro: error.message
            })
        }
    }
           
// GET /categorias
const listar = async (req, res) => {
    try {
        const categorias = await categoriaModel.findMany();
       include:{
        _count: { select: {produtos: true}}
       },
       orderBy: { descricao: 'asc' }
    })
    return res.json({
        sucesso: true,
        total: categorias.length,
        categorias
    })  
} catch (error) {
    return res.status(500).json({
        sucesso: false,
        erro: error.message
    })
}
const listarPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido.' });
        }

        const categoria = await categoriaModel.listarPorId(id);

        if (!categoria) {
            return res.status(404).json({ erro: 'Categoria não encontrada.' });
        }

        return res.status(200).json(categoria);
    } catch (error) {
        console.error('Erro ao buscar categoria:', error);
        return res.status(500).json({ erro: 'Erro interno ao buscar categoria.' });
    }
};

// PUT /categorias/:id
const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, descricao } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido.' });
        }

        if (!nome || typeof nome !== 'string' || nome.trim() === '') {
            return res.status(400).json({ erro: 'O campo "nome" é obrigatório.' });
        }

        const existente = await categoriaModel.listarPorId(id);
        if (!existente) {
            return res.status(404).json({ erro: 'Categoria não encontrada.' });
        }

        const categoriaAtualizada = await categoriaModel.atualizar(id, {
            nome: nome.trim(),
            descricao: descricao ? String(descricao).trim() : null
        });

        return res.status(200).json({
            mensagem: 'Categoria atualizada com sucesso!',
            categoria: categoriaAtualizada
        });
    } catch (error) {
        console.error('Erro ao atualizar categoria:', error);
        return res.status(500).json({ erro: 'Erro interno ao atualizar categoria.' });
    }
};

// DELETE /categorias/:id
const excluir = async (req, res) => {
    try {
        const { id } = req.params;

        await categoriaModel.delete({
            where: {id: Number(id)}
        })
        return res.json({sucesso: true, mensagem: 'Categoria excluída com sucesso'})
    } catch (error) {
        if (error.code === 'P2025'){
            return res.status(404).json({
                sucesso:false,
                mensagem:'Categoria não encontrada!'});
            
        }
        if(error.code === 'P2003'{
            
        })
    
        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido.' });
        }

        const existente = await categoriaModel.listarPorId(id);
        if (!existente) {
            return res.status(404).json({ erro: 'Categoria não encontrada.' });
        }

        await categoriaModel.excluir(id);

        return res.status(200).json({ mensagem: 'Categoria excluída com sucesso!' });
    } catch (error) {
        console.error('Erro ao excluir categoria:', error);
        return res.status(500).json({ erro: 'Erro interno ao excluir categoria.' });
    }
};

module.exports = { criar, listar, listarPorId, atualizar, excluir };
