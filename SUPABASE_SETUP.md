# 🚀 Guia de Configuração do Supabase

Este guia detalha como configurar o Supabase para a Plataforma SEFAZ-MT 2025.

## 📋 Pré-requisitos

- Conta no Supabase (gratuita): https://supabase.com
- Projeto já inicializado localmente

## 🔧 Passo 1: Criar Projeto no Supabase

1. Acesse https://supabase.com e faça login
2. Clique em "New Project"
3. Preencha:
   - **Name:** sefaz-mt-2025 (ou nome de sua preferência)
   - **Database Password:** Crie uma senha forte (anote!)
   - **Region:** South America (São Paulo) - para menor latência
   - **Pricing Plan:** Free (suficiente para começar)
4. Clique em "Create new project"
5. Aguarde 2-3 minutos enquanto o projeto é provisionado

## 🗄️ Passo 2: Executar Migrations (Criar Tabelas)

### Opção A: Via Interface Web (Recomendado)

1. No painel do Supabase, vá em **SQL Editor** (menu lateral)
2. Clique em "+ New query"
3. Copie TODO o conteúdo do arquivo `database/schema.sql`
4. Cole no editor SQL
5. Clique em "Run" (ou pressione Ctrl+Enter)
6. Aguarde a execução (pode levar 30-60 segundos)
7. Você deve ver a mensagem "Success. No rows returned"

### Opção B: Via CLI do Supabase

```bash
# Instalar CLI do Supabase
npm install -g supabase

# Login
supabase login

# Link com o projeto
supabase link --project-ref SEU_PROJECT_REF

# Executar migration
supabase db push
```

## 📊 Passo 3: Popular Dados Iniciais

1. No **SQL Editor**, crie uma nova query
2. Copie TODO o conteúdo do arquivo `database/seed_data.sql`
3. Cole no editor SQL
4. Clique em "Run"
5. Verifique se os dados foram inseridos:
   ```sql
   SELECT * FROM public.disciplines;
   SELECT * FROM public.topics;
   ```

## 🔑 Passo 4: Obter Credenciais

1. No painel do Supabase, vá em **Settings** > **API**
2. Anote as seguintes informações:

### Project URL
```
https://xxxxxxxxxxxxx.supabase.co
```

### API Keys
- **anon (public):** Esta é sua chave pública, pode ser exposta no frontend
- **service_role:** Esta é sua chave privada, NUNCA exponha no frontend

## 🔐 Passo 5: Configurar Variáveis de Ambiente

1. Na raiz do projeto, crie o arquivo `.env`:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anon_publica_aqui
```

2. **IMPORTANTE:** Substitua os valores pelos obtidos no Passo 4

3. O arquivo `.env` já está no `.gitignore`, então não será enviado ao GitHub

## 👤 Passo 6: Configurar Autenticação

### Habilitar Email/Password Auth

1. No painel do Supabase, vá em **Authentication** > **Providers**
2. Certifique-se de que **Email** está habilitado
3. Configure as opções:
   - ✅ Enable Email provider
   - ✅ Confirm email (recomendado para produção)
   - ✅ Secure email change

### Configurar Email Templates (Opcional)

1. Vá em **Authentication** > **Email Templates**
2. Personalize os templates de:
   - Confirmação de email
   - Recuperação de senha
   - Convite de usuário

## 🔒 Passo 7: Verificar Row Level Security (RLS)

O RLS já está configurado no `schema.sql`, mas vamos verificar:

1. Vá em **Authentication** > **Policies**
2. Verifique se as políticas foram criadas para cada tabela:
   - `user_profiles`
   - `simulations`
   - `simulation_answers`
   - `user_performance`
   - `study_plan`
   - etc.

3. As tabelas públicas (disciplines, topics, questions, etc.) devem permitir leitura para usuários autenticados

## 🧪 Passo 8: Testar a Conexão

### Teste 1: Verificar Tabelas

No SQL Editor, execute:

```sql
-- Listar todas as tabelas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Deve retornar 13 tabelas
```

### Teste 2: Verificar Dados

```sql
-- Ver disciplinas
SELECT id, name, total_questions, weight FROM public.disciplines;

-- Ver tópicos
SELECT id, name, fcc_frequency, discipline_id FROM public.topics LIMIT 10;

-- Ver estatísticas FCC
SELECT * FROM public.fcc_statistics LIMIT 10;
```

### Teste 3: Testar no Frontend

1. Instale as dependências:
```bash
npm install @supabase/supabase-js
```

2. Crie o arquivo `src/services/supabase.js`:

```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

3. Teste a conexão no console do navegador:

```javascript
import { supabase } from './services/supabase'

// Testar busca de disciplinas
const { data, error } = await supabase
  .from('disciplines')
  .select('*')

console.log('Disciplinas:', data)
```

