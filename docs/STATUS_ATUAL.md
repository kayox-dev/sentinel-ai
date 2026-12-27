# Sentinel AI — status atual da Etapa 2

**Data da auditoria:** 27/12/2026  
**Commit base:** `bc236604d8d319c444ad51294994eeacb6258000`  
**Conclusão:** a Etapa 2 está implementada no código, mas a validação de Google real e da entrega de e-mails continua pendente.

## 1. Arquitetura

- **Frontend e servidor:** React 19, TypeScript, TanStack Start/Router e Vite. O roteamento é file-based em `src/routes`.
- **Autenticação:** Supabase Auth no Lovable Cloud. E-mail/senha usa o cliente Supabase; Google usa o broker `lovable.auth.signInWithOAuth`.
- **Sessão:** `src/routes/__root.tsx` mantém um único listener de `onAuthStateChange`, filtrado para `SIGNED_IN`, `SIGNED_OUT` e `USER_UPDATED`.
- **Proteção de páginas:** `src/routes/_authenticated/route.tsx` usa `ssr: false` e `supabase.auth.getUser()` no `beforeLoad`.
- **Dados protegidos:** `src/lib/profile.functions.ts` usa `createServerFn` com `requireSupabaseAuth`; `src/start.ts` registra `attachSupabaseAuth`.
- **Banco:** PostgreSQL do Lovable Cloud, com schema e histórico Drizzle em `drizzle/`.

O guarda de rota protege a interface, mas não substitui a autenticação das server functions. A leitura do perfil já segue essa separação.

## 2. Rotas existentes

| URL | Arquivo | Estado e comportamento |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | Redireciona para `/conta` com usuário ou `/login` sem usuário. |
| `/login` | `src/routes/_auth.login.tsx` | Login real por e-mail/senha e Google; usuário autenticado vai para `/conta`. |
| `/cadastro` | `src/routes/_auth.cadastro.tsx` | Cadastro real por e-mail/senha e Google; coleta nome completo e aceite dos termos. |
| `/recuperar-senha` | `src/routes/_auth.recuperar-senha.tsx` | Solicita recuperação e oferece reenvio. |
| `/redefinir-senha` | `src/routes/_auth.redefinir-senha.tsx` | Valida o link de recuperação e atualiza a senha. |
| `/verificar-email` | `src/routes/_auth.verificar-email.tsx` | Consulta a confirmação e permite reenvio. |
| `/conta` | `src/routes/_authenticated/conta.tsx` | Página protegida de confirmação da sessão, leitura do perfil e saída. |

**`/conta` não é o dashboard.** Não existem ainda as rotas de onboarding da Etapa 3 ou dashboard da Etapa 4.

Os parâmetros de prévia em `src/lib/auth-preview.ts` são restritos a `DEV` e não devem ser tratados como prova de autenticação real.

## 3. Arquivos relevantes

- `src/lib/auth-actions.ts`: login, cadastro, Google, recuperação, reenvio de confirmação e atualização de senha.
- `src/lib/auth-validation.ts`: schemas Zod, validação de cadastro, força de senha e mensagens.
- `src/lib/profile.functions.ts`: leitura autenticada do perfil atual.
- `src/integrations/supabase/client.ts`: cliente público do Supabase, gerado pelo Lovable Cloud.
- `src/integrations/supabase/auth-middleware.ts`: validação do usuário nas server functions.
- `src/integrations/supabase/auth-attacher.ts`: envio do bearer às server functions.
- `src/routes/__root.tsx`: metadata global e sincronização da sessão com o router.
- `src/components/auth/`: componentes visuais reutilizáveis dos formulários.
- `drizzle/migrations/0000_create_protected_profiles.sql`: tabela, grants, RLS, funções e triggers.

`GoogleAccessForm` e `LovableButton` permanecem como componentes legados, mas não são usados pelas rotas atuais. O formulário atual de login/cadastro oferece e-mail/senha e Google; não há botão Lovable nessas rotas.

## 4. Banco, migration e RLS

### Migration

A migration está em `drizzle/migrations/0000_create_protected_profiles.sql`, não em `supabase/migrations`. A inspeção do histórico Drizzle retornou **1 entrada aplicada e histórico consistente**.

### Tabela `public.profiles`

| Coluna | Tipo | Regra |
| --- | --- | --- |
| `id` | `uuid` | PK, referência a `auth.users(id)` com `ON DELETE CASCADE`. |
| `full_name` | `text` | Obrigatório, padrão `''`, máximo de 120 caracteres. |
| `created_at` | `timestamptz` | Obrigatório, padrão `now()`. |
| `updated_at` | `timestamptz` | Obrigatório, padrão `now()`. |

A migration concede `SELECT`, `INSERT` e `UPDATE` a `authenticated`; não há política de exclusão para usuários comuns.

### Políticas confirmadas no banco

A consulta aos metadados confirmou `relrowsecurity = true` e `relforcerowsecurity = false` para `profiles`.

