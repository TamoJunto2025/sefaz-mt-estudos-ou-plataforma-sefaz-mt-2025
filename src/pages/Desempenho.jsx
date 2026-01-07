import React, { useState } from 'react'
import { LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

const Desempenho = () => {
  const [timeRange, setTimeRange] = useState('30') // 7, 30, 90 dias
  
  // Dados de exemplo
  const evolutionData = [
    { date: '01/12', accuracy: 55, questions: 20 },
    { date: '08/12', accuracy: 58, questions: 25 },
    { date: '15/12', accuracy: 62, questions: 30 },
    { date: '22/12', accuracy: 65, questions: 28 },
    { date: '29/12', accuracy: 68, questions: 35 },
    { date: '05/01', accuracy: 70, questions: 32 },
  ]
  
  const disciplinePerformance = [
    { name: 'TI', accuracy: 75, questions: 120, avgTime: 2.5 },
    { name: 'Dir. Tributário', accuracy: 62, questions: 80, avgTime: 3.2 },
    { name: 'Contabilidade', accuracy: 70, questions: 65, avgTime: 2.8 },
    { name: 'Mat. Financeira', accuracy: 68, questions: 55, avgTime: 3.0 },
    { name: 'Português', accuracy: 72, questions: 45, avgTime: 2.2 },
    { name: 'Raciocínio Lógico', accuracy: 65, questions: 40, avgTime: 2.7 },
    { name: 'Auditoria', accuracy: 58, questions: 30, avgTime: 3.5 },
  ]
  
  const topicPerformance = [
    { topic: 'Banco de Dados - SQL', accuracy: 82, subject: 'TI' },
    { topic: 'Segurança - ISO 27001', accuracy: 78, subject: 'TI' },
    { topic: 'Governança - COBIT', accuracy: 72, subject: 'TI' },
    { topic: 'ICMS - Lei Kandir', accuracy: 65, subject: 'Dir. Tributário' },
    { topic: 'CTN', accuracy: 60, subject: 'Dir. Tributário' },
    { topic: 'Juros Compostos', accuracy: 75, subject: 'Mat. Financeira' },
  ]
  
  const radarData = [
    { subject: 'TI', score: 75, fullMark: 100 },
    { subject: 'Tributário', score: 62, fullMark: 100 },
    { subject: 'Contabilidade', score: 70, fullMark: 100 },
    { subject: 'Matemática', score: 68, fullMark: 100 },
    { subject: 'Português', score: 72, fullMark: 100 },
    { subject: 'Raciocínio', score: 65, fullMark: 100 },
  ]
  
  const stats = {
    totalQuestions: 456,
    correctAnswers: 312,
    accuracy: 68.4,
    avgTimePerQuestion: 2.8,
    studyDays: 45,
    currentStreak: 7,
    bestDiscipline: 'Tecnologia da Informação',
    worstDiscipline: 'Auditoria',
    projectedScore: 165 // sobre 240 pontos totais
  }
  
  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 70) return '#10b981' // green
    if (accuracy >= 50) return '#f59e0b' // yellow
    return '#ef4444' // red
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Análise de Desempenho</h1>
        <p className="text-purple-100">
          Acompanhe sua evolução e identifique pontos de melhoria
        </p>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-sm opacity-90 mb-1">Taxa de Acerto Geral</div>
          <div className="text-4xl font-bold">{stats.accuracy}%</div>
          <div className="text-xs opacity-75 mt-2">
            {stats.correctAnswers} de {stats.totalQuestions} questões
          </div>
        </div>
        
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-sm opacity-90 mb-1">Projeção de Nota</div>
          <div className="text-4xl font-bold">{stats.projectedScore}</div>
          <div className="text-xs opacity-75 mt-2">
            de 240 pontos totais ({Math.round(stats.projectedScore / 240 * 100)}%)
          </div>
        </div>
        
        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="text-sm opacity-90 mb-1">Tempo Médio/Questão</div>
          <div className="text-4xl font-bold">{stats.avgTimePerQuestion}min</div>
          <div className="text-xs opacity-75 mt-2">
            Ideal: 2-3 minutos por questão
          </div>
        </div>
        
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-sm opacity-90 mb-1">Sequência Atual</div>
          <div className="text-4xl font-bold">{stats.currentStreak} 🔥</div>
          <div className="text-xs opacity-75 mt-2">
            dias consecutivos de estudo
          </div>
        </div>
      </div>
      
      {/* Time Range Selector */}
      <div className="flex justify-end space-x-2">
        {['7', '30', '90'].map((days) => (
          <button
            key={days}
            onClick={() => setTimeRange(days)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              timeRange === days
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {days} dias
          </button>
        ))}
      </div>
      
      {/* Evolution Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Evolução de Desempenho</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={evolutionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" domain={[0, 100]} label={{ value: 'Acertos (%)', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Questões', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#3b82f6" strokeWidth={3} name="Taxa de Acerto (%)" />
            <Line yAxisId="right" type="monotone" dataKey="questions" stroke="#10b981" strokeWidth={2} name="Questões Respondidas" />
          </LineChart>
        </ResponsiveContainer>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-blue-800">
            📈 <strong>Tendência:</strong> Você está evoluindo consistentemente! Sua taxa de acerto aumentou 15% nos últimos 30 dias.
          </p>
        </div>
      </div>
      
      {/* Discipline Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Desempenho por Disciplina</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={disciplinePerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="name" type="category" width={120} />
              <Tooltip />
              <Bar dataKey="accuracy" name="Taxa de Acerto (%)">
                {disciplinePerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getAccuracyColor(entry.accuracy)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Visão Geral - Radar</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar name="Desempenho" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Topic Performance Table */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Desempenho por Tópico</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tópico</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Disciplina</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Taxa de Acerto</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {topicPerformance.map((topic, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{topic.topic}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{topic.subject}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      topic.accuracy >= 70 ? 'bg-green-100 text-green-800' :
                      topic.accuracy >= 50 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {topic.accuracy}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-sm">
                    {topic.accuracy >= 70 ? '✅ Bom' : topic.accuracy >= 50 ? '⚠️ Atenção' : '🚨 Crítico'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-green-50 border-l-4 border-green-500">
          <h3 className="text-lg font-semibold text-green-800 mb-3">💪 Pontos Fortes</h3>
          <ul className="space-y-2 text-green-700 text-sm">
            <li>• <strong>{stats.bestDiscipline}</strong> - Excelente desempenho (75%)</li>
            <li>• <strong>Banco de Dados - SQL</strong> - Domínio consolidado (82%)</li>
            <li>• <strong>Consistência</strong> - {stats.currentStreak} dias de estudo seguidos</li>
          </ul>
        </div>
        
        <div className="card bg-orange-50 border-l-4 border-orange-500">
          <h3 className="text-lg font-semibold text-orange-800 mb-3">⚠️ Precisa de Atenção</h3>
          <ul className="space-y-2 text-orange-700 text-sm">
            <li>• <strong>{stats.worstDiscipline}</strong> - Requer mais prática (58%)</li>
            <li>• <strong>CTN</strong> - Tópico crítico (60%)</li>
            <li>• <strong>Tempo médio</strong> - Ligeiramente acima do ideal</li>
          </ul>
        </div>
      </div>
      
      {/* Projection */}
      <div className="card bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">🎯 Projeção de Aprovação</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Nota Projetada</span>
              <span className="text-sm font-semibold text-gray-900">{stats.projectedScore} / 240 pontos</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all"
                style={{ width: `${(stats.projectedScore / 240) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="p-3 bg-white rounded-lg">
              <div className="text-xs text-gray-600 mb-1">Nota Mínima (50%)</div>
              <div className="text-lg font-bold text-gray-900">120 pontos</div>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <div className="text-xs text-gray-600 mb-1">Margem de Segurança</div>
              <div className="text-lg font-bold text-green-600">+{stats.projectedScore - 120} pontos</div>
            </div>
          </div>
          
          <p className="text-sm text-gray-700 mt-4">
            Com base no seu desempenho atual, você está <strong className="text-green-600">acima da nota de corte</strong>. 
            Continue praticando, especialmente em {stats.worstDiscipline}, para aumentar sua margem de segurança.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Desempenho
