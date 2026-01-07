import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalSimulations: 12,
    totalQuestions: 456,
    averageAccuracy: 68.5,
    studyHours: 45,
    strongestDiscipline: 'Tecnologia da Informação',
    weakestDiscipline: 'Direito Tributário',
    daysUntilExam: 180
  })
  
  // Dados de exemplo para gráficos
  const evolutionData = [
    { date: '01/01', accuracy: 55 },
    { date: '08/01', accuracy: 58 },
    { date: '15/01', accuracy: 62 },
    { date: '22/01', accuracy: 65 },
    { date: '29/01', accuracy: 68 },
  ]
  
  const disciplineData = [
    { name: 'TI', accuracy: 75, questions: 120 },
    { name: 'Dir. Tributário', accuracy: 62, questions: 80 },
    { name: 'Contabilidade', accuracy: 70, questions: 65 },
    { name: 'Mat. Financeira', accuracy: 68, questions: 55 },
    { name: 'Português', accuracy: 72, questions: 45 },
    { name: 'Raciocínio Lógico', accuracy: 65, questions: 40 },
  ]
  
  const provaDistribution = [
    { name: 'Prova 1 (peso 1)', value: 80, color: '#3b82f6' },
    { name: 'Prova 2 (peso 2)', value: 160, color: '#10b981' },
  ]
  
  const quickActions = [
    { title: 'Novo Simulado', icon: '📝', link: '/simulados', color: 'bg-blue-500' },
    { title: 'Resolver Questões', icon: '❓', link: '/questoes', color: 'bg-green-500' },
    { title: 'Ver Desempenho', icon: '📈', link: '/desempenho', color: 'bg-purple-500' },
    { title: 'Plano de Estudos', icon: '📚', link: '/plano-estudos', color: 'bg-orange-500' },
  ]
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-primary-100">
          Bem-vindo à sua plataforma de estudos para SEFAZ-MT 2025
        </p>
        <div className="mt-4 flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <span className="text-4xl">🎯</span>
            <div>
              <div className="text-2xl font-bold">{stats.daysUntilExam} dias</div>
              <div className="text-sm text-primary-100">até a prova</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-4xl">📊</span>
            <div>
              <div className="text-2xl font-bold">{stats.averageAccuracy}%</div>
              <div className="text-sm text-primary-100">taxa de acerto</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-4xl">⏱️</span>
            <div>
              <div className="text-2xl font-bold">{stats.studyHours}h</div>
              <div className="text-sm text-primary-100">de estudo</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            to={action.link}
            className={`${action.color} hover:opacity-90 transition-opacity rounded-lg shadow-md p-6 text-white`}
          >
            <div className="text-4xl mb-2">{action.icon}</div>
            <div className="text-lg font-semibold">{action.title}</div>
          </Link>
        ))}
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Simulados Realizados</h3>
          <div className="text-4xl font-bold text-primary-600">{stats.totalSimulations}</div>
          <p className="text-sm text-gray-500 mt-2">Total de simulados completos</p>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Questões Respondidas</h3>
          <div className="text-4xl font-bold text-green-600">{stats.totalQuestions}</div>
          <p className="text-sm text-gray-500 mt-2">Questões praticadas</p>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Horas de Estudo</h3>
          <div className="text-4xl font-bold text-orange-600">{stats.studyHours}h</div>
          <p className="text-sm text-gray-500 mt-2">Tempo total dedicado</p>
        </div>
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Evolution Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Evolução de Desempenho</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={evolutionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="accuracy" stroke="#3b82f6" strokeWidth={2} name="Taxa de Acerto (%)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Discipline Performance */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Desempenho por Disciplina</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={disciplineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="accuracy" fill="#10b981" name="Taxa de Acerto (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-green-50 border-l-4 border-green-500">
          <h3 className="text-lg font-semibold text-green-800 mb-2">💪 Ponto Forte</h3>
          <p className="text-green-700">
            Você está indo muito bem em <strong>{stats.strongestDiscipline}</strong>! 
            Continue praticando para manter o desempenho.
          </p>
        </div>
        
        <div className="card bg-orange-50 border-l-4 border-orange-500">
          <h3 className="text-lg font-semibold text-orange-800 mb-2">⚠️ Precisa de Atenção</h3>
          <p className="text-orange-700">
            <strong>{stats.weakestDiscipline}</strong> precisa de mais atenção. 
            Recomendamos focar nesta disciplina nos próximos dias.
          </p>
        </div>
      </div>
      
      {/* Distribution Info */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Distribuição da Prova</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={provaDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value} pts`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {provaDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800">Prova 1 - Conhecimentos Gerais e Básicos</h4>
              <p className="text-sm text-gray-600">80 questões × peso 1 = 80 pontos</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Prova 2 - Conhecimentos Específicos</h4>
              <p className="text-sm text-gray-600">80 questões × peso 2 = 160 pontos</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800">
                <strong>⚡ Dica:</strong> A Prova 2 vale DOBRO! TI sozinha representa 37,5% da nota final.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
