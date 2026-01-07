import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// Importar componentes (serão criados)
import Dashboard from './pages/Dashboard'
import Simulados from './pages/Simulados'
import BancoQuestoes from './pages/BancoQuestoes'
import Desempenho from './pages/Desempenho'
import PlanoEstudos from './pages/PlanoEstudos'
import RankingProbabilidade from './pages/RankingProbabilidade'
import Videos from './pages/Videos'
import Login from './pages/Login'
import Navbar from './components/Navbar'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setIsAuthenticated(true)
    setUser(userData)
    localStorage.setItem('token', userData.token)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem('token')
  }

  // Verificar se já está autenticado ao carregar
  React.useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      // Aqui você faria uma chamada à API para validar o token
      setIsAuthenticated(true)
    }
  }, [])

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar user={user} onLogout={handleLogout} />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/simulados" element={<Simulados />} />
            <Route path="/questoes" element={<BancoQuestoes />} />
            <Route path="/desempenho" element={<Desempenho />} />
            <Route path="/plano-estudos" element={<PlanoEstudos />} />
            <Route path="/ranking" element={<RankingProbabilidade />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
