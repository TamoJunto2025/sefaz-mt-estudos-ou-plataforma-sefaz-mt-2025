-- Dados iniciais para a Plataforma SEFAZ-MT 2025
-- Baseado no edital oficial e análise histórica da FCC

-- ============================================
-- INSERIR DISCIPLINAS
-- ============================================

INSERT INTO public.disciplines (name, prova_number, total_questions, weight, category) VALUES
-- Prova 1 - Conhecimentos Gerais
('Língua Portuguesa', 1, 10, 1, 'Conhecimentos Gerais'),
('Raciocínio Lógico', 1, 10, 1, 'Conhecimentos Gerais'),
('Geografia e História de MT', 1, 10, 1, 'Conhecimentos Gerais'),

-- Prova 1 - Conhecimentos Básicos
('Direito Tributário', 1, 15, 1, 'Conhecimentos Básicos'),
('Economia e Finanças Públicas', 1, 5, 1, 'Conhecimentos Básicos'),
('Auditoria', 1, 10, 1, 'Conhecimentos Básicos'),
('Estatística', 1, 7, 1, 'Conhecimentos Básicos'),
('Noções de Direito', 1, 8, 1, 'Conhecimentos Básicos'),
('Inglês', 1, 3, 1, 'Conhecimentos Básicos'),
('Princípios da Ética e Filosofia', 1, 2, 1, 'Conhecimentos Básicos'),

-- Prova 2 - Conhecimentos Específicos
('Tecnologia da Informação', 2, 45, 2, 'Conhecimentos Específicos'),
('Legislação Tributária Estadual', 2, 15, 2, 'Conhecimentos Específicos'),
('Contabilidade Geral e de Custos', 2, 10, 2, 'Conhecimentos Específicos'),
('Matemática Financeira', 2, 10, 2, 'Conhecimentos Específicos')
ON CONFLICT DO NOTHING;

-- ============================================
-- INSERIR TÓPICOS - TECNOLOGIA DA INFORMAÇÃO
-- ============================================

INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
-- TI - Alta Prioridade
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Banco de Dados - SQL', 85.0, 3, 20, 95.0, 'SQL avançado, DML, DDL, DCL, subconsultas, joins'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Banco de Dados - Modelagem', 75.0, 3, 15, 88.0, 'Modelagem relacional, normalização, DER'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Segurança da Informação - ISO 27001/27002', 80.0, 3, 18, 92.0, 'Normas ISO 27001 e 27002, controles de segurança'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Segurança da Informação - LGPD', 70.0, 2, 12, 85.0, 'Lei Geral de Proteção de Dados'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Segurança da Informação - Criptografia', 65.0, 4, 10, 78.0, 'Criptografia simétrica, assimétrica, certificação digital'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Governança de TI - COBIT', 75.0, 3, 16, 88.0, 'Framework COBIT 5 e 2019'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Governança de TI - ITIL', 70.0, 3, 14, 82.0, 'ITIL v3 e v4, gerenciamento de serviços'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Engenharia de Software - UML', 68.0, 3, 12, 80.0, 'Diagramas UML, casos de uso, classes'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Engenharia de Software - Metodologias Ágeis', 72.0, 2, 10, 84.0, 'Scrum, XP, Kanban'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Gerência de Projetos - PMBOK', 60.0, 3, 14, 72.0, 'Processos e áreas de conhecimento do PMBOK'),