| Política | Comando | Papel | Condição |
| --- | --- | --- | --- |
| `Users can read their own profile` | SELECT | `authenticated` | `id = (select auth.uid())` |
| `Users can create their own profile` | INSERT | `authenticated` | `WITH CHECK (id = (select auth.uid()))` |
| `Users can update their own profile` | UPDATE | `authenticated` | `USING` e `WITH CHECK` com `id = (select auth.uid())` |

### Funções e triggers

- `public.handle_new_user()`: `SECURITY DEFINER`, `search_path` vazio, cria o perfil após inserção em `auth.users` e usa `full_name` ou `name` dos metadados, limitado a 120 caracteres.
- Trigger `on_auth_user_created` em `auth.users`: confirmada no banco.
- `public.set_profile_updated_at()` e trigger `profiles_set_updated_at`: atualizam `updated_at` antes de UPDATE; o trigger foi confirmado no banco.

O linter do banco retornou **“No linter issues found”**. As políticas foram verificadas por metadados; esta auditoria não criou dois usuários reais para um teste comportamental de isolamento.

## 5. Fluxos implementados no código

### Login por e-mail/senha

`signInAccount` chama `supabase.auth.signInWithPassword`. Erros conhecidos são traduzidos; após sucesso, a rota navega para `/conta`. O formulário limpa a senha após a tentativa.

### Cadastro

`signUpAccount` chama `supabase.auth.signUp`, envia `full_name` nos metadados e define `/verificar-email` como destino da confirmação. O aceite dos termos é obrigatório na validação. Os documentos legais ainda não têm textos definitivos.

### Google

`signInWithSocial("google")` chama o broker do Lovable com `redirect_uri` igual à origem da aplicação. A conclusão com uma conta Google real não foi testada nesta auditoria.

### Recuperação e redefinição

`requestPasswordReset` usa `resetPasswordForEmail` com retorno para `/redefinir-senha`. A interface informa que as instruções serão enviadas se a conta existir, sem revelar existência do endereço. A redefinição verifica `type=recovery` no hash, consulta o usuário e chama `updateUser({ password })`; depois encerra a sessão de recuperação.

### Verificação de e-mail

A rota consulta `getUser()` e verifica `email_confirmed_at`. O reenvio usa `supabase.auth.resend` e possui intervalo visual de 60 segundos. A entrega real dos e-mails não foi comprovada.

### Sessão, perfil e saída

`/conta` carrega o perfil por `getCurrentProfile`, que filtra `id = context.userId` no servidor. A saída cancela e limpa as queries, chama `supabase.auth.signOut()` e navega para `/login` com `replace`.

## 6. Comandos realmente executados

| Comando | Resultado |
| --- | --- |
| `bun run test --maxWorkers=2` | Saída 0; 6 arquivos, 26 testes aprovados. |
| `bun run lint` | Saída 0; 0 erros e 6 avisos `react-refresh/only-export-components` em `src/components/ui`. |
| `bun run build` | Saída 0; avisos de chunks acima de 500 kB e `inlineDynamicImports` ignorado devido a `codeSplitting`. |
| `supabase--linter` | Nenhum problema encontrado. |
| `lov_database--migration_history` com `operation: inspect` | 1 entrada aplicada; histórico consistente; sem findings. |

### Natureza dos testes automatizados

Os testes usam Vitest, jsdom, Testing Library, mocks e validações locais. Eles cobrem rotas, formulários, validações, máscara de e-mail, reenvio e comportamento do componente legado de Google. **Não são testes end-to-end contra Supabase Auth ou Google e não comprovam entrega de e-mails.**

### Verificação da higiene do `.env`

As seis variáveis públicas necessárias estavam definidas no ambiente, e o projeto informado pelo Lovable Cloud correspondia ao cliente configurado. Sem exibir valores, foi confirmado:

- `SUPABASE_PROJECT_ID`, `SUPABASE_PUBLISHABLE_KEY` e `SUPABASE_URL` definidas;
- `VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_PUBLISHABLE_KEY` e `VITE_SUPABASE_URL` definidas.

Com `.env` temporariamente ausente:

1. `bun run build` terminou com saída 0.
2. Um servidor temporário com `bun run dev --host 127.0.0.1 --port 4174` renderizou login e cadastro.
3. `/conta` redirecionou visitante para `/login`.
4. Não houve erro de console ou de página no smoke test.
5. O `.env` foi restaurado e, depois, removido apenas do versionamento.

O `.env.example` contém somente nomes e placeholders públicos. Nenhuma chave foi copiada para a documentação.

## 7. Limitações e pendências

- [ ] Testar o fluxo Google com uma conta real, incluindo retorno e sessão.
- [ ] Testar confirmação, reenvio e recuperação em uma caixa de e-mail real.
- [ ] Fornecer os textos de Termos de Uso e Política de Privacidade.
- [ ] Executar, quando autorizado, teste de isolamento RLS com dois usuários controlados.
- [ ] Implementar as Etapas 3 e 4; atualmente não há onboarding nem dashboard.

Avisos não bloqueantes: 6 avisos de Fast Refresh no lint e avisos de chunk/configuração no build. Nenhum deploy ou publicação foi realizado nesta auditoria.
