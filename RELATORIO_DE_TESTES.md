# Relatório de testes e validação

## Executado nesta rodada

| Verificação | Resultado e alcance |
|---|---|
| `npm test` | 11 testes unitários aprovados: sete sobre compatibilidade e retenção e quatro sobre cálculo e filtros do relatório empresarial, dados indisponíveis e proteção do CSV contra fórmulas. Não comprovam segurança de produção. |
| `npm run check` | TypeScript passou. |
| `npm run build` | Build passou; saída em `dist/public`. O Vite informou um chunk principal de aproximadamente 617 kB, acima do limiar de aviso. |
| `git diff --check` | Sem erros de espaços no momento da execução. |
| Validador de projeto Verdent | Uma execução anterior retornou `VERDENT_PROJECT_VALID`; não foi repetida após as alterações empresariais e não comprova deploy nem segurança de produção. |
| Navegação local headless | Página inicial, `/projeto`, `/login/mae` e `/login/empresa` renderizaram conteúdo. Não é uma validação completa de acessibilidade ou de todas as rotas. |
| Edição de vaga demonstrativa | Navegador headless acessou demonstração empresarial, editou título e confirmou exibição após recarga na mesma sessão. Dados fictícios. Uma tentativa inicial de automação falhou na seleção do elemento; o teste corrigido passou. |
| Jornada demonstrativa de perfil | Navegador headless editou um perfil fictício, recarregou a sessão, realizou candidatura e confirmou a exibição dos dados profissionais na visão simulada da empresa. Não testa contas nem permissões reais. |
| Jornada empresarial atual | Chrome headless em 1440×900 e 390×844: abriu demonstração, filtrou candidaturas por vaga, avançou etapa, registrou devolutiva e verificou histórico, atualização de 0 para 1 no relatório, CSV sem nome ou e-mail da candidata, vaga vazia e rascunho incompleto. Confirmou que entrevista agendada não é contada como realizada e que, após registrada a realização, o indicador passa de 0 para 1. Formulário incompleto não passou na validação nativa. Sem rolagem horizontal nas telas verificadas. Não substitui teste em dispositivo físico. |
| Prévia integrada | Tentativas de abrir a página no navegador integrado retornaram tempo esgotado, embora o servidor local respondesse e o Chrome headless executasse os testes. A abertura no navegador da usuária não foi confirmada. |
| Banco | Leitura de catálogo identificou RLS ativo nas cinco tabelas públicas existentes; não comprova eficácia das políticas. Nenhuma migração foi executada nesta rodada. |
| Auditoria de dependências pnpm | 46 alertas altos, 75 moderados, 14 baixos e nenhum crítico. A aplicabilidade deve ser examinada por versão e caminho de uso. A tentativa de atualização foi bloqueada pelo ambiente. |

## Não executado ou não comprovado

Cadastro, login, logout, recuperação de senha e alteração de perfil com contas reais; edição persistida com conta empresarial real; teste de autorização entre empresas, RLS e RPCs com usuários distintos; upload; administração, cursos e certificados; pagamentos; teste de integração; E2E completo de recrutamento real; Lighthouse; auditoria completa de links e imagens; lint (não há script configurado); avaliação WCAG e teste em dispositivos reais. Não há base para marcar esses itens como aprovados.

## Avaliação de maturidade

A checagem evidencia um protótipo funcional para demonstração, não um SaaS seguro e completo. Uma pontuação técnica numérica comparativa não foi calculada porque faltam medições iniciais comparáveis e testes críticos de produção. Para uma avaliação futura, pontuar separadamente segurança e isolamento, fluxos reais, testes, desempenho e prontidão operacional, registrando a evidência de cada critério e usando a mesma escala antes/depois.
