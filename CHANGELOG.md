# Registro de alterações locais

## Auditoria e estabilidade

- Registrada auditoria inicial, estrutura e limitações conhecidas, sem alteração de banco.
- Separado o carregamento das páginas por rota, mantendo identidade e conteúdo.
- Corrigidos estados vazios nas telas de mãe e vagas para não apresentar ausência de registros como conclusão quando há erro ou carregamento.
- Adicionada edição de vagas próprias, reutilizando a validação do formulário e as políticas existentes; demonstração verificada em sessão, teste real ainda pendente.
- Atualizado o Índice Girassol com pesos iniciais 35/30/20/10/5, explicação dos critérios, cobertura e tratamento de informações ausentes; experiência permanece sem pontuação por falta de requisito estruturado na vaga.
- Permitida a edição do perfil fictício na demonstração, com compartilhamento simulado entre os papéis e reinício dos dados da sessão.
- Restringida a exibição dos registros carregados ao usuário da sessão correspondente; falhas de atualização limpam os dados em memória. Isso não substitui autorização no banco nem o teste entre contas reais.
- Adicionada confirmação antes de registrar contratação ou permanência, evitando alterações acidentais dos indicadores.
- Adicionados sete testes unitários para compatibilidade e indicadores de retenção; jornada demonstrativa de perfil e candidatura exercitada no navegador.

## Área empresarial

- Atualizada a página pública com acesso direto à demonstração e prévia identificada como fictícia.
- Acrescentados filtros por vaga e situação, rascunhos demonstrativos, histórico separado de etapas e devolutivas, e indicação de entrevista realizada distinta da agendada.
- Criado relatório do piloto com filtros, indicadores, limites dos dados e CSV agregado; quatro novos testes unitários cobrem o cálculo e a exportação.
- Validados os fluxos demonstrativos em Chrome headless com dimensões de desktop e celular. A demonstração usa apenas dados fictícios da sessão e não envia mensagens.
- Nenhuma migração foi aplicada. Rascunhos, devolutivas, horários fixos, faixa salarial completa e ajustes acordados permanecem pendentes no piloto, bem como testes de isolamento entre contas.

Alterações locais anteriores incluem retirada dos girassóis animados da página inicial, gráficos e relatório empresarial e ajuste de referência de pesquisa. Elas não são prova de publicação da versão atual. Não houve migração nesta rodada; isolamento entre empresas e funcionamento com contas reais continuam sem comprovação.
