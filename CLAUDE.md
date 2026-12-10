# CLAUDE.md — BEASTS (Projeto Museu Emílio Goeldi)

Jogo educativo infantil, "BEASTS — Explore as incríveis criaturas brasileiras do passado em 3D", feito para o Museu Paraense Emílio Goeldi (Belém/PA). A criança desbloqueia animais pré-históricos um a um, explora cada modelo 3D e descobre curiosidades tocando em pontos do modelo.

## Stack e comandos

- React 19 + Vite 7, **JavaScript** (sem TypeScript), ESM.
- 3D: `three` + `@react-three/fiber` + `@react-three/drei` (`useGLTF`, `OrbitControls`).
- Lint: ESLint 9 (flat config em `eslint.config.js`), com `react-hooks` e `react-refresh`.
- O projeto roda no **WSL (Ubuntu)**, em `~/projects/projeto-museu-emilio`. Rode `npm` sempre dentro do WSL, nunca no Windows: `node_modules` precisa ser instalado para Linux.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ (fica fora do git)
npm run lint
npm run preview
```

Antes de dar uma tarefa por concluída, rode `npm run lint` e `npm run build`. Ainda não há testes automatizados.

## Convenções

- **Código em inglês**: nomes de componentes, variáveis, funções, arquivos e mensagens de commit.
- **Texto da tela em pt-BR**: tudo o que a criança lê. O design prevê seleção de idioma, então mantenha esses textos fora dos componentes, num arquivo de textos (ex.: `src/i18n/pt-BR.js`), para que outros idiomas possam ser adicionados depois.
- Público infantil: textos curtos e simples, botões grandes, feedback visual claro.
- **Precisa funcionar com toque (totem/tablet do museu) e com mouse (site)**. Use Pointer Events (`onPointerDown/Move/Up`), nunca eventos só de mouse; não dependa de hover nem de teclado; alvos de toque com pelo menos ~48px.
- Resolução de referência do design: **1280×832** (paisagem). O layout deve escalar para outras telas.

## Estado atual do código

Ainda é um protótipo de uma tela só:

- `src/App.jsx`: título, um `<Canvas>` e o componente `Model`, que carrega um `.glb`, centraliza, normaliza a escala (maior eixo = 2) e gira no arraste horizontal.
- `src/App.css` e `src/index.css`: ainda têm estilos que vieram prontos com o Vite (`.logo`, `.card`, `.read-the-docs`), não usados pelo jogo. Podem ser substituídos.
- `public/models/`: só existe **`megatherium.glb`** (24 MB). `smilodon.glb`, `doedicurus.glb` e `terror_bird.glb` se perderam: não estão no disco e os blobs também faltam no `.git` (o `git fsck` acusa "missing blob"). Não tente recuperá-los; novos modelos virão depois.

## Design (Figma)

Arquivo: https://www.figma.com/design/RHioi52YxvsZjw3Wf1Wimu/Projeto-Museu-Emilio-Goeldi
- Página **PROTÓTIPO - ALTA FIDELIDADE**: as telas. O frame `COMPONENTS` reúne os componentes reutilizáveis.
- Página **FLUXOGRAMA**: o fluxo do usuário, com regras e anotações.

Ao implementar uma tela, consulte o Figma pelo MCP (`get_design_context` / `get_screenshot`) em vez de adivinhar o layout.

### Estilo visual

Selva amazônica escura (fundos verde-escuros com folhagem), placas de **madeira** laranja/vermelho-terroso com parafusos dourados para painéis, botões e modais, título "BEASTS" em 3D laranja/amarelo, fonte arredondada e pesada. Os modais aparecem com o fundo desfocado (blur). Os logos institucionais (Museu Goeldi + Governo Federal) aparecem nas telas iniciais.

### Fluxo das telas

1. **Carregamento**: fundo de fósseis, logo BEASTS e barra de progresso de 0 a 100% (carregar os modelos 3D aqui).
2. **Tela inicial**: fundo de selva, logo com subtítulo e botão **INICIAR**. No canto, um botão de engrenagem abre o **modal de idioma** (seletor com bandeira, padrão "Português").
3. **Tela principal (painel de criaturas)**: placa "GRRR! TOQUE E REVELE A FERA!" com uma grade de **silhuetas**.
   - Desbloqueio sequencial: a 1ª criatura começa liberada e as outras têm cadeado. Ver uma criatura libera a seguinte.
   - A imagem da criatura fica oculta (silhueta) até o usuário ver o modelo 3D dela.
   - Pode haver um "modo destaque" que escurece a tela e ilumina só o próximo card disponível.
   - Troféu no canto superior direito: começa apagado e brilha quando todas as criaturas forem desbloqueadas.
   - **Timer de inatividade** no canto superior esquerdo: depois de 30 s sem interação aparece o modal "Ei, tem alguém aí?", com contagem regressiva e botão **SIM**. Se ninguém responder, o progresso (desbloqueios e conquistas) é zerado e o jogo volta para a tela inicial. O fluxograma fala em contagem de 1 min; o protótipo mostra "O jogo resetará em 5...". Confirme o tempo com o time antes de implementar.
4. **Tela do animal**: modelo 3D da criatura sobre o fundo da selva e botão **VOLTAR** (placa de madeira) para o painel.
   - O usuário pode girar e dar zoom no modelo.
   - **Pontos de curiosidade**: bolinhas que pulsam presas ao modelo, que acompanham a rotação e o zoom. Tocar numa delas abre um **card de curiosidade** (título + texto, ex.: "Ancestralidade"), com efeito de máquina de escrever e seta para avançar.
   - Depois do primeiro fato aparecem mais pontos, cada um sobre uma parte do corpo (presas, boca, garras). No fluxograma isso está marcado como *opcional*.
5. **Parabéns**: quando todas as criaturas forem vistas, aparece o modal "PARABÉNS!" com troféu e botão **COLETAR**, e o jogo volta ao início.

### Criaturas previstas no painel

Tigre-dente-de-sabre (Smilodon), tatu antigo (Doedicurus/gliptodonte), jacaré antigo, ave-do-terror, preguiça-gigante (Megatherium) e Titanoboa: 6 no protótipo (o fluxograma mostra 7). Por enquanto só a preguiça-gigante tem modelo 3D. Os textos de curiosidade devem ser revisados pelo museu: não invente fatos científicos, use textos de exemplo marcados como tal.

Erros de digitação no Figma, que não devem ir para o código: "INCIAR" → **INICIAR**; "BEATS game" → **BEASTS**.

## Cuidados

- **Peso dos modelos**: `megatherium.glb` tem 24 MB, pesado demais para a web. Prefira modelos comprimidos (Draco/Meshopt, ex.: `npx gltf-transform optimize`), pré-carregue com `useGLTF.preload` durante a tela de carregamento e evite carregar todos de uma vez fora dela.
- O jogo precisa funcionar **offline no totem**, então não dependa de CDNs nem de recursos externos em tempo de execução.
- Estado do jogo (desbloqueios, troféu, idioma) num só lugar, que o reset por inatividade consiga zerar de uma vez.

## Git

- Remoto `origin`: `git@github.com:IsraelPina32/projeto-museu-emilio.git`. Hoje ele responde "Repository not found" (o repositório pode não existir mais, ou falta a chave SSH no WSL), então não conte com `git push`/`pull` até isso ser resolvido.
- Os três `.glb` removidos aparecem como apagados no `git status`. Remover esses arquivos do controle de versão é uma decisão do dono do projeto: não faça commit disso sem pedir.
