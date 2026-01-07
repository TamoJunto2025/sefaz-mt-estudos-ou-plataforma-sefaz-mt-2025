import React, { useState } from 'react'

const BancoQuestoes = () => {
  const [filters, setFilters] = useState({
    discipline: '',
    topic: '',
    difficulty: '',
    year: '',
    onlyUnanswered: false,
    onlyWrong: false
  })
  
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [userAnswer, setUserAnswer] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  
  // Dados de exemplo
  const questions = [
    {
      id: 1,
      discipline: 'Tecnologia da Informação',
      topic: 'Banco de Dados - SQL',
      difficulty: 3,
      year: 2022,
      source: 'FCC - SEFAZ-PE 2022',
      text: 'Em SQL, qual comando é utilizado para modificar a estrutura de uma tabela existente?',
      options: {
        a: 'UPDATE TABLE',
        b: 'MODIFY TABLE',
        c: 'ALTER TABLE',
        d: 'CHANGE TABLE',
        e: 'EDIT TABLE'
      },
      correctAnswer: 'c',
      explanation: 'O comando ALTER TABLE é utilizado em SQL para modificar a estrutura de uma tabela existente, permitindo adicionar, modificar ou remover colunas, além de alterar constraints e índices.',
      answered: false,
      favorite: false
    },
    {
      id: 2,
      discipline: 'Tecnologia da Informação',
      topic: 'Segurança da Informação - ISO 27001',
      difficulty: 4,
      year: 2022,
      source: 'FCC - SEFAZ-PE 2022',
      text: 'Segundo a ISO/IEC 27001, o SGSI (Sistema de Gestão de Segurança da Informação) deve seguir o ciclo PDCA. A fase "Check" corresponde a qual atividade?',
      options: {
        a: 'Implementar e operar o SGSI',
        b: 'Estabelecer o SGSI',
        c: 'Monitorar e analisar criticamente o SGSI',
        d: 'Manter e melhorar o SGSI',
        e: 'Documentar o SGSI'
      },
      correctAnswer: 'c',
      explanation: 'No ciclo PDCA (Plan-Do-Check-Act), a fase "Check" corresponde a monitorar e analisar criticamente o SGSI, verificando se os objetivos estão sendo alcançados e identificando não conformidades.',
      answered: true,
      userAnswer: 'c',
      isCorrect: true,
      favorite: true
    }
  ]
  
  const handleFilterChange = (field, value) => {
    setFilters({ ...filters, [field]: value })
  }
  
  const handleAnswerSelect = (answer) => {
    setUserAnswer(answer)
  }
  
  const handleSubmitAnswer = () => {
    setShowAnswer(true)
    // Aqui você salvaria a resposta no banco de dados
  }
  
  const handleNextQuestion = () => {
    setSelectedQuestion(null)
    setUserAnswer(null)
    setShowAnswer(false)
  }
  
  const getDifficultyLabel = (level) => {
    const labels = {
      1: { text: 'Muito Fácil', color: 'bg-green-100 text-green-800' },
      2: { text: 'Fácil', color: 'bg-green-100 text-green-700' },
      3: { text: 'Médio', color: 'bg-yellow-100 text-yellow-800' },
      4: { text: 'Difícil', color: 'bg-orange-100 text-orange-800' },
      5: { text: 'Muito Difícil', color: 'bg-red-100 text-red-800' }
    }
    return labels[level] || labels[3]
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Banco de Questões</h1>
        <p className="text-green-100">
          Pratique com questões reais da FCC organizadas por disciplina e tópico
        </p>
      </div>
      
      {/* Filters */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Disciplina
            </label>
            <select
              value={filters.discipline}
              onChange={(e) => handleFilterChange('discipline', e.target.value)}
              className="input-field"
            >
              <option value="">Todas</option>
              <option value="ti">Tecnologia da Informação</option>
              <option value="tributario">Direito Tributário</option>
              <option value="contabilidade">Contabilidade</option>
              <option value="matematica">Matemática Financeira</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tópico
            </label>
            <select
              value={filters.topic}
              onChange={(e) => handleFilterChange('topic', e.target.value)}
              className="input-field"
            >
              <option value="">Todos</option>
              <option value="sql">Banco de Dados - SQL</option>
              <option value="iso">Segurança - ISO 27001</option>
              <option value="cobit">Governança - COBIT</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dificuldade
            </label>
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="input-field"
            >
              <option value="">Todas</option>
              <option value="1">Muito Fácil</option>
              <option value="2">Fácil</option>
              <option value="3">Médio</option>
              <option value="4">Difícil</option>
              <option value="5">Muito Difícil</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ano
            </label>
            <select
              value={filters.year}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              className="input-field"
            >
              <option value="">Todos</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
            </select>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.onlyUnanswered}
              onChange={(e) => handleFilterChange('onlyUnanswered', e.target.checked)}
              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Apenas não respondidas</span>
          </label>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.onlyWrong}
              onChange={(e) => handleFilterChange('onlyWrong', e.target.checked)}
              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Apenas erradas anteriormente</span>
          </label>
        </div>
      </div>
      
      {/* Questions List */}
      {!selectedQuestion ? (
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Questões Disponíveis ({questions.length})
            </h2>
            <button className="btn-primary">
              🎲 Questão Aleatória
            </button>
          </div>
          
          <div className="space-y-3">
            {questions.map((question) => (
              <div
                key={question.id}
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => setSelectedQuestion(question)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyLabel(question.difficulty).color}`}>
                        {getDifficultyLabel(question.difficulty).text}
                      </span>
                      {question.answered && (
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          question.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {question.isCorrect ? '✓ Acertou' : '✗ Errou'}
                        </span>
                      )}
                      {question.favorite && (
                        <span className="text-yellow-500">⭐</span>
                      )}
                    </div>
                    <div className="font-medium text-gray-900 mb-1">{question.discipline}</div>
                    <div className="text-sm text-gray-600 mb-2">{question.topic}</div>
                    <div className="text-sm text-gray-800 line-clamp-2">{question.text}</div>
                    <div className="text-xs text-gray-500 mt-2">{question.source}</div>
                  </div>
                  
                  <button className="ml-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    Resolver →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Question Detail */
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handleNextQuestion}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <span>←</span>
              <span>Voltar</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-yellow-500">
                {selectedQuestion.favorite ? '⭐ Favoritada' : '☆ Favoritar'}
              </button>
              <span className={`px-3 py-1 rounded text-sm font-medium ${getDifficultyLabel(selectedQuestion.difficulty).color}`}>
                {getDifficultyLabel(selectedQuestion.difficulty).text}
              </span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-1">{selectedQuestion.discipline} • {selectedQuestion.topic}</div>
            <div className="text-xs text-gray-500">{selectedQuestion.source}</div>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <p className="text-lg text-gray-900 leading-relaxed">{selectedQuestion.text}</p>
          </div>
          
          <div className="space-y-3 mb-6">
            {Object.entries(selectedQuestion.options).map(([key, value]) => (
              <button
                key={key}
                onClick={() => !showAnswer && handleAnswerSelect(key)}
                disabled={showAnswer}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  showAnswer
                    ? key === selectedQuestion.correctAnswer
                      ? 'border-green-500 bg-green-50'
                      : key === userAnswer && key !== selectedQuestion.correctAnswer
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 bg-white'
                    : userAnswer === key
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 bg-white hover:border-primary-300'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <span className="font-bold text-gray-700">{key.toUpperCase()})</span>
                  <span className="flex-1 text-gray-900">{value}</span>
                  {showAnswer && key === selectedQuestion.correctAnswer && (
                    <span className="text-green-600 font-bold">✓</span>
                  )}
                  {showAnswer && key === userAnswer && key !== selectedQuestion.correctAnswer && (
                    <span className="text-red-600 font-bold">✗</span>
                  )}
                </div>
              </button>
            ))}
          </div>
          
          {!showAnswer ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!userAnswer}
              className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirmar Resposta
            </button>
          ) : (
            <div>
              <div className={`p-4 rounded-lg mb-4 ${
                userAnswer === selectedQuestion.correctAnswer
                  ? 'bg-green-50 border-2 border-green-500'
                  : 'bg-red-50 border-2 border-red-500'
              }`}>
                <div className="font-semibold text-lg mb-2">
                  {userAnswer === selectedQuestion.correctAnswer ? '✓ Resposta Correta!' : '✗ Resposta Incorreta'}
                </div>
                <div className="text-sm">
                  Gabarito: <strong>{selectedQuestion.correctAnswer.toUpperCase()}</strong>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                <div className="font-semibold text-blue-900 mb-2">📝 Explicação:</div>
                <p className="text-blue-800 text-sm leading-relaxed">{selectedQuestion.explanation}</p>
              </div>
              
              <button
                onClick={handleNextQuestion}
                className="btn-primary w-full py-3"
              >
                Próxima Questão →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default BancoQuestoes
