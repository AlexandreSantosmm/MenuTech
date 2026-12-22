const express = require('express')
const router = express.Router()

const cloudinary = require('../config/cloudinary')
const upload = require('../middlewares/upload')
const pool = require('../config/database')
const auth = require('../middlewares/auth')

router.post('/upload/:id', auth, upload.single('image'), async (req, res) => {
  try {
    // Verifica se uma imagem foi enviada
    if (!req.file) {
      return res.status(400).json({
        error: 'Nenhuma imagem foi enviada.'
      })
    }

    // Envia a imagem ao Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'menutech/products' },
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      )

      stream.end(req.file.buffer)
    })

    // Atualiza o endereço da imagem no MySQL
    const [updateResult] = await pool.query(
      'UPDATE products SET image_url = ? WHERE id = ?',
      [result.secure_url, req.params.id]
    )

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({
        error: 'Produto não encontrado.'
      })
    }

    res.json({
      message: 'Imagem enviada com sucesso!',
      image_url: result.secure_url
    })

  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: 'Erro ao enviar imagem.'
    })
  }
})

module.exports = router