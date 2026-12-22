const express = require('express')
const router = express.Router()

const pool = require('../config/database')
const auth = require('../middlewares/auth')

// LISTAR CATEGORIAS
router.get('/', async (req, res) => {
    try {
        const [categories] = await pool.query(
            'SELECT * FROM categories'
        )

        res.json(categories)

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao buscar categorias.'
        })
    }
})

// CADASTRAR CATEGORIA
router.post('/', auth, async (req, res) => {
    try {
        const { name } = req.body

        if (!name || !name.trim()) {
            return res.status(400).json({
                error: 'Informe o nome da categoria.'
            })
        }

        const [result] = await pool.query(
            'INSERT INTO categories (name) VALUES (?)',
            [name.trim()]
        )

        res.status(201).json({
            message: 'Categoria cadastrada com sucesso!',
            categoryId: result.insertId
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao cadastrar categoria.'
        })
    }
})

// ATUALIZAR CATEGORIA
router.put('/:id', auth, async (req, res) => {
    try {
        const { name } = req.body
        const { id } = req.params

        if (!name || !name.trim()) {
            return res.status(400).json({
                error: 'Informe o nome da categoria.'
            })
        }

        const [result] = await pool.query(
            'UPDATE categories SET name = ? WHERE id = ?',
            [name.trim(), id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Categoria não encontrada.'
            })
        }

        res.json({
            message: 'Categoria atualizada com sucesso!'
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao atualizar categoria.'
        })
    }
})

// EXCLUIR CATEGORIA
router.delete('/:id', auth, async (req, res) => {
    try {
        const { id } = req.params

        const [result] = await pool.query(
            'DELETE FROM categories WHERE id = ?',
            [id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Categoria não encontrada.'
            })
        }

        res.json({
            message: 'Categoria excluída com sucesso!'
        })

    } catch (error) {
if (error.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({
        error: 'Não é possível excluir uma categoria que possui produtos vinculados.'
    })
}

console.error(error)

res.status(500).json({
    error: 'Erro ao excluir categoria.'
})
    }
})

module.exports = router