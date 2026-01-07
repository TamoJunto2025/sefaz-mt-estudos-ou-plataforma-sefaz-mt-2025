import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = ({ user, onLogout }) => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/simulados', label: 'Simulados', icon: '📝' },
    { path: '/questoes', label: 'Questões', icon: '❓' },
    { path: '/desempenho', label: 'Desempenho', icon: '📈' },
    { path: '/plano-estudos', label: 'Plano de Estudos', icon: '📚' },
    { path: '/ranking', label: 'Ranking FCC', icon: '🎯' },
    { path: '/videos', label: 'Vídeos', icon: '🎥' },
  ]
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary-600">
              SEFAZ-MT 2025
            </div>
            <div className="hidden md:block text-sm text-gray-600">
              Plataforma Inteligente de Estudos
            </div>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2 ${
                  isActive(item.path)
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
          
          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-right">
              <div className="text-sm font-medium text-gray-900">
                {user?.name || 'Usuário'}
              </div>
              <div className="text-xs text-gray-500">
                {user?.email || 'usuario@email.com'}
              </div>
            </div>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
            >
              Sair
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="lg:hidden pb-4">
          <div className="grid grid-cols-4 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-2 py-2 rounded-lg text-center transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="text-xl">{item.icon}</div>
                <div className="text-xs mt-1">{item.label}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
