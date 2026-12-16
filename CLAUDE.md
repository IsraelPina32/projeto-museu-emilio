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

Fluxo completo: **carregamento → tela inicial (+ modal de idioma) → painel de criaturas → tela do animal → modal de parabéns**, com timer de inatividade.

### Estrutura

- `src/main.jsx`: carrega a fonte Belanosima (`@fontsource/belanosima`, offline) e envolve o app em `GameProvider`.
- `src/App.jsx`: escolhe a tela pelo `state.screen` e envolve tudo em `IdleTimerProvider` (ativo no painel e na tela do animal). **Transições**: cada tela nova aparece com fade de 0,4 s; o carregamento se dissolve por cima da tela inicial em 0,8 s (`SCREEN_FADE_OUT_MS`, camadas `.screen-layer` em `index.css`), no mesmo tempo em que a música abaixa até parar (`MUSIC_FADE_OUT_MS`).
- `src/game/`: estado e regras.
  - `gameState.js`: `SCREENS`, `initialState` e `gameReducer` (ações `goTo`, `setLanguage`, `toggleMusic`, `openCreature`, `clearJustRevealed`, `reset`). É o **único lugar do estado do jogo**; `reset` zera tudo e volta para a tela inicial.
  - `GameProvider.jsx`, `GameContext.js`, `useGame.js` (`useGame()` e `useTexts()`, que dá os textos do idioma atual).
  - `creatures.js`: as 6 criaturas na ordem do painel (= ordem de desbloqueio), com silhueta, arte revelada (`revealed-*.png`, carregadas por `import.meta.glob`), `modelUrl` e `curiosityPoints`. `getCreatureStatus(index, seenCount)` dá `seen`/`available`/`locked`.
  - `preloadList.js` + `useAssetPreloader.js`: tudo o que a tela de carregamento baixa (imagens via `ImageLoader`, modelos via `useGLTF.preload`; progresso por `useProgress`).
  - `config.js`: tempos do timer de inatividade (`IDLE_TIMEOUT_MS` = 30 s, `IDLE_COUNTDOWN_SECONDS` = 5) e regra do VOLTAR (`MIN_POINTS_TO_LEAVE` = 2, `BACK_NOTICE_MS` = 6 s).
  - `IdleTimerProvider.jsx` + `IdleTimerContext.js`: espera sem toque (`pointerdown`/`wheel`/`keydown`), mostra o modal e chama `reset` se ninguém responder.
