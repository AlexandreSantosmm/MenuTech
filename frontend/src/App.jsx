import { BrowserRouter, Routes, Route } from 'react-router-dom'

import ProtectedRoute from './Components/ProtectedRoute'
import Menu from './Pages/Menu'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import './App.css'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/admin/login" element={<Login />} />
        <Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  )
}

export default App