-- TI - Média Prioridade
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Redes de Computadores - TCP/IP', 55.0, 3, 12, 68.0, 'Modelo OSI, TCP/IP, protocolos'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Redes de Computadores - Segurança', 58.0, 3, 10, 70.0, 'Firewall, VPN, IDS/IPS'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Arquitetura de Software - SOA', 50.0, 4, 10, 62.0, 'Service-Oriented Architecture'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Arquitetura de Software - Web Services', 52.0, 3, 8, 64.0, 'REST, SOAP, APIs'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Desenvolvimento - POO', 48.0, 3, 12, 60.0, 'Programação Orientada a Objetos'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Desenvolvimento - Padrões de Projeto', 45.0, 4, 10, 58.0, 'Design Patterns (GoF)'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Business Intelligence', 42.0, 3, 10, 55.0, 'Data Warehouse, OLAP, ETL'),
((SELECT id FROM public.disciplines WHERE name = 'Tecnologia da Informação'), 'Estruturas de Dados e Algoritmos', 40.0, 4, 14, 52.0, 'Listas, árvores, grafos, complexidade')
ON CONFLICT DO NOTHING;

-- ============================================
-- INSERIR TÓPICOS - DIREITO TRIBUTÁRIO
-- ============================================

INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
((SELECT id FROM public.disciplines WHERE name = 'Direito Tributário'), 'Sistema Tributário Nacional - CF', 90.0, 3, 15, 95.0, 'Princípios, limitações ao poder de tributar'),
((SELECT id FROM public.disciplines WHERE name = 'Direito Tributário'), 'Código Tributário Nacional', 88.0, 3, 18, 93.0, 'CTN completo, obrigação tributária, crédito tributário'),
((SELECT id FROM public.disciplines WHERE name = 'Direito Tributário'), 'ICMS - Lei Kandir', 85.0, 4, 20, 92.0, 'LC 87/1996, operações com ICMS'),
((SELECT id FROM public.disciplines WHERE name = 'Direito Tributário'), 'Reforma Tributária - EC 132/2023', 75.0, 4, 12, 85.0, 'IBS, CBS, nova estrutura tributária'),
((SELECT id FROM public.disciplines WHERE name = 'Direito Tributário'), 'Simples Nacional', 70.0, 3, 10, 80.0, 'LC 123/2006, regime simplificado')
ON CONFLICT DO NOTHING;

-- ============================================
-- INSERIR TÓPICOS - OUTRAS DISCIPLINAS
-- ============================================

-- Português
INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
((SELECT id FROM public.disciplines WHERE name = 'Língua Portuguesa'), 'Interpretação de Textos', 95.0, 2, 10, 98.0, 'Compreensão e interpretação de textos diversos'),
((SELECT id FROM public.disciplines WHERE name = 'Língua Portuguesa'), 'Sintaxe', 80.0, 3, 12, 88.0, 'Concordância, regência, crase'),
((SELECT id FROM public.disciplines WHERE name = 'Língua Portuguesa'), 'Semântica', 65.0, 2, 8, 75.0, 'Conotação, denotação, figuras de linguagem')
ON CONFLICT DO NOTHING;

-- Raciocínio Lógico
INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
((SELECT id FROM public.disciplines WHERE name = 'Raciocínio Lógico'), 'Lógica Proposicional', 85.0, 3, 12, 90.0, 'Proposições, conectivos, tabelas-verdade'),
((SELECT id FROM public.disciplines WHERE name = 'Raciocínio Lógico'), 'Raciocínio Sequencial', 75.0, 2, 8, 82.0, 'Sequências numéricas e lógicas'),
((SELECT id FROM public.disciplines WHERE name = 'Raciocínio Lógico'), 'Raciocínio Matemático', 70.0, 3, 10, 78.0, 'Problemas matemáticos e lógicos')
ON CONFLICT DO NOTHING;

-- Auditoria
INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
((SELECT id FROM public.disciplines WHERE name = 'Auditoria'), 'Auditoria Fiscal', 88.0, 4, 18, 92.0, 'Identificação de fraudes, testes de auditoria'),
((SELECT id FROM public.disciplines WHERE name = 'Auditoria'), 'NBC TA e NBC PA', 75.0, 3, 12, 82.0, 'Normas brasileiras de auditoria'),
((SELECT id FROM public.disciplines WHERE name = 'Auditoria'), 'EFD e NF-e', 82.0, 4, 15, 88.0, 'Escrituração Fiscal Digital, Nota Fiscal Eletrônica')
ON CONFLICT DO NOTHING;

