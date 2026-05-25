import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<div>Dashboard paciente</div>} />
        <Route path="/admin" element={<div>Panel admin</div>} />
        <Route path="/admin/login" element={<div>Login admin</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App