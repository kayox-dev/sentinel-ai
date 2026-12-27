# Handoff para o Kayo — Etapas 3 e 4

**Projeto:** Sentinel AI  
**Base auditada:** `bc236604d8d319c444ad51294994eeacb6258000`  
**Estado:** este documento é planejamento. As Etapas 3 e 4 **não foram implementadas** nesta tarefa.

## 1. Ponto de partida

A Etapa 2 já possui autenticação por e-mail/senha e Google, sessão persistente, perfil protegido e a rota `/conta`.

- `/conta` é somente uma página protegida de confirmação da sessão e leitura do perfil.
- `/conta` **não é o dashboard** e não deve ser apresentada como tal.
- Não existem ainda escolha de tipo de perfil, organizações, onboarding ou dashboard.
- Google real e entrega de e-mails continuam pendentes de validação manual; isso não impede o desenvolvimento, mas deve permanecer no roadmap.

## 2. Pontos de integração existentes

| Necessidade | Ponto de integração |
| --- | --- |
| Proteger novas páginas | Criar filhos de `src/routes/_authenticated/`; o layout já executa `getUser()` e redireciona visitantes. |
| Identificar o usuário | Usar o `auth.user` do contexto da rota ou `context.userId` nas server functions. |
| Ler o perfil | Reutilizar ou estender `src/lib/profile.functions.ts` com `requireSupabaseAuth`. |
| Criar/editar dados do usuário | Criar server functions em `src/lib/*.functions.ts`; não confiar apenas no guarda de rota. |
| Atualizar redirects | Hoje `/`, `/login`, `/cadastro` e a verificação conduzem a `/conta`; alterar somente quando `/onboarding` e `/dashboard` existirem. |
| Tipos do banco | Atualizar os tipos gerados após a migration; não editar manualmente os arquivos gerados. |

## 3. Etapa 3 — cadastro inicial e tipo de perfil

### Objetivo

Depois de autenticado, o usuário deve concluir um cadastro inicial e escolher entre **Pessoal** e **Empresarial**. O tipo escolhido deve ser persistido com segurança e orientar a experiência da Etapa 4.

### Escopo recomendado

1. Criar uma rota protegida `/onboarding` para usuários que ainda não escolheram o tipo.
2. Oferecer duas opções claras: Pessoal e Empresarial.
3. Manter o nome completo já existente em `profiles`.
4. Para Empresarial, solicitar o nome da empresa e criar a organização e a associação do usuário.
5. Redirecionar para `/dashboard` somente depois de persistir o cadastro com sucesso.
6. Tratar erro, repetição de envio e retorno de usuário que já concluiu o onboarding.

### Modelagem mínima recomendada

A modelagem abaixo evita usar metadados de autenticação como fonte de autorização e não exige módulos futuros.

#### `public.profiles`

Adicionar:

- `profile_type`: `text`, nullable até o onboarding, com `CHECK (profile_type IN ('personal', 'business'))`;
- `onboarding_completed_at`: `timestamptz`, nullable, opcional para auditoria do momento de conclusão.

`profile_type` representa a experiência do produto, **não uma permissão administrativa**. Não usar esse campo para conceder acesso a dados de outras empresas.

#### `public.organizations` — necessário para Empresarial

Campos mínimos:

- `id`: `uuid`, PK;
- `name`: `text`, obrigatório, com limite de tamanho validado;
- `created_by`: `uuid`, referência a `public.profiles(id)`;
- `created_at`: `timestamptz`, padrão `now()`.

#### `public.organization_members` — associação mínima

Campos mínimos:

- `organization_id`: `uuid`, referência a `public.organizations(id)`;
- `user_id`: `uuid`, referência a `public.profiles(id)`;
- `created_at`: `timestamptz`, padrão `now()`;
- PK composta por `(organization_id, user_id)`.

Não adicionar papéis administrativos a `profiles`. Quando permissões forem necessárias, seguir o padrão de papéis do projeto e as regras de `user_roles`/`has_role`, sem transformar `profile_type` em role.

### Segurança e persistência

- Usar server function com `requireSupabaseAuth`; não salvar a escolha somente em localStorage ou `raw_user_meta_data`.
- Validar `profile_type` e nome da empresa no servidor.
- Criar grants e RLS na mesma migration das novas tabelas.
- Permitir leitura de organizações somente por associação do usuário autenticado.
- Impedir que um usuário se associe a organizações de terceiros ou altere `organization_id`/`user_id` para obter acesso.
- Garantir que repetir o onboarding não crie organizações duplicadas; usar operação idempotente ou abordagem transacional.
- Não usar `service_role` para contornar RLS no fluxo comum.