-- Contabilidade
INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
((SELECT id FROM public.disciplines WHERE name = 'Contabilidade Geral e de Custos'), 'Demonstrações Financeiras', 85.0, 3, 14, 90.0, 'Balanço Patrimonial, DRE, DFC'),
((SELECT id FROM public.disciplines WHERE name = 'Contabilidade Geral e de Custos'), 'Análise de Balanços', 75.0, 3, 12, 82.0, 'Índices financeiros, análise vertical/horizontal'),
((SELECT id FROM public.disciplines WHERE name = 'Contabilidade Geral e de Custos'), 'Contabilidade de Custos', 70.0, 3, 10, 78.0, 'Sistemas de custeio, análise de custos')
ON CONFLICT DO NOTHING;

-- Matemática Financeira
INSERT INTO public.topics (discipline_id, name, fcc_frequency, difficulty_level, estimated_study_hours, priority_score, description) VALUES
((SELECT id FROM public.disciplines WHERE name = 'Matemática Financeira'), 'Juros Compostos', 88.0, 3, 10, 92.0, 'Capitalização composta, taxas equivalentes'),
((SELECT id FROM public.disciplines WHERE name = 'Matemática Financeira'), 'Sistemas de Amortização', 78.0, 3, 8, 84.0, 'SAC, PRICE, SAM'),
((SELECT id FROM public.disciplines WHERE name = 'Matemática Financeira'), 'Análise de Investimentos', 72.0, 4, 10, 80.0, 'VPL, TIR, payback')
ON CONFLICT DO NOTHING;

-- ============================================
-- INSERIR ESTATÍSTICAS HISTÓRICAS FCC
-- ============================================

-- Estatísticas de provas anteriores da FCC
INSERT INTO public.fcc_statistics (topic_id, year, exam_name, questions_count, frequency_percentage) VALUES
-- SEFAZ-PE 2022
((SELECT id FROM public.topics WHERE name = 'Banco de Dados - SQL'), 2022, 'SEFAZ-PE', 2, 18.0),
((SELECT id FROM public.topics WHERE name = 'Segurança da Informação - ISO 27001/27002'), 2022, 'SEFAZ-PE', 1, 9.0),
((SELECT id FROM public.topics WHERE name = 'Governança de TI - COBIT'), 2022, 'SEFAZ-PE', 1, 9.0),

-- ICMS-SC 2018
((SELECT id FROM public.topics WHERE name = 'Banco de Dados - SQL'), 2018, 'ICMS-SC', 4, 20.0),
((SELECT id FROM public.topics WHERE name = 'Banco de Dados - Modelagem'), 2018, 'ICMS-SC', 3, 15.0),
((SELECT id FROM public.topics WHERE name = 'Segurança da Informação - ISO 27001/27002'), 2018, 'ICMS-SC', 3, 15.0),
((SELECT id FROM public.topics WHERE name = 'Governança de TI - ITIL'), 2018, 'ICMS-SC', 2, 10.0),

-- ICMS-GO 2018
((SELECT id FROM public.topics WHERE name = 'Banco de Dados - SQL'), 2018, 'ICMS-GO', 2, 20.0),
((SELECT id FROM public.topics WHERE name = 'Engenharia de Software - UML'), 2018, 'ICMS-GO', 2, 20.0),
((SELECT id FROM public.topics WHERE name = 'Redes de Computadores - TCP/IP'), 2018, 'ICMS-GO', 1, 10.0)
ON CONFLICT DO NOTHING;

-- ============================================
-- COMENTÁRIOS
-- ============================================
-- Este script popula as tabelas com dados iniciais baseados em:
-- 1. Edital oficial do concurso SEFAZ-MT 2025
-- 2. Análise histórica de provas da FCC (2018-2022)
-- 3. Frequência de cobrança de tópicos
-- 4. Priorização baseada em peso e ROI
