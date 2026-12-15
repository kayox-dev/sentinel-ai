# Sentinel AI

Nome exato do projeto: Sentinel AI. Implemente agora exclusivamente login na raiz, frontend React TypeScript Tailwind Lucide. Adapte ao roteador existente. Use as duas imagens anexas: JPEG quadrado é logo original, PNG é referência do login. Logo use o próprio JPEG local em box recortado via CSS overflow hidden viewBox equivalente a x185 y322 width884 height568 em 1254x1254, filter invert(1) contrast(1.2) e mix-blend-mode:screen ou máscara luminância invertida para fundo transparente, sem redesenhar. Composição PNG 1672x941: logo em x6.2vw y16vh olho largura 6.9vw, marca 3.1vw, hero começa y36.5vh, fonte Sora 4.1vw 700 tracking -0.04em line-height 1.12, subtítulo 1.5vw, ajuste para caber. Ondas SVG viewBox 0 0 880 941 preserveAspectRatio none: crista M0 902 C445 865 585 694 880 611, brilho azul fino e suave, faixa termina em 880 744 e curva até 220 955, camada traseira começa y798. Card max 540px, título 36px, labels 17px, inputs 50px. Nunca envie dados nem use auth, cadastro/recuperação/Google e envio válido devem avisar indisponibilidade acessivelmente. Sem publicar. Faça build e testes visuais no navegador nas dimensões pedidas e informe resultados e capturas se possível.
3. Objetivo desta primeira etapa
Desenvolva exclusivamente a página de login da Sentinel AI e a estrutura visual reutilizável que servirá de base para as próximas páginas.

Analise cuidadosamente as duas imagens anexadas.

Quero máxima fidelidade à referência visual, respeitando proporções, espaçamentos, alinhamentos, cores, tipografia e composição.

Não substitua o design por um template genérico.
4. Identidade visual
A aplicação deve transmitir profissionalismo, confiança, segurança, modernidade e sofisticação.

Adote uma estética SaaS Premium com Dark Mode.
Paleta de cores inicial
Elemento	Cor
Fundo esquerdo	#050F20
Fundo direito	#080D13
Fundo do formulário	#0A1018
Fundo dos inputs	#080F19
Bordas	#253345
Azul principal	#1763F5
Azul de destaque	#4895FF
Texto principal	#FFFFFF
Texto secundário	#A8B8CF
Placeholder	#8999B0
Erros	#EF4444
Ajuste essas cores quando necessário para manter fidelidade à imagem e contraste acessível.
Tipografia
- Sora para títulos e identidade da marca.
- Inter para textos, botões e formulários.
- Pesos entre 400 e 700.
- Hierarquia visual bem definida.
Crie variáveis globais para cores, tipografia, espaçamentos, bordas e animações, permitindo reutilização nas próximas páginas.
5. Estrutura da página de login
A página deve ocupar toda a tela, utilizando 100dvh como altura mínima e sem rolagem desnecessária em desktops.

Divida a interface em duas seções.
Lado esquerdo — Identidade da marca (53%)
- Fundo azul-marinho profundo.
- Logotipo oficial localizado na região superior esquerda.
- Símbolo do olho em branco.
- Nome Sentinel em branco e AI em azul.
- Espaçamento generoso entre o logotipo e o título principal.
- Conteúdo alinhado à esquerda.
- Margens proporcionais ao tamanho da tela.
Título principal, dividido em duas linhas.

Segurança digital
para sua empresa.

A expressão "sua empresa." deverá receber destaque em azul elétrico.

Texto secundário.
Identifique riscos e acompanhe as ações da sua equipe.

Na parte inferior, reproduza as ondas abstratas azuis da referência, utilizando SVG vetorial ou CSS com gradientes suaves e curvas elegantes.

Essas ondas devem possuir profundidade visual, iluminação discreta e movimento extremamente suave.

Não adicione listas de funcionalidades, estatísticas, escudos, partículas, códigos, textos adicionais ou elementos que possam poluir a interface.
Lado direito — Formulário de login (47%)
- Fundo escuro levemente diferente do lado esquerdo.
- Formulário centralizado horizontalmente e verticalmente.
- Card com borda fina e discreta.
- Cantos arredondados entre 20px e 24px.
- Largura máxima aproximada de 540px.
- Espaçamento interno entre 32px e 48px.
O formulário deverá possuir os seguintes elementos, nesta ordem.

Título

Acesse sua conta

Campo de e-mail
- Label "E-mail corporativo".
- Ícone de envelope.
- Placeholder "nome@empresa.com".
- Validação de formato de e-mail.
Campo de senha
- Label "Senha".
- Link "Esqueci minha senha" alinhado à direita.
- Ícone de cadeado.
- Botão funcional para visualizar e ocultar a senha.
Botão principal
- Texto "Entrar".
- Ícone de seta à direita.
- Fundo azul.
- Texto branco.
- Largura total.
- Altura entre 50px e 56px.
- Bordas arredondadas de 10px.
Separador

