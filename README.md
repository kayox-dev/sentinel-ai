# Sentinel AI

Aplicação web da Sentinel AI para segurança digital pessoal e empresarial. O projeto preserva a identidade visual escura existente e usa o Lovable Cloud para autenticação e banco de dados.

## Estado atual

- **Etapa 1 — interface de acesso:** implementada, com login, cadastro, recuperação, redefinição e verificação de e-mail.
- **Etapa 2 — banco e autenticação:** implementada no código. E-mail/senha e Google estão conectados; a opção Lovable não é oferecida pelas rotas atuais.
- **Validação externa da Etapa 2:** ainda depende de uma pessoa concluir o acesso com uma conta Google real e conferir os e-mails de confirmação e recuperação em uma caixa de entrada real.
- **Etapas 3 e 4:** não implementadas. O planejamento para o Kayo está em `docs/ETAPA_3_E_4_HANDOFF.md`.

A rota `/conta` é apenas uma página protegida de confirmação da sessão e leitura do perfil. **Ela não é o dashboard da Etapa 4.**

## Stack

- React 19 e TypeScript.
- TanStack Start e TanStack Router, com rotas em `src/routes`.
- Vite 8 e Tailwind CSS 4.
- Lovable Cloud com Supabase Auth, banco PostgreSQL e RLS.
- Drizzle para o histórico de migrations em `drizzle/migrations`.
- TanStack Query, Zod, Vitest e Testing Library.

## Pré-requisitos

- Git.
- Bun.
- Acesso ao projeto e ao Lovable Cloud para desenvolvimento integrado.

Não é necessário uma chave `service-role` para executar o frontend. Ela nunca deve ser colocada em código, documentação, `.env.example` ou variáveis `VITE_*`.

## Configuração local

1. Instale as dependências:

   ```sh
   bun install
   ```

2. Para desenvolvimento fora do ambiente gerenciado, copie o exemplo e preencha apenas os identificadores públicos do backend:

   ```sh
   cp .env.example .env
   ```

   As variáveis necessárias estão listadas em `.env.example`. No ambiente Lovable Cloud, elas já são fornecidas pelo projeto. O arquivo `.env` local não deve ser commitado.

3. Inicie o servidor de desenvolvimento:

   ```sh
   bun run dev
   ```

## Comandos

```sh
bun run dev                 # desenvolvimento
bun run test --maxWorkers=2 # testes automatizados
bun run lint                # ESLint
bun run build               # build de produção
bun run build:dev           # build em modo development
bun run preview             # preview do Vite, quando compatível com o artefato gerado
```

## Documentação

- `docs/STATUS_ATUAL.md`: arquitetura, rotas, banco, RLS, fluxos, verificações e limitações da Etapa 2.
- `docs/ETAPA_3_E_4_HANDOFF.md`: escopo, critérios de aceite e sequência recomendada para o Kayo.
- `roadmap.md`: status resumido e pendências.

## Verificações executadas em 27/12/2026

- `bun run test --maxWorkers=2`: saída 0; 6 arquivos e 26 testes aprovados.
- `bun run lint`: saída 0; 0 erros e 6 avisos de Fast Refresh em componentes de `src/components/ui`.
- `bun run build`: saída 0; avisos de chunks grandes e de `inlineDynamicImports` ignorado.
- Build e smoke test sem o arquivo `.env`: build com saída 0; login, cadastro e proteção de `/conta` conferidos em servidor temporário, sem erros de console ou de página.

Esses resultados não substituem os testes manuais de Google e de entrega de e-mails. Os testes automatizados usam jsdom, mocks e validações locais; não comprovam, por si só, a autenticação real contra os provedores.
