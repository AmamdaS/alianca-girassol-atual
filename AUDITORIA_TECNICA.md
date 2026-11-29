# Auditoria técnica inicial — Aliança Girassol

Esta auditoria descreve evidências observadas na inspeção do workspace. A presença de código ou de políticas não comprova uma jornada de produção completa. O site publicado pode diferir desta versão local.

## Escopo e preservação

O projeto efetivo está em `alianca-girassol/`; a aplicação antiga na raiz não é o alvo do contrato de publicação. Foi criado um arquivo de recuperação dos arquivos locais fora do repositório, excluindo dependências instaladas. **Não foi comprovado backup restaurável do banco**. Não foram realizadas migrações ou alterações no banco nesta auditoria.

## Stack e arquitetura

React 19, TypeScript, Vite 7, Tailwind CSS, Wouter, Recharts e Supabase (Auth e PostgreSQL). `client/src/` contém páginas, componentes, contextos e bibliotecas; `client/public/` contém ativos; `supabase/pilot.sql` contém o esquema de referência; `server/index.ts` serve arquivos estáticos por Express. `.verdentc.json` publica `alianca-girassol/dist/public` como site estático: o Express não é uma API de negócios nesse contrato. O navegador acessa serviços Supabase; a chave publicável não é uma credencial administrativa.

## Inventário

- Rotas registradas em `alianca-girassol/client/src/App.tsx`: `/`, `/nossa-historia`, `/projeto`, `/como-funciona`, `/empresas`, logins e cadastros de mãe e empresa, dois dashboards, `/vagas` e `/vagas/:id`, `/meus-dados`, `/privacidade`, `/conduta`, `/capacitacao`, `/rede-elos`, `/assistente-ia`, `/comece-gratis` e fallback 404.
- Componentes de domínio: `AccountEntry`, `AppShell`, `Header`, `PilotForms`, `ErrorBoundary`; componentes reutilizáveis em `components/ui/`. Contextos incluem autenticação e piloto. A avaliação de uso e duplicação de todos os componentes ainda não foi concluída.
- Integrações: Supabase Auth/PostgREST, links de fontes externas e vídeo YouTube. Não foi identificada integração operacional de pagamentos no fluxo inspecionado. O servidor Express possui resposta estática e fallback SPA, não endpoints de domínio próprios.
- Modelo de referência: `ag_profiles` (perfil por usuário, dados JSON), `ag_jobs` (vaga e proprietário), `ag_applications` (candidatura e datas de etapa), `ag_consent_events` e `ag_requests`. Há chaves, algumas restrições e índices. RLS foi observado habilitado nas cinco tabelas existentes; a verificação de isolamento com contas reais distintas ainda não foi concluída.
- Funcionamento implementado no código: autenticação e persistência via Supabase, vagas e candidaturas, avanço de etapas, solicitações de privacidade e relatório empresarial agregado. A execução com contas reais e confirmação de e-mail não foi comprovada ponta a ponta nesta rodada.
- Demonstração: perfis e vagas fictícios em `client/src/lib/pilot.ts` e estado de sessão isolado em `client/src/contexts/PilotContext.tsx`. A demonstração não comprova persistência de produção.

## Achados e prioridades

