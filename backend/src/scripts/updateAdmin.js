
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

async function atualizarAdmin() {
  try {
    const id = Number(await perguntar('ID do administrador: '))
    const email = (await perguntar('Novo e-mail: ')).trim()
    const password = await perguntar('Nova senha: ')

    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('ID inválido.')
    }

    if (!email || password.length < 8) {
      throw new Error('Informe um e-mail válido e uma senha com pelo menos 8 caracteres.')
    }

    const [admins] = await pool.query(
      'SELECT id FROM admin_users WHERE id = ?',
      [id]
    )

    if (admins.length === 0) {
      throw new Error('Administrador não encontrado.')
    }

    const [emails] = await pool.query(
      'SELECT id FROM admin_users WHERE email = ? AND id != ?',
      [email, id]
    )

    if (emails.length > 0) {
      throw new Error('Esse e-mail já está sendo utilizado.')
    }

    const passwordHash = await bcrypt.hash(password, 10)

    await pool.query(
      'UPDATE admin_users SET email = ?, password_hash = ? WHERE id = ?',
      [email, passwordHash, id]
    )

    console.log('Administrador atualizado com sucesso!')

  } catch (error) {
    console.error('Erro:', error.message)
  } finally {
    rl.close()
    await pool.end()
  }
}

atualizarAdmin()
