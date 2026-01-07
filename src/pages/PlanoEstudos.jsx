import React, { useState } from 'react'

const PlanoEstudos = () => {
  const [view, setView] = useState('recommended') // recommended, all, completed
  
  // Dados de exemplo - calculados pelo algoritmo de priorização
  const studyPlan = [
    {
      id: 1,
      topic: 'Banco de Dados - SQL',
      discipline: 'Tecnologia da Informação',
      priority: 5,
      fccFrequency: 85,
      currentAccuracy: 82,
      estimatedHours: 8,
      roiScore: 95.2,
      status: 'em_andamento',
      progress: 60,
      reason: 'Alta frequência FCC + Peso 2 da disciplina'
    },
    {
      id: 2,
      topic: 'Segurança da Informação - ISO 27001/27002',
      discipline: 'Tecnologia da Informação',
      priority: 5,
      fccFrequency: 80,
      currentAccuracy: 78,
      estimatedHoras: 10,
      roiScore: 92.0,
      status: 'em_andamento',
      progress: 40,
      reason: 'Muito cobrado pela FCC + Disciplina peso 2'
    },
    {
      id: 3,
      topic: 'ICMS - Lei Kandir',
      discipline: 'Direito Tributário',
      priority: 4,
      fccFrequency: 85,
      currentAccuracy: 65,
      estimatedHours: 12,
      roiScore: 88.5,
      status: 'nao_iniciado',
      progress: 0,
      reason: 'Desempenho baixo + Alta frequência FCC'
    },
    {
      id: 4,
      topic: 'Governança de TI - COBIT',
      discipline: 'Tecnologia da Informação',
      priority: 4,
      fccFrequency: 75,
      currentAccuracy: 72,
      estimatedHours: 8,
      roiScore: 85.3,
      status: 'nao_iniciado',
      progress: 0,
      reason: 'Peso 2 + Boa frequência FCC'
    },
    {
      id: 5,
      topic: 'Auditoria Fiscal',
      discipline: 'Auditoria',
      priority: 3,
      fccFrequency: 88,
      currentAccuracy: 58,
      estimatedHours: 15,
      roiScore: 78.2,
      status: 'nao_iniciado',
      progress: 0,
      reason: 'Desempenho crítico + Alta frequência'
    },
    {
      id: 6,
      topic: 'Juros Compostos',
      discipline: 'Matemática Financeira',
      priority: 3,
      fccFrequency: 88,
      currentAccuracy: 75,
      estimatedHours: 6,
      roiScore: 82.0,
      status: 'concluido',
      progress: 100,
      reason: 'Peso 2 + Muito cobrado'
    },
  ]
  
  const getPriorityLabel = (priority) => {
    const labels = {
      5: { text: 'Crítico', color: 'bg-red-500', icon: '🚨' },
      4: { text: 'Alto', color: 'bg-orange-500', icon: '⚠️' },
      3: { text: 'Médio', color: 'bg-yellow-500', icon: '⚡' },
      2: { text: 'Baixo', color: 'bg-blue-500', icon: 'ℹ️' },
      1: { text: 'Opcional', color: 'bg-gray-500', icon: '📌' }
    }
    return labels[priority] || labels[3]
  }
  
  const getStatusLabel = (status) => {
    const labels = {
      'nao_iniciado': { text: 'Não Iniciado', color: 'bg-gray-100 text-gray-800' },
      'em_andamento': { text: 'Em Andamento', color: 'bg-blue-100 text-blue-800' },
      'concluido': { text: 'Concluído', color: 'bg-green-100 text-green-800' }
    }
    return labels[status] || labels['nao_iniciado']
  }
  
  const filteredPlan = studyPlan.filter(item => {
    if (view === 'recommended') return item.priority >= 4 && item.status !== 'concluido'
    if (view === 'completed') return item.status === 'concluido'
    return true
  })
  
  const stats = {
    totalTopics: studyPlan.length,
    completed: studyPlan.filter(t => t.status === 'concluido').length,
    inProgress: studyPlan.filter(t => t.status === 'em_andamento').length,
    notStarted: studyPlan.filter(t => t.status === 'nao_iniciado').length,
    totalHours: studyPlan.reduce((sum, t) => sum + t.estimatedHours, 0),
    completedHours: studyPlan.filter(t => t.status === 'concluido').reduce((sum, t) => sum + t.estimatedHours, 0)
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Plano de Estudos Adaptativo</h1>
        <p className="text-orange-100">
          Estude de forma inteligente: priorize o que dá mais retorno
        </p>
      </div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-sm opacity-90 mb-1">Tópicos Totais</div>
          <div className="text-4xl font-bold">{stats.totalTopics}</div>
        </div>
        
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-sm opacity-90 mb-1">Concluídos</div>
          <div className="text-4xl font-bold">{stats.completed}</div>
          <div className="text-xs opacity-75 mt-1">
            {Math.round(stats.completed / stats.totalTopics * 100)}% do plano
          </div>
        </div>
        
        <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <div className="text-sm opacity-90 mb-1">Em Andamento</div>
          <div className="text-4xl font-bold">{stats.inProgress}</div>
        </div>
        
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-sm opacity-90 mb-1">Horas Estimadas</div>
          <div className="text-4xl font-bold">{stats.totalHours}h</div>
          <div className="text-xs opacity-75 mt-1">
            {stats.completedHours}h concluídas
          </div>
        </div>
      </div>
      
      {/* View Selector */}
      <div className="flex space-x-2">
        <button
          onClick={() => setView('recommended')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            view === 'recommended'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🎯 Recomendados
        </button>
        <button
          onClick={() => setView('all')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            view === 'all'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          📚 Todos
        </button>
        <button
          onClick={() => setView('completed')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            view === 'completed'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ✅ Concluídos
        </button>
      </div>
      
      {/* Algorithm Explanation */}
      <div className="card bg-blue-50 border-l-4 border-blue-500">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🧠 Como funciona o algoritmo?</h3>
        <p className="text-blue-700 text-sm mb-3">
          O plano de estudos é calculado automaticamente com base em:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-blue-700">
          <div className="flex items-start space-x-2">
            <span>📊</span>
            <span><strong>Peso da disciplina:</strong> Prova 2 vale o dobro</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>📈</span>
            <span><strong>Frequência FCC:</strong> Tópicos mais cobrados</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>🎯</span>
            <span><strong>Seu desempenho:</strong> Prioriza pontos fracos</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>⏱️</span>
            <span><strong>ROI:</strong> Retorno por hora de estudo</span>
          </div>
        </div>
        <div className="mt-3 p-3 bg-blue-100 rounded-lg">
          <p className="text-xs text-blue-800">
            <strong>Fórmula:</strong> ROI = (Peso × Frequência FCC × (1 - Desempenho Atual)) / Horas Estimadas
          </p>
        </div>
      </div>
      
      {/* Study Plan List */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          {view === 'recommended' && 'Tópicos Prioritários'}
          {view === 'all' && 'Todos os Tópicos'}
          {view === 'completed' && 'Tópicos Concluídos'}
        </h2>
        
        <div className="space-y-4">
          {filteredPlan.map((item, index) => {
            const priorityInfo = getPriorityLabel(item.priority)
            const statusInfo = getStatusLabel(item.status)
            
            return (
              <div key={item.id} className="border-2 border-gray-200 rounded-lg p-5 hover:border-primary-300 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                      <span className={`${priorityInfo.color} text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1`}>
                        <span>{priorityInfo.icon}</span>
                        <span>{priorityInfo.text}</span>
                      </span>
                      <span className={`${statusInfo.color} px-3 py-1 rounded-full text-sm font-semibold`}>
                        {statusInfo.text}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{item.topic}</h3>
                    <p className="text-sm text-gray-600 mb-2">{item.discipline}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-700 mb-3">
                      <div className="flex items-center space-x-1">
                        <span>📊</span>
                        <span>Frequência FCC: <strong>{item.fccFrequency}%</strong></span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>🎯</span>
                        <span>Seu desempenho: <strong>{item.currentAccuracy}%</strong></span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>⏱️</span>
                        <span>Horas estimadas: <strong>{item.estimatedHours}h</strong></span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>💎</span>
                        <span>ROI: <strong>{item.roiScore.toFixed(1)}</strong></span>
                      </div>
                    </div>
                    
                    <div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-400 mb-3">
                      <p className="text-sm text-yellow-800">
                        <strong>Por que estudar?</strong> {item.reason}
                      </p>
                    </div>
                    
                    {item.status !== 'nao_iniciado' && (
                      <div>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Progresso</span>
                          <span>{item.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all ${
                              item.status === 'concluido' ? 'bg-green-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-4 flex flex-col space-y-2">
                    {item.status === 'nao_iniciado' && (
                      <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap">
                        🚀 Iniciar
                      </button>
                    )}
                    {item.status === 'em_andamento' && (
                      <>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                          📚 Continuar
                        </button>
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                          ✅ Concluir
                        </button>
                      </>
                    )}
                    {item.status === 'concluido' && (
                      <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors whitespace-nowrap">
                        🔄 Revisar
                      </button>
                    )}
                    <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors whitespace-nowrap">
                      🎥 Vídeos
                    </button>
                    <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors whitespace-nowrap">
                      ❓ Questões
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Tips */}
      <div className="card bg-green-50 border-l-4 border-green-500">
        <h3 className="text-lg font-semibold text-green-800 mb-2">💡 Dicas de Estudo</h3>
        <ul className="space-y-2 text-green-700 text-sm">
          <li>• Siga a ordem recomendada - ela maximiza seu retorno sobre o tempo investido</li>
          <li>• Foque nos tópicos críticos (🚨) primeiro - eles têm maior impacto na sua nota</li>
          <li>• Revise tópicos concluídos regularmente para manter a retenção</li>
          <li>• O plano se adapta automaticamente conforme você evolui</li>
          <li>• Combine teoria (vídeos) + prática (questões) para melhor fixação</li>
        </ul>
      </div>
    </div>
  )
}

export default PlanoEstudos
