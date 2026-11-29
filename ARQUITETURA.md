# Arquitetura atual

O aplicativo publicável está em `alianca-girassol/`: interface React/TypeScript, rotas Wouter, Vite, Tailwind e componentes compartilhados. `.verdentc.json` usa build estático e entrega `dist/public`; `server/index.ts` é um servidor estático alternativo, não uma API de negócio no deploy configurado.

`AuthContext` consulta a sessão do Supabase e o perfil; `PilotContext` gerencia vagas, candidaturas e demonstração. Para contas reais, PostgREST e RPC acessam o banco com autenticação do usuário e políticas RLS. No cliente, registros carregados só são exibidos à conta correspondente e são limpos em caso de falha; essa proteção de interface não substitui RLS nem validação entre contas. Para demonstração, os registros são fictícios e ficam na sessão do navegador. Trocar de perfil demonstrativo não equivale a trocar de organização real.

As páginas são carregadas sob demanda por rota. Gráficos empresariais usam Recharts. `client/src/lib/pilot.ts` contém modelos, pontuação e cálculos de indicadores. Não foram identificados serviços de pagamento, administração de assinaturas, armazenamento de documentos ou uma API própria de administração de organizações.

## Compatibilidade e demonstração

O Índice Girassol usa pesos iniciais configuráveis no código: competências 35%, disponibilidade 30%, modalidade 20%, experiência 10% e localização 5%. Critérios ausentes ou não aplicáveis não pontuam; a nota é normalizada pelos pesos efetivamente informados e acompanhada da cobertura. Experiência ainda não é calculada porque a vaga não tem requisito estruturado; localização não se aplica a vagas remotas. O resultado é uma comparação determinística, não probabilidade de contratação, e não rejeita candidaturas automaticamente.

Na demonstração, o perfil profissional fictício pode ser editado e compartilhado entre os papéis simulados durante a sessão. O reinício apaga os dados demonstrativos da aba. Não se registram consentimentos reais nem se grava a simulação no banco.

O recrutamento demonstrativo também armazena rascunhos e eventos distintos de etapa interna, devolutiva e ajuste de jornada em `sessionStorage`, sem envio de mensagens reais. O relatório seleciona candidaturas pela data de recebimento e contabiliza eventos posteriores até a emissão; o primeiro retorno é a primeira devolutiva, não a mudança de etapa. Seu CSV contém somente agregados e neutraliza fórmulas de planilhas. No piloto, devolutivas, rascunhos, presença exigida, faixa salarial, ajustes de jornada e confirmação de entrevista realizada dependem de alterações de esquema e permissões não implementadas; os indicadores indisponíveis aparecem como “Sem dados”.

## Limites e evolução

O modelo atual é por proprietário, não multi-tenant com organização e membros. Antes de adicionar domínios e papéis: obter backup restaurável, estabelecer ambiente isolado, projetar migração aditiva e validar RLS com contas de duas organizações. Não tratar navegação protegida por componentes como autorização suficiente.