## 📱 Passo 9: Implementar Autenticação no Frontend

### Atualizar o componente Login.jsx

```javascript
import { supabase } from '../services/supabase'

// Cadastro
const { data, error } = await supabase.auth.signUp({
  email: formData.email,
  password: formData.password,
  options: {
    data: {
      full_name: formData.name
    }
  }
})

// Login
const { data, error } = await supabase.auth.signInWithPassword({
  email: formData.email,
  password: formData.password
})

// Logout
await supabase.auth.signOut()

// Verificar sessão
const { data: { session } } = await supabase.auth.getSession()
```

## 🔄 Passo 10: Integrar com as Páginas

### Exemplo: Buscar Questões

```javascript
// Em BancoQuestoes.jsx
import { supabase } from '../services/supabase'

const fetchQuestions = async () => {
  let query = supabase
    .from('questions')
    .select(`
      *,
      discipline:disciplines(name),
      topic:topics(name)
    `)
  
  if (filters.discipline) {
    query = query.eq('discipline_id', filters.discipline)
  }
  
  if (filters.difficulty) {
    query = query.eq('difficulty', filters.difficulty)
  }
  
  const { data, error } = await query
  
  if (error) {
    console.error('Erro ao buscar questões:', error)
    return
  }
  
  setQuestions(data)
}
```

### Exemplo: Salvar Resposta

```javascript
// Salvar resposta do usuário
const saveAnswer = async (questionId, userAnswer) => {
  const { data: { user } } = await supabase.auth.getUser()
  
  const { data, error } = await supabase
    .from('simulation_answers')
    .insert({
      simulation_id: currentSimulationId,
      question_id: questionId,
      user_answer: userAnswer,
      is_correct: userAnswer === correctAnswer,
      time_spent_seconds: timeSpent,
      answered_at: new Date().toISOString()
    })
  
  if (error) {
    console.error('Erro ao salvar resposta:', error)
  }
}
```

## 📊 Passo 11: Configurar Realtime (Opcional)

Para atualizações em tempo real:

```javascript
// Escutar mudanças em uma tabela
const subscription = supabase
  .channel('public:user_performance')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'user_performance' },
    (payload) => {
      console.log('Mudança detectada:', payload)
      // Atualizar estado do componente
    }
  )
  .subscribe()

// Limpar subscription quando componente desmontar
return () => {
  subscription.unsubscribe()
}
```

## 🚀 Passo 12: Deploy

### Opção A: Vercel (Recomendado)

1. Instale a CLI do Vercel:
```bash
npm install -g vercel
```

2. Faça o deploy:
```bash
vercel
```

3. Configure as variáveis de ambiente no painel do Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Opção B: Netlify

1. Instale a CLI do Netlify:
```bash
npm install -g netlify-cli
```

2. Faça o deploy:
```bash
netlify deploy --prod
```

3. Configure as variáveis de ambiente no painel do Netlify

## 🔍 Troubleshooting

### Erro: "relation does not exist"
- Verifique se executou o `schema.sql` corretamente
- Confirme que está usando o schema `public`

### Erro: "JWT expired"
- O token de autenticação expirou
- Implemente refresh automático:
```javascript
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'TOKEN_REFRESHED') {
    console.log('Token renovado')
  }
})
```

### Erro: "Row Level Security policy violation"
- Verifique se o usuário está autenticado
- Confirme que as políticas RLS foram criadas
- Teste as políticas no SQL Editor:
```sql
-- Testar como usuário autenticado
SET request.jwt.claim.sub = 'user-uuid-here';
SELECT * FROM user_profiles;
```

### Performance lenta
- Adicione índices nas colunas mais consultadas
- Use `select()` para buscar apenas colunas necessárias
- Implemente paginação para grandes resultados

## 📚 Recursos Adicionais

- [Documentação Oficial do Supabase](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Realtime Guide](https://supabase.com/docs/guides/realtime)

## 💡 Dicas de Produção

1. **Backup automático:** Supabase faz backup diário automaticamente
2. **Monitoramento:** Use o painel de Analytics do Supabase
3. **Limites do plano Free:**
   - 500 MB de armazenamento
   - 2 GB de transferência/mês
   - 50 MB de storage
   - Considere upgrade se necessário

4. **Segurança:**
   - NUNCA exponha a chave `service_role`
   - Use RLS em todas as tabelas sensíveis
   - Valide dados no frontend E backend
   - Implemente rate limiting

5. **Performance:**
   - Use índices em colunas frequentemente consultadas
   - Implemente cache no frontend
   - Use paginação para listas grandes
   - Otimize queries com `select()` específico

---

✅ **Configuração completa!** Sua plataforma agora está conectada ao Supabase e pronta para uso.
