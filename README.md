# Aliança Girassol

Protótipo HRTech/EdTech voltado à inclusão profissional de mães cuidadoras. O aplicativo existente fica em `alianca-girassol/`; a aplicação antiga na raiz não é o alvo do contrato de publicação.

## Executar localmente

Requisitos: Node.js e Corepack/pnpm. A partir da raiz, os comandos `npm run dev`, `npm test`, `npm run check` e `npm run build` executam a aplicação oficial azul-marinho em `alianca-girassol/`.

Antes da primeira execução, instale as dependências oficiais no diretório `alianca-girassol` com o comando de `installCmd` definido em `.verdentc.json`, que inclui o registro necessário para o pacote de autenticação. O build estático é emitido em `alianca-girassol/dist/public`. A aplicação bege anterior permanece na raiz apenas como backup e não é iniciada pelos comandos acima.

O Supabase e a autenticação exigem a configuração pública de runtime do projeto, gerida pela plataforma. Não inserir chaves administrativas em código ou em variáveis `VITE_`. O contrato de publicação está em `.verdentc.json`. Não publicar sem validar e autorizar a versão desejada.

## Demonstrar

Nas telas de login de mãe ou empresa, selecione a opção de demonstração. A faixa identifica dados fictícios; é possível alternar os papéis, simular vagas e candidaturas e visualizar o relatório. Use somente dados fictícios: o estado fica na sessão do navegador, não numa base de demonstração persistente. Contas reais e autorização entre empresas ainda exigem validação completa.

Consulte `AUDITORIA_TECNICA.md`, `ARQUITETURA.md`, `MODELO_DE_DADOS.md`, `SEGURANCA_E_PRIVACIDADE.md`, `RELATORIO_DE_TESTES.md`, `MATRIZ_CONFORMIDADE_IDEATHON.md` e `ROADMAP.md` para estado, riscos e pendências. Não apresentar hipóteses ou simulações como resultados reais.
