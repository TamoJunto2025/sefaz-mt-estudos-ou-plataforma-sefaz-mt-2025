import React, { useState } from 'react'

const Simulados = () => {
  const [selectedType, setSelectedType] = useState(null)
  const [selectedDiscipline, setSelectedDiscipline] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)
  
  const simulationTypes = [
    {
      id: 'por_disciplina',
      title: 'Por Disciplina',
      icon: '📚',
      description: 'Simulado focado em uma disciplina específica',
      color: 'bg-blue-500'
    },
    {
      id: 'por_topico',
      title: 'Por Tópico',
      icon: '🎯',
      description: 'Simulado focado em um tópico específico',
      color: 'bg-green-500'
    },
    {
      id: 'misto',
      title: 'Prova Mista',
      icon: '🔀',
      description: 'Simulado com questões de múltiplas disciplinas (simula prova real)',
      color: 'bg-purple-500'
    },
    {
      id: 'pontos_fracos',
      title: 'Pontos Fracos',
      icon: '⚠️',
      description: 'Simulado focado nos seus pontos fracos',
      color: 'bg-orange-500'
    },
    {
      id: 'prova_completa',
      title: 'Prova Completa',
      icon: '📝',
      description: 'Simulado completo (Prova 1 + Prova 2)',
      color: 'bg-red-500'
    }
  ]
  
  const disciplines = [
    { id: 1, name: 'Tecnologia da Informação', questions: 45, prova: 2 },
    { id: 2, name: 'Direito Tributário', questions: 15, prova: 1 },
    { id: 3, name: 'Legislação Tributária Estadual', questions: 15, prova: 2 },
    { id: 4, name: 'Contabilidade Geral e de Custos', questions: 10, prova: 2 },
    { id: 5, name: 'Matemática Financeira', questions: 10, prova: 2 },
    { id: 6, name: 'Língua Portuguesa', questions: 10, prova: 1 },
    { id: 7, name: 'Raciocínio Lógico', questions: 10, prova: 1 },
    { id: 8, name: 'Auditoria', questions: 10, prova: 1 },
  ]
  
  const recentSimulations = [
    {
      id: 1,
      type: 'Por Disciplina',
      discipline: 'Tecnologia da Informação',
      date: '2025-01-06',
      score: 75,
      totalQuestions: 30,
      timeSpent: '45 min'
    },
    {
      id: 2,
      type: 'Prova Mista',
      discipline: 'Múltiplas',
      date: '2025-01-05',
      score: 68,
      totalQuestions: 50,
      timeSpent: '1h 20min'
    },
    {
      id: 3,
      type: 'Por Tópico',
      discipline: 'Banco de Dados - SQL',
      date: '2025-01-04',
      score: 82,
      totalQuestions: 20,
      timeSpent: '28 min'
    }
  ]
  
  const handleStartSimulation = () => {
    alert('Funcionalidade de iniciar simulado será implementada com integração ao Supabase')
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Simulados</h1>
        <p className="text-primary-100">
          Pratique com simulados cronometrados e correção automática
        </p>
      </div>
      
      {/* Simulation Types */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Escolha o Tipo de Simulado</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {simulationTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`${type.color} ${
                selectedType === type.id ? 'ring-4 ring-yellow-400' : ''
              } hover:opacity-90 transition-all rounded-lg shadow-md p-6 text-white text-left`}
            >
              <div className="text-4xl mb-3">{type.icon}</div>
              <div className="text-xl font-semibold mb-2">{type.title}</div>
              <div className="text-sm opacity-90">{type.description}</div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Configuration */}
      {selectedType && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Configurar Simulado</h2>
          
          {(selectedType === 'por_disciplina' || selectedType === 'por_topico') && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selecione a Disciplina
              </label>
              <select
                value={selectedDiscipline || ''}
                onChange={(e) => setSelectedDiscipline(e.target.value)}
                className="input-field"
              >
                <option value="">Escolha uma disciplina...</option>
                {disciplines.map((disc) => (
                  <option key={disc.id} value={disc.id}>
                    {disc.name} ({disc.questions} questões - Prova {disc.prova})
                  </option>
                ))}
              </select>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de Questões
              </label>
              <input
                type="number"
                min="10"
                max="80"
                defaultValue="30"
                className="input-field"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tempo Limite (minutos)
              </label>
              <input
                type="number"
                min="10"
                max="240"
                defaultValue="60"
                className="input-field"
              />
            </div>
          </div>
          
          <button
            onClick={handleStartSimulation}
            className="btn-primary w-full py-3 text-lg"
          >
            🚀 Iniciar Simulado
          </button>
        </div>
      )}
      
      {/* Recent Simulations */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Simulados Recentes</h2>
        <div className="space-y-3">
          {recentSimulations.map((sim) => (
            <div
              key={sim.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{sim.type}</div>
                <div className="text-sm text-gray-600">{sim.discipline}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {new Date(sim.date).toLocaleDateString('pt-BR')} • {sim.timeSpent}
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  sim.score >= 70 ? 'text-green-600' : sim.score >= 50 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {sim.score}%
                </div>
                <div className="text-xs text-gray-500">
                  {Math.round(sim.totalQuestions * sim.score / 100)}/{sim.totalQuestions} acertos
                </div>
              </div>
              
              <button className="ml-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Ver Gabarito
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* Tips */}
      <div className="card bg-blue-50 border-l-4 border-blue-500">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">💡 Dicas para Simulados</h3>
        <ul className="space-y-2 text-blue-700 text-sm">
          <li>• Faça simulados em ambiente silencioso, como na prova real</li>
          <li>• Respeite o tempo limite para simular a pressão da prova</li>
          <li>• Revise TODOS os erros e leia o gabarito comentado</li>
          <li>• Faça pelo menos 2 simulados por semana</li>
          <li>• Alterne entre simulados por disciplina e provas mistas</li>
        </ul>
      </div>
    </div>
  )
}

export default Simulados
