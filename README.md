# 🎯 Plataforma SEFAZ-MT 2025 - Sistema Inteligente de Estudos

Plataforma web completa de estudos para o concurso SEFAZ-MT 2025, com sistema inteligente de simulados, análise de desempenho, plano de estudos adaptativo, banco de questões e curadoria de vídeos, baseada no edital oficial e no histórico da banca FCC.

## 📋 Funcionalidades Principais

### 1. **Banco de Questões Estruturado**
- Questões organizadas por disciplina, tópico e dificuldade
- Gabarito comentado detalhado
- Filtros avançados (disciplina, tópico, dificuldade, ano)
- Marcação de questões favoritas
- Histórico de tentativas

### 2. **Sistema de Simulados Online**
- Simulados por disciplina
- Simulados por tópico
- Provas mistas (simula prova real)
- Simulados focados em pontos fracos
- Cronômetro com tempo limite
- Correção automática
- Gabarito comentado

### 3. **Painel de Desempenho**
- Percentual de acertos geral e por disciplina
- Gráficos de evolução temporal
- Tempo médio por questão
- Heatmap de desempenho por tópico
- Identificação de pontos fortes e fracos
- Projeção de nota final

### 4. **Plano de Estudos Adaptativo**
- Recomendações baseadas em desempenho
- Priorização por ROI (Retorno sobre Investimento)
- Ajuste automático conforme evolução
- Ordem de estudo sugerida
- Horas estimadas por tópico

### 5. **Ranking de Probabilidade FCC**
- Análise histórica de provas FCC (2018-2025)
- Frequência de cobrança por tópico
- Percentual estimado de cobrança
- Visualização com código de cores

### 6. **Curadoria de Vídeos YouTube**
- Vídeos organizados por disciplina/tópico
- Filtros por duração e nível
- Marcação de vídeos assistidos
- Anotações pessoais

## 🛠️ Stack Tecnológico

### Frontend
- **React 18** com Hooks
- **React Router** para navegação
- **TailwindCSS** para estilização
- **Recharts** para gráficos e visualizações
- **Axios** para requisições HTTP

### Backend
- **Supabase** (PostgreSQL + Auth + Storage)
- **Row Level Security (RLS)** configurado
- **Edge Functions** para lógica de negócio

### Banco de Dados
- **PostgreSQL** (via Supabase)
- 13 tabelas principais
- Triggers e funções automáticas
- Índices otimizados

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js 18+ instalado
- Conta no Supabase
- Git configurado

### Passo 1: Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/sefaz-mt-platform.git
cd sefaz-mt-platform
```

### Passo 2: Instalar Dependências
```bash
npm install
# ou
pnpm install
```

### Passo 3: Configurar Supabase

#### 3.1. Criar Projeto no Supabase
1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Anote a **URL do projeto** e a **chave anon (public)**

#### 3.2. Executar Migrations
1. No painel do Supabase, vá em **SQL Editor**
2. Execute o arquivo `database/schema.sql`
3. Execute o arquivo `database/seed_data.sql`

#### 3.3. Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

### Passo 4: Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## 📊 Estrutura do Banco de Dados

### Tabelas Principais

#### `user_profiles`
Perfis estendidos dos usuários com dados adicionais

#### `disciplines`
Disciplinas do concurso SEFAZ-MT 2025

#### `topics`
Tópicos específicos dentro de cada disciplina

#### `questions`
Banco de questões no estilo FCC

#### `simulations`
Simulados realizados pelos usuários

#### `simulation_answers`
Respostas dos usuários nos simulados

#### `user_performance`
Desempenho agregado dos usuários por disciplina/tópico

#### `study_plan`
Plano de estudos personalizado e adaptativo

#### `video_resources`
Recursos de vídeo do YouTube por disciplina/tópico

#### `fcc_statistics`
Estatísticas históricas de provas da FCC

## 🔒 Segurança

- **Row Level Security (RLS)** habilitado em todas as tabelas sensíveis
- **Autenticação** via Supabase Auth
- **JWT** para autorização
- **Políticas RLS** garantem que usuários só acessem seus próprios dados

## 📈 Algoritmo de Priorização

O sistema calcula a prioridade de cada tópico usando a fórmula:

```
Priority Score = (Peso da Disciplina × Frequência FCC × (1 - Desempenho Atual)) / Horas de Estudo Estimadas
```

**Fatores considerados:**
- Peso da disciplina no concurso (1 ou 2)
- Número de questões da disciplina
- Frequência histórica de cobrança pela FCC
- Desempenho atual do usuário no tópico
- Tempo estimado para dominar o tópico
- Dificuldade do tópico

## 🎨 Personalização

### Cores do Tema
Edite `tailwind.config.js` para personalizar as cores:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores personalizadas
      }
    }
  }
}
```

## 📱 Responsividade

A plataforma é totalmente responsiva e funciona em:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🧪 Testes

```bash
# Executar testes unitários
npm run test

# Executar testes de integração
npm run test:integration

# Cobertura de testes
npm run test:coverage
```

## 📦 Build e Deploy

### Build para Produção
```bash
npm run build
```

### Deploy no Vercel
```bash
vercel --prod
```

### Deploy no Netlify
```bash
netlify deploy --prod
```

## 🔧 Configuração Avançada

### Adicionar Questões em Massa
Use o script `scripts/import-questions.js`:

```bash
node scripts/import-questions.js caminho/para/questoes.json
```

### Atualizar Estatísticas FCC
```bash
node scripts/update-fcc-stats.js
```

### Recalcular Planos de Estudo
```bash
node scripts/recalculate-study-plans.js
```

## 📚 Documentação Adicional

- [Guia de Contribuição](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Licença](LICENSE)

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, leia o [Guia de Contribuição](CONTRIBUTING.md) antes de enviar um Pull Request.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🎯 Roadmap

### Fase 1 - MVP ✅
- [x] Cadastro e autenticação
- [x] Banco de questões básico
- [x] Simulados simples
- [x] Painel de desempenho básico

### Fase 2 - Core Features 🚧
- [ ] Plano de estudos adaptativo
- [ ] Ranking de probabilidade
- [ ] Integração com YouTube
- [ ] Estatísticas avançadas

### Fase 3 - Otimização 📋
- [ ] Gamificação
- [ ] Comunidade/Fórum
- [ ] App mobile (PWA)
- [ ] Notificações e lembretes

### Fase 4 - Expansão 🔮
- [ ] Suporte a outros concursos
- [ ] Marketplace de questões
- [ ] Mentoria integrada
- [ ] Análise com IA/ML

## 💡 Dicas de Uso

### Para Maximizar seu Desempenho:

1. **Faça simulados regularmente** - Pelo menos 2x por semana
2. **Foque em TI** - É a disciplina mais importante (37,5% da nota final)
3. **Revise seus erros** - Use o gabarito comentado
4. **Siga o plano de estudos** - O algoritmo prioriza o que dá mais retorno
5. **Assista aos vídeos recomendados** - Conteúdo curado e focado na FCC

## 📞 Suporte

- **Email:** suporte@sefazmt2025.com.br
- **Discord:** [Comunidade SEFAZ-MT 2025](https://discord.gg/sefazmt)
- **Issues:** [GitHub Issues](https://github.com/seu-usuario/sefaz-mt-platform/issues)

## 🏆 Créditos

Desenvolvido com ❤️ para candidatos do concurso SEFAZ-MT 2025

**Baseado em:**
- Edital oficial SEFAZ-MT 2025
- Análise histórica de provas FCC (2018-2025)
- Feedback de candidatos aprovados

---

**Boa sorte nos estudos! 🚀📚**
