import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../services/api'
import './Login.css'

function Login() {
  const navigate = useNavigate()

const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
const [loading, setLoading] = useState(false)
async function handleLogin(event) {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
        const data = await loginAdmin(email, password)

        localStorage.setItem('token', data.token)
        localStorage.setItem('admin', JSON.stringify(data.admin))

        navigate('/admin')

    } catch (error) {
        setError(error.message)

    } finally {
        setLoading(false)
    }
}
  return (
    <main className="login-container">
      <div className="login-card">
        <h1>MenuTech</h1>
        <h2>Área administrativa</h2>
        <p>Faça login para gerenciar seu cardápio.</p>

<form onSubmit={handleLogin}>
  <label htmlFor="email">E-mail</label>
  <input
    type="email"
    id="email"
    placeholder="Digite seu e-mail"
    value={email}
    onChange={(event) => setEmail(event.target.value)}
    required
  />

  <label htmlFor="password">Senha</label>
  <input
    type="password"
    id="password"
    placeholder="Digite sua senha"
    value={password}
    onChange={(event) => setPassword(event.target.value)}
    required
  />

  {error && <p className="login-error">{error}</p>}

  <button type="submit" disabled={loading}>
    {loading ? 'Entrando...' : 'Entrar'}
  </button>
</form>
      </div>
    </main>
  )
}

export default Login