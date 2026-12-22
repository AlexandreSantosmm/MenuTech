const express = require('express')
const router = express.Router()

const pool = require('../config/database')
const auth = require('../middlewares/auth')
const cloudinary = require('../config/cloudinary')
const upload = require('../middlewares/upload')

// BUSCAR INFORMAÇÕES DO RESTAURANTE
router.get('/', async (req, res) => {
    try {
        const [restaurants] = await pool.query(
            'SELECT * FROM restaurant LIMIT 1'
        )

        if (restaurants.length === 0) {
            return res.status(404).json({
                error: 'Restaurante não encontrado.'
            })
        }

        res.json(restaurants[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao buscar informações do restaurante.'
        })
    }
})
// ATUALIZAR INFORMAÇÕES DO RESTAURANTE
router.put('/', auth, async (req, res) => {
    try {
        const { name, description } = req.body

        if (!name || !name.trim()) {
            return res.status(400).json({
                error: 'O nome do restaurante é obrigatório.'
            })
        }

        const [restaurants] = await pool.query(
            'SELECT id FROM restaurant LIMIT 1'
        )

        if (restaurants.length === 0) {
            return res.status(404).json({
                error: 'Restaurante não encontrado.'
            })
        }

        await pool.query(
            'UPDATE restaurant SET name = ?, description = ? WHERE id = ?',
            [name.trim(), description || null, restaurants[0].id]
        )

        res.json({
            message: 'Informações do restaurante atualizadas com sucesso!'
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao atualizar informações do restaurante.'
        })
    }
})
// Upload do logo do restaurante
router.post('/upload-logo', auth, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                error: 'Nenhuma imagem foi enviada.'
            })
        }

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { folder: 'menutech/restaurant' },
                (error, result) => {
                    if (error) reject(error)
                    else resolve(result)
                }
            )

            stream.end(req.file.buffer)
        })

        const [restaurants] = await pool.query(
            'SELECT id FROM restaurant LIMIT 1'
        )

        if (restaurants.length === 0) {
            return res.status(404).json({
                error: 'Restaurante não encontrado.'
            })
        }

        await pool.query(
            'UPDATE restaurant SET logo_url = ? WHERE id = ?',
            [result.secure_url, restaurants[0].id]
        )

        res.json({
            message: 'Logo atualizado com sucesso!',
            logo_url: result.secure_url
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Erro ao enviar logo.'
        })
    }
})
module.exports = router