# Modelo de dados existente

Referência versionada: `alianca-girassol/supabase/pilot.sql`. A inspeção da base de desenvolvimento mostrou RLS habilitado nas cinco tabelas abaixo. Isso não substitui testes de isolamento.

| Entidade | Finalidade e vínculos |
|---|---|
| `ag_profiles` | Um perfil por usuário autenticado; nome, tipo e dados JSON. |
| `ag_jobs` | Vaga associada ao perfil da empresa proprietária; modalidade, habilidades, horários e situação. |
| `ag_applications` | Candidatura associada à mãe e à vaga, única por par, com consentimento de contato e datas de etapas. |
| `ag_consent_events` | Histórico de consentimentos associado ao usuário. |
| `ag_requests` | Solicitações de acesso, correção, exclusão ou denúncia. |

As políticas e gatilhos restringem acesso, identidade e transições; `ag_candidate_cards()` expõe à proprietária da vaga um subconjunto do perfil conforme consentimento. Verificar os detalhes no esquema e no banco efetivo antes de alterações.

Não existem no esquema de referência entidades para membros de organizações, papéis, cursos concluídos, certificados, planos, assinaturas ou documentos protegidos. O histórico de etapas é armazenado por datas na candidatura, não como uma tabela completa de eventos. Evolução exige migrações aditivas versionadas, teste com dados fictícios, revisão das políticas e recuperação comprovada. Nenhuma migração foi aplicada nesta rodada.
