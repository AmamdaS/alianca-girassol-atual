# Segurança e privacidade

A base usa autenticação Supabase, RLS nas cinco tabelas do piloto e verificações de proprietário e transições por gatilhos. O perfil de mãe oferece consentimentos separados e o contato é condicionado à autorização. O índice atual não usa diagnóstico nem intensidade de cuidado. O frontend não é uma fronteira de autorização.

## Pendências antes de dados reais

- Verificar isolamento com contas reais controladas de duas empresas e duas mães, inclusive acessos negados e RPCs. O modelo atual não oferece organizações com múltiplos membros.
- Comprovar backup restaurável e procedimento de recuperação antes de mudanças em banco compartilhado.
- A auditoria de dependências identificou alertas altos; a atualização automatizada foi bloqueada pelo ambiente e requer tratamento. Não presumir exploração ou ausência dela sem análise dos caminhos.
- Definir controlador, canal de atendimento, prazos, retenção, exclusão, revisão jurídica e processo para atender solicitações. As telas existentes não comprovam conformidade integral com a LGPD.
- Validar recuperação de senha, proteção de arquivos, limites de requisição e cabeçalhos na infraestrutura efetiva; uploads protegidos e serviço administrativo dedicado não foram comprovados.
- Nunca colocar segredos de servidor no frontend, no repositório ou em logs. URL e chave publicável Supabase são configuração pública, não chave administrativa. O componente `client/src/components/Map.tsx` referencia `VITE_FRONTEND_FORGE_API_KEY`; não foi encontrado import desse componente na inspeção. Qualquer chave configurada em uma variável `VITE_` pode ser exposta ao navegador; avaliar sua natureza e restrições antes de reutilizar esse código. Não foi comprovada exposição de segredo em uso.
- Configuração pública identificada: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_VERDENT_OAUTH_INITIATE_URL`; há valores alternativos no código. O legado também menciona `VITE_OAUTH_PORTAL_URL`, `VITE_APP_ID` e `VITE_FRONTEND_FORGE_API_URL`. Não registrar valores secretos.

O modo demonstração usa `sessionStorage` e exige dados fictícios; não é uma base persistente, nem prova de isolamento de ambientes de produção.