- **Música de fundo**: `src/game/music.js` (`SCREEN_MUSIC`: faixa por tela, `MUSIC_VOLUME` = 0,2) + `src/components/BackgroundMusic.jsx` (montado no `App`, toca em loop, com fade de entrada e de saída em vez de corte). **Tela sem faixa fica em silêncio.** Arquivos em `public/audio/`, só músicas livres (CC0 ou parecido) no estilo da trilha do Crash Bandicoot (selva, marimba, tambores), **nunca** as músicas do próprio Crash. Faixas: no carregamento, `loading-krakatoa.ogg` = trecho 0:01–0:15 (escolhido pelo dono) de "Krakatoa", de Kistol, CC0 (https://opengameart.org/content/krakatoa), cortado com `ffmpeg -ss 1 -to 15`; da tela inicial até as criaturas (inicial, painel e tela do animal), `bamboo-blitz.ogg` = "Bamboo Blitz", de Tsorthan Grove, CC0 (https://opengameart.org/comment/112117; tambores tribais e xilofone, 76,8 s em loop), convertida do FLAC com `ffmpeg -c:a libvorbis -q:a 4`. Telas com a mesma faixa seguem tocando sem recomeçar; ao trocar de faixa, a antiga abaixa e a nova sobe (`MUSIC_FADE_OUT_MS`/`MUSIC_FADE_IN_MS`). Os arquivos originais ficam fora do git, em `~/projects/audio-originals/`. Na tela inicial, o botão de música (`MusicButton`, canto superior esquerdo, espelho da engrenagem; arte `round-button-blank.png` = engrenagem sem o desenho, feita no código) liga/desliga **só a trilha** (`state.musicOn`, ação `toggleMusic`), que continua como está depois do reset. Navegadores bloqueiam som antes do primeiro toque (no site da Vercel isso sempre acontece): aí a música só começa no primeiro toque, por isso o carregamento espera um toque (ver "Carregamento" abaixo). Para destravar, o `BackgroundMusic` escuta `pointerup`, `click`, `touchend` e `keydown`, além de `pointerdown`, porque em tela de toque o `pointerdown` **não** conta como permissão para tocar som. O navegador do app (Claude) libera som sem toque, então ele não reproduz esse bloqueio: teste no site ou num navegador comum; no totem, abra o navegador com `--autoplay-policy=no-user-gesture-required` para tocar já no carregamento.
- **Efeitos sonoros**: `src/game/sounds.js` (`SOUNDS`, `playSound(name)`, `SOUND_VOLUME` = 0,6, pré-carregados em `main.jsx`). O botão de música **não** desliga os efeitos. Hoje: `locked` (`sfx-locked.ogg`), cadeado trancando ao tocar num card bloqueado do painel = `lock_open_01` do pacote "100 CC0 metal and wood SFX", de rubberduck, CC0 (https://opengameart.org/content/100-cc0-metal-and-wood-sfx), cortado em 0,62 s e com volume normalizado; o pacote inteiro fica em `~/projects/audio-originals/metal-wood-sfx/`; `victory` (`sfx-victory.ogg`), vinheta ao abrir o modal de parabéns = "Win Jingle" (`winfretless.ogg`), de Fupi, CC0 (https://opengameart.org/content/win-jingle), com o silêncio do fim cortado (2,3 s); o original fica em `~/projects/audio-originals/win-jingle/` (a página tem um `.zip` com a mesma vinheta em outros instrumentos). O dono escolheu esse estilo de vinheta em vez de som de crianças comemorando; `click` (`sfx-click.ogg`), "pop" ao tocar num botão = `pop5.wav` do pacote "Pop sounds", de EZduzziteh, CC0 (https://opengameart.org/content/pop-sounds-0), com o volume aumentado 3,5× (pico −1,2 dB), escolhido pelo dono como referência ao clique dos menus do Fortnite (nunca usar os sons do próprio Fortnite). Toca em **todos os botões** (aprovado pelo dono): `withClick(action)` de `sounds.js` já está em `WoodButton`, `ImageButton`, `MusicButton`, `BackButton`, na seta do `CuriosityCard`, no COLETAR, na lista de idiomas e nos cards liberados do painel. **Exceções** (pedido do dono): as bolinhas de curiosidade (`CuriosityPoint`) não fazem pop, e o card bloqueado toca o cadeado. Botão novo: use esses componentes ou `withClick(action, sound)`. O original fica em `~/projects/audio-originals/pop-sounds/`; `alert` (`sfx-alert.ogg`), "ping ping" de alerta que toca **no lugar do pop** quando a criança aperta VOLTAR antes de abrir as 2 bolinhas (junto com o aviso "Ei, curioso!"; prop `sound` do `BackButton`) = "Ping Ping.wav", de LilMati, CC0 (https://freesound.org/people/LilMati/sounds/445058/), escolhido pelo dono; veio da prévia HQ pública do site (o WAV exige login no Freesound, e o Claude não faz login), cortado em 2,2 s; o original fica em `~/projects/audio-originals/ping-ping/`. Sons de meme (referência do dono para o alerta) não têm licença livre: não usar.
- `src/i18n/`: `pt-BR.js`, `en.js`, `es.js` e `zh.js` (mandarim, chinês simplificado; todos os textos da tela, inclusive funções como `countdown(s)`; **as chaves precisam ser as mesmas em todos**) e `languages.js` (lista de idiomas com bandeira; `artText: true` marca o idioma dos textos pintados nas imagens). `useLanguage()` dá o idioma atual. Um idioma novo precisa do arquivo de textos, da bandeira redonda em `src/assets/images/` e de uma linha em `LANGUAGES`. O idioma escolhido **continua** depois do reset (inatividade ou COLETAR).
- `src/components/`: peças reutilizáveis.
  - `Stage.jsx` + `useStageScale.js`: cada tela é desenhada em **pixels do Figma (1280×832)** e escalada para caber. `background` cobre a tela toda; `overlay` é para modais. A escala fica na variável CSS `--stage-scale`. O `.stage` não recebe toques (só os filhos), para não bloquear a cena 3D.
  - `WoodButton` (INICIAR, SIM), `BackButton` (VOLTAR), `WoodNotice` (aviso de madeira), `MusicButton`, `BackgroundMusic`, `ImageButton` (engrenagem, X), `Modal` (fundo desfocado), `BrandLogo`, `LoadingBar`, `CreatureCard`, `Trophy`, `IdleTimer`, `CreatureModel`, `CuriosityPoint`, `CuriosityCard`.
- `src/screens/`: `LoadingScreen`, `StartScreen`, `LanguageModal`, `PanelScreen`, `CreatureScreen`, `IdleModal`, `CongratulationsModal`. Cada tela tem seu `.css` com posições copiadas do Figma.
- `src/assets/images/`: imagens exportadas do Figma, com nomes em inglês.
- `public/models/`: um `.glb` por criatura (`smilodon`, `doedicurus`, `purussaurus`, `terror_bird`, `megatherium`, `titanoboa`), do Sketchfab menos a preguiça, **comprimidos** com Meshopt + texturas WebP (0,5 a 2,5 MB cada). Os originais ficam fora do git, em `~/projects/models-originals/`. O Purussauro veio sem textura e é **pintado no código** (`modelPaint` em `creatures.js` + `src/components/paintModel.js`): verde-oliva com manchas, barriga clara só onde a pele vira para baixo, e as peças soltas do modelo pintadas à parte (olhos vermelhos com pupila em fenda, dentes brancos, língua), com cores tiradas de uma ilustração escolhida pelo dono. Os antigos `smilodon.glb`, `doedicurus.glb` e `terror_bird.glb` corrompidos foram removidos do histórico do git; não tente recuperá-los.
- **Comprimir um modelo novo** (no WSL), guardando o original em `~/projects/models-originals/`:
  ```bash
  npx @gltf-transform/cli@4 optimize ~/projects/models-originals/X.glb public/models/X.glb \
    --compress meshopt --texture-compress webp --texture-size 2048
  ```
  Em modelos **com esqueleto/animação**, acrescente `--simplify false`: a simplificação deforma a malha (aconteceu com a Titanoboa). Use Meshopt, não Draco: o decodificador Draco do drei vem de um CDN e o jogo precisa funcionar offline.

### Como cada tela funciona

- **Carregamento**: a barra acende de 20 em 20% (5 blocos da arte); o número mostra o progresso real. Dura no mínimo 2 s, contados a partir do início. **Toque para começar**: se o navegador bloqueia som antes do primeiro toque (sempre no site), no lugar da barra aparece o botão **JOGAR** pulsando com "Toque para começar" (`loading.playButton`/`loading.tapToStart`); tocar em qualquer lugar começa a barra e libera a música do carregamento. Essa tela também tem a **engrenagem de idiomas** (mesmo lugar da tela inicial), para a criança escolher o idioma antes de jogar; tocar na engrenagem ou dentro do modal não começa o jogo (a checagem usa `event.composedPath()`, porque escolher um idioma remove a lista da tela antes de o toque chegar à janela). Onde o som é liberado (totem com a opção de autoplay, navegador do Claude) a barra começa direto. A checagem é `canAutoplay()` em `src/game/canAutoplay.js` (toca 0,025 s de silêncio); abrir com `?tap` (ex.: http://localhost:5173/?tap) força o botão para testar.
- **Painel**: card bloqueado treme ao toque, com som de cadeado; o próximo card disponível pulsa e fica em "modo destaque" (resto da tela escurecido). Ao voltar de uma criatura vista pela 1ª vez, a silhueta vira a arte colorida com animação. Troféu acende (dourado, feito em CSS) quando todas forem vistas.
- **Parabéns**: quando a última criatura termina de revelar, o painel espera 1,2 s (`CONGRATULATIONS_DELAY_MS`) e abre o modal com o troféu grande e a vinheta de vitória. Tocar fora não fecha; **COLETAR** chama `reset` (zera o progresso e volta à tela inicial para a próxima criança).
- **Tela do animal**: arrastar em qualquer lugar gira o modelo; pinça/roda dá zoom (`OrbitControls`). Três pontos de curiosidade (`head`, `body`, `tail`) ficam presos ao modelo via `<Html>` do drei; a posição é `at: [x, y, z]` em fração do meio-tamanho do modelo (-1 a 1), ajustada por criatura em `creatures.js`. Ponto cinza pulsando = não lido; verde = lido. O card digita o texto letra a letra (tocar mostra tudo), a seta vai para o próximo ponto, tocar no fundo fecha. Criaturas sem modelo mostram "Modelo 3D em breve!".
  - **VOLTAR travado**: só leva ao painel depois que a criança abriu 2 bolinhas nesta visita (`MIN_POINTS_TO_LEAVE` em `config.js`; as bolinhas voltam a ficar cinza a cada visita). Antes disso o botão balança, toca o alerta "ping ping" e aparece no canto superior esquerdo o aviso "Ei, curioso!" (`WoodNotice`, na madeira do card de curiosidade, textos em `creature.backLocked`), que diz quantas faltam, deixa os toques passarem e some em 6 s (`BACK_NOTICE_MS`) ou quando as bolinhas forem lidas.

### Pendências

- **Textos de curiosidade**: o ponto da **cabeça** de cada criatura já tem "Tamanho e fósseis" (altura/comprimento, peso e cidade onde fósseis foram achados no Brasil), pesquisados em fontes públicas em 12/12/2026 a pedido do dono; **o museu precisa revisar** (as estimativas variam entre fontes). Atenção: a Titanoboa só tem fósseis na Colômbia; a ave-do-terror do texto é a brasileira (*Paraphysornis*, Tremembé/SP), não a do modelo (*Patagornis*, Argentina); o registro do tatu em Santa Vitória do Palmar (RS) veio de fonte fraca. O ponto do **corpo** tem "Como vivia" (um comportamento conhecido por estudos de fósseis: caça, briga, alimentação), também a revisar. O ponto da **cauda** tem "Descoberta recente" (aprovado pelo dono em 14/12/2026): só tigre (fósseis em Castelo/ES, 2024) e purussauro (mordida de ~7 t, Aureliano 2015) são pesquisas brasileiras sobre o próprio animal; o tatu fala de um parente (nova espécie de gliptodonte, UFPE 2026), a preguiça de outra espécie (pingentes de *Glossotherium*, MT 2023), a ave-do-terror de um osso achado no Uruguai (Alvarenga) e a Titanoboa de uma pesquisa estrangeira (2024). O texto de exemplo (`curiosity.placeholderText`) só aparece se um ponto ficar sem texto. **Todo texto começa pelo nome da criatura** (`creatures.<id>.subject`, ex.: "O tigre-dente-de-sabre"), com o nome científico entre parênteses no da cabeça. Textos entram em `creatures.<id>.curiosities.<head|body|tail>` com `title` e `text`.
- **Modelos de origem incerta** (no jogo desde 12/12/2026, escolhidos pelo dono):
  - Purussauro (`purussaurus.glb`): "Purussaurus (need texture)", autor **Wenac**, CC BY — https://sketchfab.com/3d-models/purussaurus-need-texture-73344fc577774be6b8f6ee8d6dcd951c. O mesmo autor fez outra versão a partir do Deinosuchus do jogo ARK.
  - Tatu antigo (`doedicurus.glb`): "Dinoraul's Doedicurus", autor SammyTheCitipati, CC BY — https://sketchfab.com/3d-models/dinorauls-doedicurus-85a2cd9874534d63be6fe6c04ad3df4a. Parece republicação de modelos do artista "Dino Raul" (Raul Lunia).
  - Trocar pelos modelos do museu se ele mandar algum. Alternativa segura para o Purussauro: o jacaré-açu escaneado do Museu Darwin, CC0 — https://sketchfab.com/3d-models/black-caiman-fe345a7b30a7452b976fd1f43262dbea.
  - Fora isso, não usar modelos tirados de jogos (ARK, Jurassic World, Turok etc.), mesmo com licença "CC BY" no site.
- **Licença NC**: o tigre (CC BY-NC-SA) e a Titanoboa (CC BY-NC) são "não comercial"; falta o museu confirmar que o uso serve. A ave-do-terror é CC BY (livre com crédito).
- **Tempos do timer** (30 s / 5 s) a confirmar com o museu (o fluxograma fala em 1 min).
- **Modal de inatividade**: montado com a placa do modal de idioma; o Figma tem um componente "Modal" próprio e um "Confirm Button" (SIM) ainda não usados.
- **Texto dentro de imagem**: o subtítulo da tela inicial e a placa "GRRR!" são imagens em português. Nos outros idiomas o subtítulo vira texto e a placa usa `panel-title-sign-blank.png` (cópia sem texto feita no código, com a madeira lisa no meio) com o texto por cima. Se o Figma tiver a placa sem texto, trocar por ela.
- **Inglês, espanhol e mandarim**: textos traduzidos pelo Claude em 14 e 15/12/2026; os de curiosidade precisam da mesma revisão do museu. O card de curiosidade cabe cerca de 6 linhas: alguns textos em espanhol foram encurtados para caber. Nomes científicos ficam em latim e nomes de cidades brasileiras ficam como são, entre parênteses no mandarim. A Belanosima não tem letras chinesas: elas vêm da fonte chinesa do sistema (`--font-display` em `index.css`); o totem do museu é **Windows** (confirmado pelo dono em 15/12/2026), que já traz a Microsoft YaHei; num sistema sem fonte chinesa (ex.: Linux sem Noto CJK) apareceriam quadradinhos. Títulos longos encolhem sozinhos (placa do painel: `getSignFontSize`; parabéns: `--long`).
- **Peso**: `fossil-background.png` (3,8 MB) e o bundle JS (> 1 MB) precisam ser comprimidos. Os modelos já foram.
- **Licenças**: o fundo de selva tem copyright Freepik nos metadados; a fonte "Berlin Sans FB" do Figma é paga e foi trocada pela Belanosima.
- **Artes reveladas** foram exportadas em 1x (113 px); se ficarem borradas em telas grandes, reexportar em 2x com os mesmos nomes.

## Design (Figma)

Arquivo: https://www.figma.com/design/RHioi52YxvsZjw3Wf1Wimu/Projeto-Museu-Emilio-Goeldi
- Página **PROTÓTIPO - ALTA FIDELIDADE**: as telas. O frame `COMPONENTS` reúne os componentes reutilizáveis.
- Página **FLUXOGRAMA**: o fluxo do usuário, com regras e anotações.

Ao implementar uma tela, consulte o Figma pelo MCP (`get_design_context` / `get_screenshot`) em vez de adivinhar o layout.

**Limite do MCP:** a conta é do plano **Starter**, que bloqueia o MCP depois de poucas leituras (aconteceu após ~10 chamadas). Economize: leia o **frame inteiro da tela** de uma vez (traz layout e URLs dos assets), não componente por componente, e baixe os assets logo (as URLs expiram em 7 dias). Se o Figma bloquear, não adivinhe a arte: peça ao dono para exportar as imagens (PNG 2x, sem texto dentro) para `src/assets/images/`.

### Estilo visual

Selva amazônica escura (fundos verde-escuros com folhagem), placas de **madeira** laranja/vermelho-terroso com parafusos dourados para painéis, botões e modais, título "BEASTS" em 3D laranja/amarelo, fonte arredondada e pesada. Os modais aparecem com o fundo desfocado (blur). Os logos institucionais (Museu Goeldi + Governo Federal) aparecem nas telas iniciais.

### Fluxo das telas

1. **Carregamento**: fundo de fósseis, logo BEASTS e barra de progresso de 0 a 100% (carregar os modelos 3D aqui).
2. **Tela inicial**: fundo de selva, logo com subtítulo e botão **INICIAR**. No canto, um botão de engrenagem abre o **modal de idioma** (a mesma engrenagem aparece na tela "Toque para começar" do carregamento) (seletor com bandeira, padrão "Português").
3. **Tela principal (painel de criaturas)**: placa "GRRR! TOQUE E REVELE A FERA!" com uma grade de **silhuetas**.
   - Desbloqueio sequencial: a 1ª criatura começa liberada e as outras têm cadeado. Ver uma criatura libera a seguinte.
   - A imagem da criatura fica oculta (silhueta) até o usuário ver o modelo 3D dela.
   - Pode haver um "modo destaque" que escurece a tela e ilumina só o próximo card disponível.
   - Troféu no canto superior direito: começa apagado e brilha quando todas as criaturas forem desbloqueadas.
   - **Timer de inatividade** no canto superior esquerdo: depois de 30 s sem interação aparece o modal "Ei, tem alguém aí?", com contagem regressiva e botão **SIM**. Se ninguém responder, o progresso (desbloqueios e conquistas) é zerado e o jogo volta para a tela inicial. O fluxograma fala em contagem de 1 min; o protótipo mostra "O jogo resetará em 5...". Implementado com 30 s + 5 s (em `src/game/config.js`), ainda a confirmar com o time.
4. **Tela do animal**: modelo 3D da criatura sobre o fundo da selva e botão **VOLTAR** (placa de madeira) para o painel.
   - O usuário pode girar e dar zoom no modelo.
   - **Pontos de curiosidade**: bolinhas que pulsam presas ao modelo, que acompanham a rotação e o zoom. Tocar numa delas abre um **card de curiosidade** (título + texto, ex.: "Ancestralidade"), com efeito de máquina de escrever e seta para avançar.
   - Depois do primeiro fato aparecem mais pontos, cada um sobre uma parte do corpo (presas, boca, garras). No fluxograma isso está marcado como *opcional*.
5. **Parabéns**: quando todas as criaturas forem vistas, aparece o modal "PARABÉNS!" com troféu e botão **COLETAR**, e o jogo volta ao início.

### Criaturas previstas no painel

Tigre-dente-de-sabre (Smilodon), tatu antigo (Doedicurus/gliptodonte), Purussauro (*Purussaurus brasiliensis*, jacaré gigante da Amazônia; no código, id `purussaurus`), ave-do-terror, preguiça-gigante (Megatherium) e Titanoboa: 6 no protótipo (o fluxograma mostra 7). Todas as 6 já têm modelo 3D (tatu e Purussauro com origem incerta; ver "Pendências"). Os textos de curiosidade devem ser revisados pelo museu: não invente fatos científicos, use textos de exemplo marcados como tal.

Erros de digitação no Figma, que não devem ir para o código: "INCIAR" → **INICIAR**; "BEATS game" → **BEASTS**; "ldioma" → **Idioma**.

## Testar no navegador

- Suba o servidor no WSL (`npm run dev`) e abra http://localhost:5173. Se a porta 5173 já estiver em uso, há um servidor antigo rodando: use-o (ele recarrega o código sozinho) ou pare com `pkill -f vite`.
- Para sair da tela do animal num teste, abra 2 bolinhas antes de clicar em VOLTAR.
- Cliques feitos por script (`element.click()`) **não** contam como toque para o timer de inatividade; testes longos por script fazem o modal "Ei, tem alguém aí?" aparecer.
- Com o painel do navegador oculto, as capturas de tela saem desatualizadas, os timers da página ficam lentos e as **animações CSS ficam paradas** (as telas parecem com opacidade 0): mostre o painel antes de testar transições.
- O Vite às vezes não percebe arquivos editados pelo caminho do Windows (`\\wsl.localhost\...`) e continua servindo a versão antiga: rode `touch <arquivo>` dentro do WSL para ele recarregar.

## Cuidados

- **Peso dos modelos**: sempre comprima antes de colocar em `public/models/` (ver comando acima), pré-carregue com `useGLTF.preload` durante a tela de carregamento e evite carregar todos de uma vez fora dela.
- **Cada modelo novo** precisa, em `creatures.js`: `modelUrl`; `modelRotation` se vier deitado ou de costas (padrão: cabeça para a esquerda, como a preguiça); `modelPoseTime` se tiver animação (congela numa pose); `modelPaint` (`{ top, flank, belly, eye, teeth, tongue }`) se vier sem textura; `modelBrightness` (multiplica as luzes, ex.: 2.2 no tatu) se ficar escuro; `curiosityPoints` ajustados olhando a tela; e `modelCredit` com autor e licença, mostrado no canto da tela do animal.
- O jogo precisa funcionar **offline no totem**, então não dependa de CDNs nem de recursos externos em tempo de execução.
- Estado do jogo (desbloqueios, troféu, idioma) num só lugar, que o reset por inatividade consiga zerar de uma vez.

## Git

**Regra: o Claude NÃO faz commits nem push neste projeto.** Quem faz é o dono do projeto. Ao terminar uma mudança, o Claude:
1. mostra o que mudou (`git status` / `git diff --stat`);
2. sugere os comandos prontos, com os arquivos certos e a mensagem no padrão abaixo, um commit por assunto:
   ```bash
   git add src/components/CreatureGrid.jsx src/App.jsx
   git commit -m "feat(grid): add locked creature silhouettes"
   ```

Padrão de mensagem: [Conventional Commits](https://www.conventionalcommits.org/), em inglês, no imperativo e com até ~72 caracteres:
- `feat(escopo): ...` para funcionalidade nova; `fix(escopo): ...` para correção de bug
- `style`: só visual/CSS; `refactor`: reorganização sem mudar comportamento
- `docs`: README e CLAUDE.md; `chore`: dependências e configuração; `perf`: desempenho (ex.: comprimir modelos)
- Escopos sugeridos: `start`, `loading`, `grid`, `creature`, `curiosity`, `idle-timer`, `trophy`, `i18n`, `models`, `claude`
- Sem espaço antes dos dois-pontos (`feat:` e não `feat :`) e sem nome de arquivo no lugar do escopo (`feat(grid):` e não `feat: (App.jsx)`).

Remoto: `origin` → `git@github.com:IsraelPina32/projeto-museu-emilio.git` (branch `main`). Em 10/12/2026 o histórico foi reescrito para remover três `.glb` corrompidos (doedicurus, smilodon, terror_bird). Clones feitos antes dessa data são incompatíveis.
