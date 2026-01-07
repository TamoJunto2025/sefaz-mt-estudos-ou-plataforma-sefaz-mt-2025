import React, { useState } from 'react'

const Videos = () => {
  const [selectedDiscipline, setSelectedDiscipline] = useState('all')
  const [selectedTopic, setSelectedTopic] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  
  // Dados de exemplo - vídeos curados do YouTube
  const videos = [
    {
      id: 1,
      title: 'SQL Completo - Do Básico ao Avançado para Concursos',
      channel: 'Curso em Vídeo',
      discipline: 'TI',
      topic: 'Banco de Dados - SQL',
      duration: 180,
      level: 'intermediario',
      youtubeId: 'Ofktsne-utM',
      thumbnail: 'https://img.youtube.com/vi/Ofktsne-utM/mqdefault.jpg',
      views: 250000,
      likes: 12000,
      qualityScore: 95,
      isRecommended: true,
      watched: false
    },
    {
      id: 2,
      title: 'ISO 27001 e 27002 - Segurança da Informação para FCC',
      channel: 'Estratégia Concursos',
      discipline: 'TI',
      topic: 'Segurança - ISO 27001/27002',
      duration: 120,
      level: 'avancado',
      youtubeId: 'dQw4w9WgXcQ',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
      views: 180000,
      likes: 9500,
      qualityScore: 92,
      isRecommended: true,
      watched: true
    },
    {
      id: 3,
      title: 'COBIT 5 - Governança de TI Completo',
      channel: 'Gran Cursos Online',
      discipline: 'TI',
      topic: 'Governança - COBIT',
      duration: 150,
      level: 'intermediario',
      youtubeId: 'jNQXAC9IVRw',
      thumbnail: 'https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg',
      views: 120000,
      likes: 7800,
      qualityScore: 88,
      isRecommended: true,
      watched: false
    },
    {
      id: 4,
      title: 'ICMS e Lei Kandir - Direito Tributário para Concursos',
      channel: 'Alfacon Concursos',
      discipline: 'Direito Tributário',
      topic: 'ICMS - Lei Kandir',
      duration: 200,
      level: 'avancado',
      youtubeId: 'M7lc1UVf-VE',
      thumbnail: 'https://img.youtube.com/vi/M7lc1UVf-VE/mqdefault.jpg',
      views: 95000,
      likes: 6200,
      qualityScore: 90,
      isRecommended: true,
      watched: false
    },
    {
      id: 5,
      title: 'Juros Compostos - Matemática Financeira Descomplicada',
      channel: 'Matemática Rio',
      discipline: 'Matemática Financeira',
      topic: 'Juros Compostos',
      duration: 45,
      level: 'basico',
      youtubeId: '9bZkp7q19f0',
      thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg',
      views: 300000,
      likes: 15000,
      qualityScore: 94,
      isRecommended: true,
      watched: true
    },
    {
      id: 6,
      title: 'LGPD - Lei Geral de Proteção de Dados Explicada',
      channel: 'TI para Concursos',
      discipline: 'TI',
      topic: 'LGPD',
      duration: 90,
      level: 'intermediario',
      youtubeId: 'kJQP7kiw5Fk',
      thumbnail: 'https://img.youtube.com/vi/kJQP7kiw5Fk/mqdefault.jpg',
      views: 85000,
      likes: 5500,
      qualityScore: 87,
      isRecommended: false,
      watched: false
    },
  ]
  
  const filteredVideos = videos.filter(video => {
    if (selectedDiscipline !== 'all' && video.discipline !== selectedDiscipline) return false
    if (selectedTopic !== 'all' && video.topic !== selectedTopic) return false
    if (selectedLevel !== 'all' && video.level !== selectedLevel) return false
    return true
  })
  
  const getLevelLabel = (level) => {
    const labels = {
      basico: { text: 'Básico', color: 'bg-green-100 text-green-800' },
      intermediario: { text: 'Intermediário', color: 'bg-yellow-100 text-yellow-800' },
      avancado: { text: 'Avançado', color: 'bg-red-100 text-red-800' }
    }
    return labels[level] || labels.basico
  }
  
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) return `${hours}h ${mins}min`
    return `${mins}min`
  }
  
  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(0)}K`
    return views
  }
  
  const stats = {
    totalVideos: videos.length,
    totalDuration: videos.reduce((sum, v) => sum + v.duration, 0),
    watched: videos.filter(v => v.watched).length,
    recommended: videos.filter(v => v.isRecommended).length
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 to-pink-700 rounded-lg shadow-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Curadoria de Vídeos</h1>
        <p className="text-pink-100">
          Vídeos selecionados do YouTube focados em concursos fiscais e no estilo FCC
        </p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-sm opacity-90 mb-1">Vídeos Disponíveis</div>
          <div className="text-4xl font-bold">{stats.totalVideos}</div>
        </div>
        
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-sm opacity-90 mb-1">Vídeos Assistidos</div>
          <div className="text-4xl font-bold">{stats.watched}</div>
          <div className="text-xs opacity-75 mt-1">
            {Math.round(stats.watched / stats.totalVideos * 100)}% concluído
          </div>
        </div>
        
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-sm opacity-90 mb-1">Duração Total</div>
          <div className="text-4xl font-bold">{Math.round(stats.totalDuration / 60)}h</div>
          <div className="text-xs opacity-75 mt-1">
            {formatDuration(stats.totalDuration)} de conteúdo
          </div>
        </div>
        
        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="text-sm opacity-90 mb-1">Recomendados</div>
          <div className="text-4xl font-bold">{stats.recommended}</div>
          <div className="text-xs opacity-75 mt-1">
            Alta qualidade
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Disciplina
            </label>
            <select
              value={selectedDiscipline}
              onChange={(e) => setSelectedDiscipline(e.target.value)}
              className="input-field"
            >
              <option value="all">Todas</option>
              <option value="TI">Tecnologia da Informação</option>
              <option value="Direito Tributário">Direito Tributário</option>
              <option value="Matemática Financeira">Matemática Financeira</option>
              <option value="Contabilidade">Contabilidade</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tópico
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="input-field"
            >
              <option value="all">Todos</option>
              <option value="Banco de Dados - SQL">Banco de Dados - SQL</option>
              <option value="Segurança - ISO 27001/27002">Segurança - ISO 27001/27002</option>
              <option value="Governança - COBIT">Governança - COBIT</option>
              <option value="ICMS - Lei Kandir">ICMS - Lei Kandir</option>
              <option value="Juros Compostos">Juros Compostos</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nível
            </label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="input-field"
            >
              <option value="all">Todos</option>
              <option value="basico">Básico</option>
              <option value="intermediario">Intermediário</option>
              <option value="avancado">Avançado</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => {
          const levelInfo = getLevelLabel(video.level)
          
          return (
            <div key={video.id} className="card hover:shadow-xl transition-shadow">
              {/* Thumbnail */}
              <div className="relative mb-4 rounded-lg overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  {formatDuration(video.duration)}
                </div>
                {video.isRecommended && (
                  <div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    ⭐ Recomendado
                  </div>
                )}
                {video.watched && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    ✓ Assistido
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-bold text-gray-900 line-clamp-2 min-h-[3rem]">
                  {video.title}
                </h3>
                
                <div className="text-sm text-gray-600">
                  📺 {video.channel}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {video.discipline}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs ${levelInfo.color}`}>
                    {levelInfo.text}
                  </span>
                </div>
                
                <div className="text-xs text-gray-500">
                  {video.topic}
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>👁️ {formatViews(video.views)}</span>
                  <span>👍 {formatViews(video.likes)}</span>
                  <span>⭐ {video.qualityScore}/100</span>
                </div>
                
                <div className="flex space-x-2 pt-2">
                  <a
                    href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center py-2"
                  >
                    ▶️ Assistir
                  </a>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                    📝
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {filteredVideos.length === 0 && (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🎥</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Nenhum vídeo encontrado
          </h3>
          <p className="text-gray-600">
            Tente ajustar os filtros para ver mais resultados
          </p>
        </div>
      )}
      
      {/* Tips */}
      <div className="card bg-purple-50 border-l-4 border-purple-500">
        <h3 className="text-lg font-semibold text-purple-800 mb-2">💡 Dicas de Aproveitamento</h3>
        <ul className="space-y-2 text-purple-700 text-sm">
          <li>• Assista aos vídeos recomendados (⭐) primeiro - eles têm melhor qualidade</li>
          <li>• Comece pelos vídeos básicos se você não domina o tópico</li>
          <li>• Faça anotações durante os vídeos usando o botão 📝</li>
          <li>• Após assistir, resolva questões do tópico para fixar o conteúdo</li>
          <li>• Ajuste a velocidade de reprodução no YouTube (1.25x ou 1.5x) para otimizar o tempo</li>
        </ul>
      </div>
      
      {/* Criteria */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">🎯 Critérios de Curadoria</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="flex items-start space-x-2">
            <span>✅</span>
            <span><strong>Foco em concursos:</strong> Conteúdo direcionado para provas</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>✅</span>
            <span><strong>Estilo FCC:</strong> Abordagem alinhada com a banca</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>✅</span>
            <span><strong>Qualidade técnica:</strong> Áudio e vídeo claros</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>✅</span>
            <span><strong>Atualização:</strong> Conteúdo recente e relevante</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>✅</span>
            <span><strong>Objetividade:</strong> Direto ao ponto, sem enrolação</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>✅</span>
            <span><strong>Avaliação positiva:</strong> Bom feedback da comunidade</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Videos
