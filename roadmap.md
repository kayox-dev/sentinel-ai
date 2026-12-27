# Etapa 2 — banco de dados e autenticação

**Status:** implementada no código, com validação externa ainda pendente.

Base auditada: `bc236604d8d319c444ad51294994eeacb6258000` (27/12/2026).

## Implementado

- [x] Lovable Cloud conectado; acesso por e-mail/senha e Google, sem a opção Lovable nas rotas atuais.
- [x] Tabela `profiles` com nome completo, criação automática por trigger e acesso restrito ao proprietário por RLS.
- [x] Login, cadastro, recuperação, redefinição e verificação de e-mail conectados às ações de autenticação.
- [x] Sessão persistente, rota protegida `/conta`, leitura do perfil por server function autenticada e saída segura.
- [x] `/conta` identificada como página de confirmação da sessão, não como dashboard.

## Verificações executadas

- [x] `bun run test --maxWorkers=2` — saída 0; 6 arquivos e 26 testes aprovados.
- [x] `bun run lint` — saída 0; 0 erros e 6 avisos de Fast Refresh.
- [x] `bun run build` — saída 0; avisos de chunks grandes e `inlineDynamicImports` ignorado.
- [x] Consulta aos metadados do banco — RLS habilitada e políticas de SELECT, INSERT e UPDATE por proprietário confirmadas.
- [x] `supabase--linter` — nenhum problema encontrado.
- [x] Build e smoke test sem `.env` — aplicação funcionou com as variáveis do ambiente; `.env` removido do versionamento e `.env.example` criado.

## Pendências que exigem validação por uma pessoa

- [ ] Concluir o acesso com uma conta Google real e confirmar o retorno da sessão.
- [ ] Conferir a entrega e a conclusão dos e-mails de confirmação, reenvio e recuperação em uma caixa de entrada real.
- [ ] Fornecer os textos definitivos de Termos de Uso e Política de Privacidade; hoje os links mostram aviso de indisponibilidade.

Os testes automatizados não comprovam esses fluxos externos. A Etapa 2 não deve ser marcada como totalmente validada enquanto essas provas não existirem.

## Próximas etapas

- **Etapa 3:** cadastro inicial e escolha entre perfil pessoal e empresarial; não implementada.
- **Etapa 4:** dashboard principal adaptado ao tipo de perfil; não implementada.

O handoff para o Kayo está em `docs/ETAPA_3_E_4_HANDOFF.md`. Etapas 5 a 10 permanecem conforme o planejamento de produto.
