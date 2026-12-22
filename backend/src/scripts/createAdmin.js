require('dotenv').config()

const bcrypt = require('bcryptjs')
const pool = require('../config/database')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function perguntar(texto) {
  return new Promise((resolve) => {
    rl.question(texto, resolve)
  })
}

async function criarAdmin() {
  try {
    const name = await perguntar('Nome do administrador: ')
    const email = await perguntar('E-mail: ')
    const password = await perguntar('Senha: ')

    if (!name.trim() || !email.trim() || password.length < 8) {
      throw new Error('Preencha os campos e use uma senha com pelo menos 8 caracteres.')
    }

    const passwordHash = await bcrypt.hash(password, 10)

    await pool.query(
      'INSERT INTO admin_users (name, email, password_hash) VALUES (?, ?, ?)',
      [name.trim(), email.trim(), passwordHash]
    )

    console.log('Administrador criado com sucesso!')

  } catch (error) {
    console.error('Erro:', error.message)
  } finally {
    rl.close()
    await pool.end()
  }
}

criarAdmin()

