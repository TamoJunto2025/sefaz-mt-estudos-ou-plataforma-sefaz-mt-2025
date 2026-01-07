-- Schema completo para a Plataforma SEFAZ-MT 2025
-- Banco de Dados: PostgreSQL (Supabase)

-- ============================================
-- 1. TABELA DE USUÁRIOS (gerenciada pelo Supabase Auth)
-- ============================================
-- A tabela auth.users é gerenciada automaticamente pelo Supabase
-- Vamos criar uma tabela de perfis para dados adicionais

CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE,
  study_goal_hours_per_week INTEGER DEFAULT 20,
  target_exam_date DATE
);

-- ============================================
-- 2. DISCIPLINAS
-- ============================================
CREATE TABLE IF NOT EXISTS public.disciplines (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  prova_number INTEGER NOT NULL CHECK (prova_number IN (1, 2)),
  total_questions INTEGER NOT NULL,
  weight INTEGER NOT NULL CHECK (weight IN (1, 2)),
  category TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. TÓPICOS POR DISCIPLINA
-- ============================================
CREATE TABLE IF NOT EXISTS public.topics (
  id SERIAL PRIMARY KEY,
  discipline_id INTEGER REFERENCES public.disciplines(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  fcc_frequency DECIMAL(5,2) DEFAULT 0 CHECK (fcc_frequency >= 0 AND fcc_frequency <= 100),
  difficulty_level INTEGER CHECK (difficulty_level BETWEEN 1 AND 5),
  estimated_study_hours DECIMAL(5,2),
  priority_score DECIMAL(5,2),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 4. QUESTÕES
-- ============================================
CREATE TABLE IF NOT EXISTS public.questions (
  id SERIAL PRIMARY KEY,
  discipline_id INTEGER REFERENCES public.disciplines(id) ON DELETE CASCADE,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  option_e TEXT NOT NULL,
  correct_answer CHAR(1) NOT NULL CHECK (correct_answer IN ('a', 'b', 'c', 'd', 'e')),
  explanation TEXT,
  difficulty INTEGER CHECK (difficulty BETWEEN 1 AND 5),
  source TEXT,
  year INTEGER,
  edital_reference TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_questions_discipline ON public.questions(discipline_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic ON public.questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON public.questions(difficulty);

-- ============================================
-- 5. SIMULADOS
-- ============================================
CREATE TABLE IF NOT EXISTS public.simulations (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  simulation_type TEXT NOT NULL CHECK (simulation_type IN ('por_disciplina', 'por_topico', 'misto', 'pontos_fracos', 'prova_completa')),
  discipline_id INTEGER REFERENCES public.disciplines(id) ON DELETE SET NULL,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE SET NULL,
  total_questions INTEGER NOT NULL,
  time_limit_minutes INTEGER,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  finished_at TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'em_andamento' CHECK (status IN ('em_andamento', 'finalizado', 'abandonado')),
  score DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_simulations_user ON public.simulations(user_id);
CREATE INDEX IF NOT EXISTS idx_simulations_status ON public.simulations(status);

-- ============================================
-- 6. RESPOSTAS DOS SIMULADOS
-- ============================================
CREATE TABLE IF NOT EXISTS public.simulation_answers (
  id SERIAL PRIMARY KEY,
  simulation_id INTEGER REFERENCES public.simulations(id) ON DELETE CASCADE,
  question_id INTEGER REFERENCES public.questions(id) ON DELETE CASCADE,
  user_answer CHAR(1) CHECK (user_answer IN ('a', 'b', 'c', 'd', 'e') OR user_answer IS NULL),
  is_correct BOOLEAN,
  time_spent_seconds INTEGER,
  answered_at TIMESTAMP WITH TIME ZONE,
  marked_for_review BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_simulation_answers_simulation ON public.simulation_answers(simulation_id);
CREATE INDEX IF NOT EXISTS idx_simulation_answers_question ON public.simulation_answers(question_id);

-- ============================================
-- 7. DESEMPENHO AGREGADO DO USUÁRIO
-- ============================================
CREATE TABLE IF NOT EXISTS public.user_performance (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  discipline_id INTEGER REFERENCES public.disciplines(id) ON DELETE CASCADE,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE SET NULL,
  total_questions_answered INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  accuracy_percentage DECIMAL(5,2),
  average_time_seconds DECIMAL(8,2),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, discipline_id, topic_id)
);

CREATE INDEX IF NOT EXISTS idx_user_performance_user ON public.user_performance(user_id);
CREATE INDEX IF NOT EXISTS idx_user_performance_discipline ON public.user_performance(discipline_id);

-- ============================================
-- 8. PLANO DE ESTUDOS
-- ============================================
CREATE TABLE IF NOT EXISTS public.study_plan (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE CASCADE,
  priority_level INTEGER CHECK (priority_level BETWEEN 1 AND 5),
  estimated_hours DECIMAL(5,2),
  status TEXT DEFAULT 'nao_iniciado' CHECK (status IN ('nao_iniciado', 'em_andamento', 'concluido')),
  recommended_order INTEGER,
  roi_score DECIMAL(8,2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(user_id, topic_id)
);

CREATE INDEX IF NOT EXISTS idx_study_plan_user ON public.study_plan(user_id);
CREATE INDEX IF NOT EXISTS idx_study_plan_status ON public.study_plan(status);

-- ============================================
-- 9. RECURSOS DE VÍDEO (YouTube)
-- ============================================
CREATE TABLE IF NOT EXISTS public.video_resources (
  id SERIAL PRIMARY KEY,
  discipline_id INTEGER REFERENCES public.disciplines(id) ON DELETE CASCADE,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE CASCADE,
  youtube_url TEXT NOT NULL,
  youtube_id TEXT NOT NULL,
  title TEXT NOT NULL,
  channel_name TEXT,
  duration_minutes INTEGER,
  quality_score DECIMAL(5,2),
  is_recommended BOOLEAN DEFAULT FALSE,
  description TEXT,
  thumbnail_url TEXT,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_video_resources_discipline ON public.video_resources(discipline_id);
CREATE INDEX IF NOT EXISTS idx_video_resources_topic ON public.video_resources(topic_id);

-- ============================================
-- 10. HISTÓRICO DE VÍDEOS ASSISTIDOS
-- ============================================
CREATE TABLE IF NOT EXISTS public.user_video_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  video_id INTEGER REFERENCES public.video_resources(id) ON DELETE CASCADE,
  watched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed BOOLEAN DEFAULT FALSE,
  notes TEXT,
  UNIQUE(user_id, video_id)
);

-- ============================================
-- 11. ESTATÍSTICAS HISTÓRICAS FCC
-- ============================================
CREATE TABLE IF NOT EXISTS public.fcc_statistics (
  id SERIAL PRIMARY KEY,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  exam_name TEXT NOT NULL,
  questions_count INTEGER NOT NULL,
  frequency_percentage DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 12. QUESTÕES FAVORITAS
-- ============================================
CREATE TABLE IF NOT EXISTS public.favorite_questions (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id INTEGER REFERENCES public.questions(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, question_id)
);

-- ============================================
-- 13. ANOTAÇÕES DO USUÁRIO
-- ============================================
CREATE TABLE IF NOT EXISTS public.user_notes (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id INTEGER REFERENCES public.topics(id) ON DELETE CASCADE,
  question_id INTEGER REFERENCES public.questions(id) ON DELETE CASCADE,
  note_text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- FUNÇÕES E TRIGGERS
-- ============================================

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON public.user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_questions_updated_at BEFORE UPDATE ON public.questions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_study_plan_updated_at BEFORE UPDATE ON public.study_plan
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_notes_updated_at BEFORE UPDATE ON public.user_notes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Função para calcular accuracy_percentage automaticamente
CREATE OR REPLACE FUNCTION calculate_accuracy()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.total_questions_answered > 0 THEN
        NEW.accuracy_percentage = (NEW.correct_answers::DECIMAL / NEW.total_questions_answered::DECIMAL) * 100;
    ELSE
        NEW.accuracy_percentage = 0;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_user_performance_accuracy BEFORE INSERT OR UPDATE ON public.user_performance
    FOR EACH ROW EXECUTE FUNCTION calculate_accuracy();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulation_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_performance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_plan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_video_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorite_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_notes ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para user_profiles
CREATE POLICY "Users can view own profile" ON public.user_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.user_profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.user_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Políticas RLS para simulations
CREATE POLICY "Users can view own simulations" ON public.simulations
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own simulations" ON public.simulations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own simulations" ON public.simulations
    FOR UPDATE USING (auth.uid() = user_id);

-- Políticas RLS para simulation_answers
CREATE POLICY "Users can view own simulation answers" ON public.simulation_answers
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.simulations 
            WHERE simulations.id = simulation_answers.simulation_id 
            AND simulations.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create own simulation answers" ON public.simulation_answers
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.simulations 
            WHERE simulations.id = simulation_answers.simulation_id 
            AND simulations.user_id = auth.uid()
        )
    );

-- Políticas RLS para user_performance
CREATE POLICY "Users can view own performance" ON public.user_performance
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own performance" ON public.user_performance
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own performance" ON public.user_performance
    FOR UPDATE USING (auth.uid() = user_id);

-- Políticas RLS para study_plan
CREATE POLICY "Users can view own study plan" ON public.study_plan
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own study plan" ON public.study_plan
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own study plan" ON public.study_plan
    FOR UPDATE USING (auth.uid() = user_id);

-- Políticas RLS para favorite_questions
CREATE POLICY "Users can view own favorites" ON public.favorite_questions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own favorites" ON public.favorite_questions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites" ON public.favorite_questions
    FOR DELETE USING (auth.uid() = user_id);

-- Políticas RLS para user_notes
CREATE POLICY "Users can view own notes" ON public.user_notes
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own notes" ON public.user_notes
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own notes" ON public.user_notes
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own notes" ON public.user_notes
    FOR DELETE USING (auth.uid() = user_id);

-- Tabelas públicas (leitura para todos os usuários autenticados)
CREATE POLICY "Authenticated users can view disciplines" ON public.disciplines
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view topics" ON public.topics
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view questions" ON public.questions
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view video resources" ON public.video_resources
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view fcc statistics" ON public.fcc_statistics
    FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================
-- COMENTÁRIOS NAS TABELAS
-- ============================================
COMMENT ON TABLE public.user_profiles IS 'Perfis estendidos dos usuários com dados adicionais';
COMMENT ON TABLE public.disciplines IS 'Disciplinas do concurso SEFAZ-MT 2025';
COMMENT ON TABLE public.topics IS 'Tópicos específicos dentro de cada disciplina';
COMMENT ON TABLE public.questions IS 'Banco de questões no estilo FCC';
COMMENT ON TABLE public.simulations IS 'Simulados realizados pelos usuários';
COMMENT ON TABLE public.simulation_answers IS 'Respostas dos usuários nos simulados';
COMMENT ON TABLE public.user_performance IS 'Desempenho agregado dos usuários por disciplina/tópico';
COMMENT ON TABLE public.study_plan IS 'Plano de estudos personalizado e adaptativo';
COMMENT ON TABLE public.video_resources IS 'Recursos de vídeo do YouTube por disciplina/tópico';
COMMENT ON TABLE public.fcc_statistics IS 'Estatísticas históricas de provas da FCC';
