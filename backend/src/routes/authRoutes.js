const express = require('express')
const router = express.Router()

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const pool = require('../config/database')

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        error: 'Informe e-mail e senha.'
      })
    }

    const [admins] = await pool.query(
      'SELECT * FROM admin_users WHERE email = ?',
      [email]
    )

    if (admins.length === 0) {
      return res.status(401).json({
        error: 'E-mail ou senha inválidos.'
      })
    }

    const admin = admins[0]

    const passwordMatch = await bcrypt.compare(
      password,
      admin.password_hash
    )

    if (!passwordMatch) {
      return res.status(401).json({
        error: 'E-mail ou senha inválidos.'
      })
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    )

    res.json({
      message: 'Login realizado com sucesso!',
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email
      }
    })

  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: 'Erro ao realizar login.'
    })
  }
})

module.exports = router