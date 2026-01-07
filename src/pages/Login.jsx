import React, { useState } from 'react'

const Login = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      // TODO: Integrar com Supabase Auth
      // Por enquanto, simulação de login
      if (isSignUp) {
        // Simulação de cadastro
        console.log('Cadastrando usuário:', formData)
      } else {
        // Simulação de login
        console.log('Fazendo login:', formData)
      }
      
      // Simular sucesso
      setTimeout(() => {
        onLogin({
          id: '1',
          email: formData.email,
          name: formData.name || 'Usuário',
          token: 'fake-jwt-token'
        })
      }, 1000)
    } catch (err) {
      setError(err.message || 'Erro ao fazer login')
      setLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            SEFAZ-MT 2025
          </h1>
          <p className="text-primary-100 text-lg">
            Plataforma Inteligente de Estudos
          </p>
          <p className="text-primary-200 text-sm mt-2">
            Sistema de simulados, análise de desempenho e plano de estudos adaptativo
          </p>
        </div>
        
        {/* Card de Login */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            {isSignUp ? 'Criar Conta' : 'Entrar'}
          </h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Seu nome completo"
                  required={isSignUp}
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="seu@email.com"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Carregando...' : (isSignUp ? 'Criar Conta' : 'Entrar')}
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              {isSignUp ? 'Já tem uma conta? Entrar' : 'Não tem conta? Cadastre-se'}
            </button>
          </div>
        </div>
        
        {/* Footer Info */}
        <div className="mt-8 text-center text-primary-100 text-sm">
          <p className="mb-2">🎯 Baseado no edital oficial SEFAZ-MT 2025</p>
          <p className="mb-2">📊 Análise histórica da banca FCC</p>
          <p>🚀 Sistema adaptativo com IA</p>
        </div>
      </div>
    </div>
  )
}

export default Login