Duas linhas horizontais discretas com a palavra "ou" centralizada.

Login com Google
- Utilizar o logotipo oficial colorido do Google.
- Texto "Continuar com Google".
- Fundo escuro.
- Borda fina.
- Estilo secundário.
Rodapé do formulário

Não tem uma conta? Criar conta

O link de criação de conta deverá receber destaque em azul.
6. Animações e microinterações
Implemente animações profissionais, discretas e fluidas.
Carregamento da página
- Entrada gradual do logotipo com fade-in.
- Aparecimento suave do título e subtítulo.
- Entrada do formulário com deslocamento vertical de aproximadamente 12px.
- Duração entre 400ms e 700ms.
Ondas de fundo
- Movimentação lenta e contínua.
- Ciclos de aproximadamente 15 a 25 segundos.
- Pequenas variações de posição e iluminação.
- Sem movimentos bruscos ou efeitos exagerados.
Botões e campos
- Transições suaves entre 150ms e 250ms.
- Alteração discreta de brilho ao passar o mouse.
- Pequeno deslocamento da seta ao passar o mouse sobre o botão Entrar.
- Bordas azuis ao selecionar um campo.
- Feedback visual de clique.
- Estado de carregamento no botão principal.
- Mensagens de erro discretas abaixo dos respectivos campos.
Respeite a preferência de movimento reduzido do dispositivo.
7. Responsividade
A aplicação deverá funcionar perfeitamente em diferentes resoluções.
Desktop — acima de 1024px
- Layout dividido em duas colunas.
- Composição semelhante à imagem anexada.
- Proporções e espaçamentos fluidos.
Tablet — 768px até 1024px
- Redução proporcional dos elementos.
- Ajuste das margens e tipografia.
- Preservação da legibilidade.
Celular — abaixo de 768px
- Layout em uma única coluna.
- Logotipo centralizado acima do formulário.
- Ocultar o conteúdo promocional da esquerda.
- Manter a identidade visual e o fundo escuro.
- Formulário adaptado à largura disponível.
- Margens laterais de aproximadamente 24px.
- Permitir rolagem vertical quando necessário.
- Garantir que o teclado virtual não prejudique a utilização.
Teste pelo menos nas seguintes resoluções.
- 1920 × 1080
- 1440 × 900
- 1366 × 768
- 1024 × 768
- 768 × 1024
- 390 × 844
- 360 × 800
8. Organização do código
Organize o projeto em componentes reutilizáveis, seguindo uma estrutura semelhante a esta, adaptada ao projeto existente.
src/
├── assets/
│   └── brand/
├── components/
│   ├── auth/
│   │   ├── AuthLayout.tsx
│   │   ├── LoginForm.tsx
│   │   ├── AuthInput.tsx
│   │   └── GoogleButton.tsx
│   ├── brand/
│   │   ├── SentinelLogo.tsx
│   │   └── BackgroundWaves.tsx
│   └── ui/
├── pages/
│   └── Login.tsx
├── styles/
│   └── globals.css
├── hooks/
└── routes/

Prepare os componentes para serem reutilizados futuramente nas páginas de cadastro e recuperação de senha.
9. Logotipo oficial
Utilize o arquivo original anexado como fonte da identidade visual.
- Preserve exatamente a geometria do olho.
- Preserve suas proporções.
- Utilize uma versão branca com fundo transparente.
- Elimine as margens brancas excessivas do arquivo.
- Priorize uma versão SVG fiel ao original, caso disponível.
- Não substitua o símbolo por um ícone de biblioteca.
- Não utilize escudos.
- Não redesenhe ou modifique a identidade da marca.
10. Limites desta etapa
Neste momento, estamos desenvolvendo o frontend.
- Não desenvolva o dashboard.
- Não desenvolva os módulos de segurança.
- Não crie tabelas no banco de dados.
- Não altere o backend existente.
- Não configure autenticação real sem uma etapa específica de integração.
- Não armazene senhas ou credenciais localmente.
- Não simule autenticação bem-sucedida.
- Prepare os componentes para futura integração com Supabase Auth.
- Implemente validações visuais e interações locais.
11. Critérios de qualidade
Antes de finalizar, verifique se a implementação atende aos seguintes requisitos.
- [ ] Fidelidade à imagem de referência.
- [ ] Utilização do logotipo oficial.
- [ ] Interface limpa e profissional.
- [ ] Responsividade completa.
- [ ] Animações suaves.
- [ ] Componentes reutilizáveis.
- [ ] Navegação por teclado e acessibilidade.
- [ ] Ausência de erros no console.
- [ ] Ausência de rolagem horizontal.
- [ ] Código organizado e tipado.
- [ ] Build concluído sem erros.
- [ ] Alterações disponíveis no projeto conectado ao Lovable.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ecd49625-6b2b-488c-b69a-15260e6f9ac0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