| Prioridade | Local e evidência | Impacto | Ação proposta |
|---|---|---|---|
| P0 | Banco; `supabase/pilot.sql` e políticas observadas: modelo empresarial por proprietário de vaga, sem entidade de organização e membros. | Não há suporte comprovado a multiusuário, papéis e isolamento por organização. | Projetar e testar migração aditiva e RLS com duas organizações antes de uso real; preservar acesso atual. |
| P0 | Banco e ambiente: backup local somente de arquivos; não há evidência de restauração do banco. | Alteração de esquema ou permissões poderia afetar aplicação publicada sem recuperação verificada. | Confirmar backup e restauração em ambiente isolado antes de migrações sensíveis. |
| P0 | `client/src/contexts/AuthContext.tsx`, `PilotContext.tsx` e `supabase/pilot.sql`: testes reais de cadastro e isolamento dependem de confirmação de e-mail e não foram concluídos. | Não se pode afirmar segurança ou funcionamento integral dos fluxos reais. | Testar com contas controladas de dois perfis e duas empresas, verificando operações permitidas e negadas. |
| P1 | `client/src/lib/pilot.ts`, `girassolIndex`: pesos são 30/15/15/15/10/10/5, diferentes da nova especificação; experiência não tem requisito estruturado na vaga. | Score não atende à fórmula solicitada; dados ausentes podem parecer incompatibilidade. | Separar critérios disponíveis e ausentes; modelar experiência antes de pontuar, validar com usuárias e evitar decisões automáticas. |
| P1 | `package.json` e lockfile; auditoria pnpm retornou 46 avisos altos, 75 moderados e 14 baixos, sem críticos. Exemplos: pnpm, Vite, Rollup e axios. | Exposição depende da versão resolvida, ambiente e caminho de uso; a contagem não prova exploração da aplicação. | Atualizar e testar dependências e gerenciador por etapas, sem presumir que uma atualização resolve todos os caminhos. |
| P1 | `client/src/pages/Capacitacao.tsx`, `RedeElos.tsx` e `Projeto.tsx`: há conteúdo proposto ou ilustrativo. | Capacitação, rede e material institucional não equivalem a serviço, certificação ou resultados comprovados. | Preservar rótulos e conteúdos; implementar persistência e gestão apenas com requisitos e autorizações reais. |
| P1 | `client/src/pages/Privacidade.tsx` e `MeusDados.tsx`: direitos e solicitações existem na interface, mas dependem de procedimentos operacionais. | Não comprova cumprimento integral da LGPD ou atendimento de solicitações. | Definir controlador, canal, retenção, resposta e revisão jurídica antes de coleta real. |
| P1 | `client/src/App.tsx` importa páginas estaticamente; build anterior sinalizou bundle superior a 500 kB. | Pode prejudicar carregamento inicial; sem medição de experiência em rede real. | Avaliar divisão por rotas, medir bundles e evitar regressões. |
| P2 | `package.json`: não há script de lint ou de testes; o pacote inclui Vitest, mas não foi identificada suíte operacional nesta inspeção. | Falta cobertura repetível de regressões, acessibilidade e isolamento. | Criar testes direcionados na infraestrutura existente; executar ferramentas disponíveis e registrar ausências. |
| P2 | Links e imagens: verificação integral ainda não executada; nenhum total de links quebrados foi medido. | Risco de referências indisponíveis ou ativos ausentes. | Validar os ativos locais e links externos relevantes, registrando falhas reproduzidas. |

## Avaliação de recursos solicitados

Não foram comprovados: superadmin, gestão de membros de organização, faturamento, assinaturas reais, processamento de pagamentos, gestão de cartas e uploads protegidos, gestão de pesquisas, certificados emitidos, configurações de planos e um ambiente demo restaurável no servidor. A existência de textos, calculadoras ou dados de sessão não equivale a essas funções. A Central do Projeto e o Canvas existem; uma matriz do edital exige confrontar o documento oficial, cuja disponibilidade não foi comprovada no repositório.

## Validação inicial e limites

Antes desta rodada houve checagem TypeScript e build bem-sucedidos e teste da demonstração no navegador headless; isso não comprova o estado atual nem segurança de produção. Nenhum resultado Lighthouse, teste automatizado de isolamento, recuperação de senha real, upload, teste multiempresa ou auditoria jurídica é alegado como aprovado. A análise dos componentes, acessibilidade, links, dependências e dados segue parcial; os resultados finais devem ser registrados separadamente.

## Atualizações locais após a auditoria inicial

A edição de vagas próprias foi adicionada sem migração e exercitada apenas com dados fictícios de sessão. Páginas passaram a carregar por rota; o build ainda indica um chunk principal de aproximadamente 614 kB. A versão inicial do índice citada nos achados foi substituída por pesos hipotéticos 35/30/20/10/5, com cobertura e exclusão de critérios ausentes ou não aplicáveis; experiência permanece indisponível por falta de requisito estruturado. A edição de perfil fictício e a candidatura foram exercitadas em sessão e sete testes unitários passaram. Uma tentativa de atualização de dependências foi bloqueada pelo ambiente, sem correção comprovada dos alertas. Os demais achados continuam abertos; detalhes em `RELATORIO_DE_TESTES.md`.

## Ordem de correção

1. Proteger e validar dados e permissões, sem modificar banco compartilhado sem recuperação e avaliação de risco.
2. Corrigir falhas verificadas e estabilizar fluxo de vagas, candidaturas e relatório; testar estados de erro e permissões.
3. Atualizar dependências e medir impacto, verificando contrato de publicação.
4. Completar evolução funcional por domínio e somente então testar acessibilidade, responsividade e experiência de banca.
