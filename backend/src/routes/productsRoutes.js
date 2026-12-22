const express = require('express')
const router = express.Router()

const pool = require('../config/database')
const auth = require('../middlewares/auth')
router.get('/', async (req, res) => {
    try {
        const [products] = await pool.query(
            'SELECT * FROM products'
        )

        res.json(products)

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao buscar produtos'
        })
    }
})
router.post('/', auth, async (req, res) => {
    try {
        const { name, description, price, category_id } = req.body

        if (!name || !description || !price || !category_id) {
            return res.status(400).json({
                error: 'Preencha todos os campos.'
            })
        }

        const [result] = await pool.query(
            `INSERT INTO products 
            (name, description, price, category_id)
            VALUES (?, ?, ?, ?)`,
            [name, description, price, category_id]
        )

        res.status(201).json({
            message: 'Produto cadastrado com sucesso!',
            productId: result.insertId
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao cadastrar produto.'
        })
    }
})
router.put('/:id', auth, async (req, res) => {
    try {
        const { name, description, price, category_id, available } = req.body
        const { id } = req.params

        const [result] = await pool.query(
            `UPDATE products
            SET name = ?, description = ?, price = ?,
                category_id = ?, available = ?
            WHERE id = ?`,
            [name, description, price, category_id, available, id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Produto não encontrado.'
            })
        }

        res.json({
            message: 'Produto atualizado com sucesso!'
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao atualizar produto.'
        })
    }
})
router.patch('/:id/availability', auth, async (req, res) => {
    try {
        console.log('PATCH DE DISPONIBILIDADE RECEBIDO')
        
        const { id } = req.params
        const { available } = req.body

        if (typeof available !== 'boolean') {
            return res.status(400).json({
                error: 'Disponibilidade inválida.'
            })
        }

        const [result] = await pool.query(
            'UPDATE products SET available = ? WHERE id = ?',
            [available, id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Produto não encontrado.'
            })
        }

        res.json({
            message: 'Disponibilidade atualizada com sucesso!'
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao atualizar disponibilidade.'
        })
    }
})
router.delete('/:id', auth, async (req, res) => {
    try {
        const { id } = req.params

        const [result] = await pool.query(
            'DELETE FROM products WHERE id = ?',
            [id]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: 'Produto não encontrado.'
            })
        }

        res.json({
            message: 'Produto excluído com sucesso!'
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao excluir produto.'
        })
    }
})
module.exports = router