### Critérios de aceite da Etapa 3

- [ ] Usuário autenticado sem `profile_type` é direcionado a `/onboarding`.
- [ ] É possível escolher Pessoal e concluir sem informar empresa.
- [ ] É possível escolher Empresarial, informar nome válido e concluir com organização e associação persistidas.
- [ ] Não é possível concluir com tipo inválido, nome de empresa vazio ou requisição sem autenticação.
- [ ] Após sucesso, o usuário chega a `/dashboard`; após erro, não recebe falso sucesso.
- [ ] Usuário que já concluiu o onboarding não precisa refazê-lo.
- [ ] Um usuário não lê nem altera organizações ou perfis de outro usuário.
- [ ] `/conta` continua sendo uma página de conta, não o dashboard.

## 4. Etapa 4 — dashboard principal

### Objetivo

Criar `/dashboard` como uma nova rota protegida, com conteúdo adaptado ao `profile_type` persistido na Etapa 3.

### Escopo recomendado

1. Criar `src/routes/_authenticated/dashboard.tsx`.
2. Carregar perfil e, quando Empresarial, a organização por server functions autenticadas.
3. Redirecionar para `/onboarding` quando o cadastro inicial estiver incompleto.
4. Exibir uma experiência Pessoal e outra Empresarial, sem métricas ou atividades fictícias.
5. Manter `/conta` como página de confirmação/conta; pode haver link para `/dashboard`, mas não renomear uma pela outra.
6. Atualizar os redirects de `/`, login, cadastro e verificação somente após `/onboarding` e `/dashboard` estarem disponíveis.

### Conteúdo sem dados fictícios

- **Pessoal:** nome do usuário e áreas previstas para análise de links/mensagens e histórico, usando estados vazios reais enquanto os módulos não existirem.
- **Empresarial:** nome real da organização e áreas de acompanhamento, sem inventar membros, relatórios, riscos ou estatísticas.
- Módulos Sentinel Phishing, Análise de Links, Monitor, Verify e Agents não fazem parte desta etapa.

### Critérios de aceite da Etapa 4

- [ ] `/dashboard` exige sessão e não expõe dados em resposta pública.
- [ ] O dashboard Pessoal e o Empresarial são distintos e usam dados reais do perfil/organização.
- [ ] Usuário sem onboarding concluído vai para `/onboarding`.
- [ ] Usuário Pessoal não recebe dados de organização; usuário Empresarial não acessa organização de terceiros.
- [ ] Há estados de carregamento, erro e vazio, sem números ou registros inventados.
- [ ] A identidade visual escura e a responsividade existentes são preservadas.
- [ ] `/conta` não é apresentada como dashboard.

## 5. Sequência recomendada de implementação

1. **Migration da Etapa 3:** alterar `profiles`, criar `organizations` e `organization_members`, adicionar grants, RLS e constraints.
2. **Tipos e testes de banco:** atualizar tipos gerados e testar as políticas com dois usuários controlados.
3. **Server functions:** criar leitura do estado de onboarding e conclusão do cadastro, sempre com autenticação e validação.
4. **Onboarding:** criar `/onboarding`, formulário e redirects condicionais.
5. **Validação da Etapa 3:** testes unitários, server functions, RLS e fluxos no navegador.
6. **Dashboard:** criar `/dashboard`, queries e apresentação por tipo de perfil.
7. **Validação da Etapa 4:** testes de rota, dados, isolamento, responsividade, lint e build.
8. **Atualizar documentação:** registrar comandos e resultados reais, separando testes automatizados de validações manuais.

## 6. Testes esperados

### Automatizados

- Validação de `profile_type` e nome da empresa.
- Rejeição de chamadas sem autenticação nas server functions.
- Conclusão Pessoal e Empresarial, incluindo idempotência.
- Isolamento RLS entre dois usuários e entre organizações distintas.
- Redirects: sem sessão, sem onboarding e com onboarding concluído.
- Renderização do dashboard por tipo, sem dados fictícios.
- `bun run test --maxWorkers=2`, `bun run lint` e `bun run build`, registrando códigos de saída e avisos.

### Manuais

- Cadastro e onboarding com e-mail/senha após confirmação real.
- Cadastro e onboarding com Google real.
- Comportamento em desktop e celular.
- Conferência de que `/conta` e `/dashboard` têm responsabilidades diferentes.

## 7. Fora do escopo das Etapas 3 e 4

- Pagamentos, planos e Asaas.
- Módulos de segurança.
- Convites avançados, permissões administrativas e gestão completa de membros.
- Redesign da identidade visual ou reescrita da autenticação existente.
