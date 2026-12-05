<div class="pagebreak"></div>

# 9. Bíblia do personagem: Muse 3D

## 9.1 Fonte e fidelidade

O modelo 3D DEVE ser produzido a partir dos assets-mestre do personagem Muse fornecidos pela Meta (modelo de render, turnaround, guia de expressões). Na ausência de turnaround oficial, a referência é a imagem OG (`og-image.jpg`) e os renders publicitários. **Qualquer desvio de silhueta, cor ou proporção exige aprovação de Brand.**

## 9.2 Anatomia e proporções

| Parte | Especificação |
|---|---|
| Altura total | 1,00 unidade de mundo (referência de escala para todo o cenário) |
| Silhueta | Gota/"batata": base mais larga (0,62 u), topo arredondado (0,48 u), sem pescoço visível |
| Rosto | Plano levemente convexo, oval, ocupando ~38% da altura frontal da cabeça; acabamento liso (sem pelo), cor pêssego |
| Olhos | Dois pontos pretos brilhantes, distância entre olhos ≈ 2,2× o diâmetro do olho, com highlight especular |
| Bochechas | Blush rosado difuso (textura com gradiente radial) |
| Boca | Linha curva simples; blendshapes para variações |
| Braços | Curtos, roliços, sem dedos individuais (mão em "luva" com polegar sugerido) |
| Pernas | Implícitas sob o pelo; pés curtos em forma de feijão aparecem ao andar |
| Fones | Headphone preto fosco, aro com acolchoado, conchas grandes; acessório separado (pode ser removido/animado) |

## 9.3 Paleta do personagem

| Elemento | Hex (sRGB) | Observação |
|---|---|---|
| Pelo base | `#E6D3BC` | Bege quente |
| Pelo pontas | `#F3E7D8` | Mais claro, retroiluminação |
| Pelo raiz/sombra | `#B89F84` | Oclusão |
| Rosto | `#F7DCC6` | Pêssego |
| Blush | `#F2A49B` a 55% | Difuso |
| Olhos | `#141414` | Com highlight `#FFFFFF` |
| Fones | `#1E1E20` | Fosco, rugosidade 0,7 |
| Brilho do fone (estado "ouvindo") | `#0082FB` | Emissivo, intensidade 0→1,2 |

## 9.4 Geometria, LODs e texturas

| LOD | Triângulos | Uso |
|---|---|---|
| LOD0 | ≤ 28.000 (corpo 18k, rosto 3k, fones 7k) | Desktop tier alto, closes |
| LOD1 | ≤ 12.000 | Desktop médio, mobile alto |
| LOD2 | ≤ 4.000 | Mobile médio, planos abertos |
| Impostor | Sprite sheet 8 direções × 24 frames | Tier baixo / fallback sem WebGL2 |

**Texturas (KTX2 / Basis Universal):**
- Albedo do corpo 2048² (ETC1S), normal 2048² (UASTC), máscara de pelo (comprimento/densidade/direção) 1024² (UASTC), rosto 1024² com expressões em atlas.
- Orçamento total do personagem: **≤ 2,2 MB** transferidos no tier alto; ≤ 900 KB no tier médio.
- Compressão de malha: **Meshopt** (preferido, decodificação rápida) com quantização de atributos.

## 9.5 Técnica de pelo (fur)

O pelo é a assinatura tátil do Muse e o maior risco de performance. Estratégia em três níveis:

| Tier | Técnica | Parâmetros |
|---|---|---|
| Alto | **Shell texturing** instanciado: N cascas da malha deslocadas ao longo da normal, com máscara de ruído para os fios; *fins* nas silhuetas opcionais | 24 cascas, comprimento 0,035 u, gravidade + vento por uniforms |
| Médio | Shell texturing reduzido | 10 cascas, sem fins |
| Baixo | Material "pelúcia" sem cascas: normal map de fios + sheen (BRDF de tecido) + rim light | 0 cascas |

**Dinâmica do pelo:** um uniform `uFurWind` (vec3) é alimentado pela velocidade do scroll (`v_scroll` suavizado), produzindo "vento" ao correr; `uFurGravity` mantém a queda natural; inércia secundária por um *spring* (k = 120, c = 14) aplicado ao vetor de deslocamento das cascas, para que o pelo "atrase" ao parar.

## 9.6 Locomoção sincronizada ao scroll (requisito central)

O Muse DEVE andar **sem deslizar os pés** (*foot sliding*). O tempo da animação de caminhada é derivado da distância percorrida, nunca do relógio.

**Definições**
- `L` = comprimento do passo do ciclo de caminhada (distância que a raiz avança em um ciclo completo de 2 passos), medido na animação: ex. `L_walk = 0,62 u`, `L_jog = 0,95 u`, `L_run = 1,40 u`.
- `T` = duração do clipe do ciclo (ex. `T_walk = 1,0 s`).
- `s(p)` = posição do Muse ao longo da curva do caminho (em unidades de mundo), função do progresso.

**Fórmula**

$$
t_{clip} = \left(\frac{s(p)}{L} \bmod 1\right) \cdot T
$$

A cada frame: `s` é interpolado com amortecimento crítico (`s_vis += (s_target − s_vis) · (1 − e^{−λ·dt})`, λ = 10) para suavizar rodas de mouse com degraus. A velocidade visual `v = Δs_vis / dt` escolhe a marcha:

| v (u/s) | Estado | Blend |
|---|---|---|
| < 0,05 | `idle_stand` (após 400 ms) | crossfade 250 ms |
| 0,05–1,2 | `walk` | blend 1D walk↔jog por v |
| 1,2–2,6 | `jog` | blend jog↔run |
| > 2,6 | `run` + segurar fone (layer aditivo nos braços) | — |
| v < 0 (scroll para cima) | `walk_backwards` (*moonwalk*) espelhando a marcha | mesmo cálculo com `|v|` |

**Orientação:** o yaw do Muse segue a tangente da curva no ponto `s`, com amortecimento (λ = 6). Nas curvas (transições entre estações), um *lean* de até 8° para dentro da curva.

**Ações em estação:** entre faixas definidas no timeline (seção 10.4), a locomoção é substituída por clipes de ação **scrubbed**: `t_clip = remap(p, p_in, p_out, 0, T_action)`. Transição locomoção↔ação por *crossfade* de 0,08 em p.

## 9.7 Sistema de comportamento (máquina de estados)

```mermaid
stateDiagram-v2
  [*] --> Waking
  Waking --> Idle
  Idle --> Locomotion: scroll velocity > threshold
  Locomotion --> Idle: velocity ~ 0 for 400ms
  Locomotion --> StationAction: p enters action range
  StationAction --> Locomotion: p leaves action range
  Idle --> Sitting: no input for 8s
  Sitting --> Locomotion: scroll
  Idle --> Reacting: hover CTA / goal submitted / approve
  Reacting --> Idle: clip ends
  StationAction --> Gate: p reaches 0.49
  Gate --> Locomotion: approve / decline / auto-open
  Locomotion --> Arrived: p > 0.97
  Arrived --> Sleeping: idle 5s at footer
```

**Camadas de animação (AnimationMixer com pesos):**
1. Base: locomoção / ação / idle.
2. Aditiva de respiração (sempre ativa, peso 1).
3. Aditiva de olhar (*look-at* por IK na cabeça + olhos; cursor no desktop, pontos de interesse definidos por estação no mobile).
4. Override de braços (gestos: apontar, acenar, segurar fone).
5. Rosto: blendshapes/atlas de expressões, controlado por um sub-sistema de emoção.

## 9.8 Lista de animações (entregáveis do animador)

| ID | Tipo | Duração | Loop | Notas |
|---|---|---|---|---|
| `wake_up` | Gatilho | 1,6 s | Não | Abre olhos, ajeita fone |
| `idle_stand` | Base | 3,2 s | Sim | Respiração, peso alternando |
| `idle_fidget_01..03` | Base | 2–3 s | Não | Coçar o fone, olhar em volta, balançar |
| `walk` / `jog` / `run` | Locomoção | 1,0 / 0,7 / 0,5 s | Sim | Root motion extraído; L medido |
| `walk_backwards` | Locomoção | 1,1 s | Sim | Moonwalk charmoso |
| `turn_l90` / `turn_r90` | Transição | 0,5 s | Não | Curvas fechadas |
| `hop` | Scrubbed | 0,9 s | Não | Pulos dos balões |
| `sit_down` / `stand_up` | Transição | 0,8 s | Não | Cadeira e pedra |
| `type_loop` | Base | 2,0 s | Sim | Digitando no laptop |
| `gesture_point` | Override braço | 0,8 s | Não | Aponta CTA |
| `gesture_offer` | Override | 1,0 s | Não | "Fique à vontade" |
| `wave` | Override | 1,2 s | Não | Aceno |
| `hold_card` | Pose | 0,6 s + hold | Não | Segura card de aprovação |
| `celebrate_small` / `celebrate_big` | Gatilho | 0,9 / 1,2 s | Não | Pulinho / pulo + braços |
| `act_mail` `act_travel` `act_shop` `act_money` `act_calendar` `act_fitness` | Scrubbed | 2,0–3,5 s | Não | Estação 2 |
| `fold_origami` | Scrubbed | 2,4 s | Não | Estação 7 |
| `build_tool` | Scrubbed | 3,0 s | Não | Estação 8 |
| `sleep_loop` | Base | 4,0 s | Sim | Rodapé |
| `hold_headphones` | Aditiva | — | Sim | Durante `run` |

## 9.9 Expressões faciais

Atlas 4×4 de expressões (textura do rosto) ou blendshapes equivalentes: `neutral`, `smile`, `smile_big`, `blink`, `focused`, `curious` (cabeça inclinada + olhos maiores), `surprised`, `proud`, `sleepy`, `talk_a`, `talk_o`, `wink`. Piscar automático: intervalo aleatório 2,5–6 s, 10% de chance de piscar duplo.

## 9.10 Regras de comportamento do personagem

- O Muse NUNCA cobre um CTA, campo de formulário ou texto em leitura (zona de exclusão: retângulos de L1 marcados com `data-muse-avoid` são projetados no mundo; a câmera ajusta o enquadramento lateral para manter o Muse fora deles).
- O Muse NUNCA olha para o cursor por mais de 6 s seguidos (evita sensação de vigilância): após 6 s, desvia o olhar 1,5 s.
- Gestos de conversão (`gesture_point`) no máximo 1× por CTA por sessão.
- Em abas inativas (`visibilitychange`), a renderização pausa totalmente.

<div class="pagebreak"></div>

# 10. Sistema de scroll diagonal

## 10.1 Princípio

O documento rola **verticalmente e nativamente**. Nenhum `wheel` é interceptado com `preventDefault`. A diagonal é uma **projeção** do progresso em duas dimensões:

- **Mundo (L0):** a câmera percorre uma curva 3D (spline Catmull-Rom centrípeta) cuja projeção na tela é predominantemente diagonal (de cima-esquerda para baixo-direita).
- **Conteúdo (L1):** cada estação é um `<section>` normal no fluxo, mas seus blocos de conteúdo recebem um deslocamento horizontal proporcional ao progresso local, produzindo a leitura diagonal.

## 10.2 Matemática da diagonal no DOM

Seja `θ` o ângulo da diagonal (desktop: 24°; tablet: 18°; mobile: 10°). Para um bloco com progresso local `q ∈ [0,1]` (0 quando o topo do bloco entra pela base da viewport, 1 quando sai pelo topo):

$$
x(q) = (q - 0{,}5) \cdot H_{vp} \cdot \tan\theta \cdot k
$$

onde `H_vp` é a altura da viewport e `k ∈ [0,1]` um fator de intensidade por bloco (títulos: 1,0; textos longos: 0,35; formulários: **0** — formulários nunca se movem lateralmente). O bloco desliza da esquerda para a direita enquanto sobe, desenhando a diagonal junto com o mundo.

**Implementação preferencial: CSS Scroll-Driven Animations** (sem JS no thread principal):

```css
@supports (animation-timeline: view()) {
  .diag {
    animation: diag-shift linear both;
    animation-timeline: view();
    animation-range: entry 0% exit 100%;
  }
  @keyframes diag-shift {
    from { translate: calc(-0.5 * var(--diag-k) * 100svh * var(--tan-theta)) 0; }
    to   { translate: calc( 0.5 * var(--diag-k) * 100svh * var(--tan-theta)) 0; }
  }
}
:root { --tan-theta: 0.4452; } /* tan 24° */
@media (max-width: 767px) { :root { --tan-theta: 0.1763; } } /* tan 10° */
@media (prefers-reduced-motion: reduce) { .diag { animation: none; } }
```

**Fallback** (navegadores sem `animation-timeline`): um único `IntersectionObserver` + leitura de `scrollY` num `requestAnimationFrame` compartilhado (o mesmo loop do WebGL), escrevendo `translate` via `style.setProperty('--q', q)`. Nunca usar propriedades que disparem layout (`left`, `margin`); somente `translate`/`transform`.

**Overflow horizontal:** `html, body { overflow-x: clip; }` para impedir barra horizontal; blocos com `k > 0` têm largura máxima calculada para nunca sair da área segura (`max-inline-size: calc(100% - 2 * var(--diag-max-shift))`).

## 10.3 Fonte única de progresso

```ts
// scroll/progress.ts
export const progress = {
  p: 0,          // 0..1 página inteira
  pVis: 0,       // amortecido para o mundo
  v: 0,          // velocidade (p/s)
  station: 0,
};

function onFrame(dt: number) {
  const max = document.documentElement.scrollHeight - innerHeight;
  const target = max > 0 ? scrollY / max : 0;
  const prev = progress.pVis;
  progress.p = target;
  progress.pVis += (target - progress.pVis) * (1 - Math.exp(-10 * dt));
  progress.v = (progress.pVis - prev) / dt;
  progress.station = stationAt(progress.pVis);
}
```

- Leitura de `scrollY` uma vez por frame; nenhum listener de `scroll` com trabalho pesado.
- **Não usar bibliotecas de smooth scroll que substituem o scroll nativo** (ex.: transformar o documento em um contêiner traduzido). Se usado Lenis, DEVE ser no modo que mantém o scroll nativo e DEVE ser desligado com reduced motion e em dispositivos touch. Recomendação: **não usar** e confiar no amortecimento apenas da camada 3D.

## 10.4 Timeline declarativa (contrato entre design, 3D e engenharia)

Toda a coreografia vive num arquivo de dados versionado, editável por motion designers (opcionalmente via Theatre.js Studio em ambiente de desenvolvimento):

```json
{
  "version": 1,
  "path": { "type": "catmullrom", "tension": 0.5, "points": [[0,0,0],[6,0,-4],[14,0.5,-9],[22,0,-15]] },
  "stations": [
    { "id": "hero", "p": [0.000, 0.070], "light": "dawn",
      "camera": { "pitch": 28, "yaw": -32, "zoom": 1.0 },
      "muse": [{ "clip": "idle_stand", "mode": "loop" }] },
    { "id": "life", "p": [0.070, 0.260], "light": "morning",
      "camera": { "pitch": 30, "yaw": -30, "zoom": 1.1 },
      "muse": [
        { "clip": "act_mail", "mode": "scrub", "p": [0.085, 0.105] },
        { "clip": "act_travel", "mode": "scrub", "p": [0.115, 0.140] }
      ] },
    { "id": "gate", "p": [0.450, 0.560], "light": "late_afternoon",
      "gate": { "stopAt": 0.49, "autoOpenAfterVh": 40 } }
  ]
}
```

Regras de validação (script em CI): faixas não sobrepostas por camada, `p` monotônico, todos os clipes existem no GLB, todas as estações têm âncora HTML correspondente.

## 10.5 Transição de tema por scroll

As cores da UI são CSS custom properties registradas com `@property` (tipo `<color>`), permitindo interpolação suave:

```css
@property --surface { syntax: '<color>'; inherits: true; initial-value: #FCFCFC; }
@property --ink     { syntax: '<color>'; inherits: true; initial-value: #17171A; }
body { background: var(--surface); color: var(--ink); }
```

A variável `--night` (0→1) é calculada a partir de `p` (0 até p = 0,56; rampa até 1 em p = 0,64; volta a 0 entre p = 0,92 e 0,96), e as cores são `color-mix(in oklch, var(--day-x), var(--night-x) calc(var(--night) * 100%))`. O `meta theme-color` é atualizado em degraus (dia/noite) para a barra do navegador móvel.

## 10.6 Mobile

- θ = 10° (diagonal suave, evita cortar conteúdo nas laterais estreitas).
- O mundo 3D ocupa a metade superior da viewport em estações com texto longo (canvas `100svh`, mas a câmera desloca o ponto focal para cima: `viewOffset`).
- Alturas de estação reduzidas ~17%. Ações mais curtas.
- Gestos: nenhum gesto customizado; somente toque e scroll nativos. O look-at segue pontos de interesse, não o toque.
- Barra de endereço dinâmica: usar `svh`/`dvh` corretamente; o canvas usa `100lvh` para evitar redimensionamentos (resize do canvas apenas quando a largura muda).

## 10.7 Âncoras e navegação

- Cada estação tem `id` (`#vida`, `#vm-segura`, `#comunicacao`, `#controle`, `#confianca`, `#proatividade`, `#apps`, `#saiba-mais`, `#comecar`).
- Navegar para uma âncora posiciona o scroll nativamente; o mundo **teleporta** com um *crossfade* de 300 ms (não percorre o caminho inteiro), e o Muse aparece já na estação.
- `scroll-margin-top` igual à altura da navegação fixa.
- Restauração de scroll (voltar do navegador) reconstrói o estado do mundo a partir de `p` sem animação.

## 10.8 Modo reduzido (reduced motion / Save-Data / sem WebGL)

| Gatilho | Comportamento |
|---|---|
| `prefers-reduced-motion: reduce` | Sem diagonal no DOM, sem câmera em movimento. Cada estação mostra uma **ilustração estática** (render do diorama, AVIF) ao lado do texto. O Muse aparece em poses estáticas. Todas as demos viram sequências de imagens com legenda |
| `Save-Data` ou conexão `2g`/`slow-2g` | Igual ao acima, imagens em qualidade reduzida |
| Sem WebGL2 / falha de contexto | Igual ao acima, com sprite do Muse (impostor) opcional |
| Toggle manual "Reduzir movimento" (na navegação) | Usuário pode alternar a qualquer momento; preferência salva em `localStorage` |

<div class="pagebreak"></div>

# 11. Direção de arte do mundo 3D

## 11.1 Linguagem visual

"**Diorama de estúdio**": miniaturas táteis, materiais macios (feltro, papel, pelúcia, cerâmica fosca, vidro jateado), luz natural cinematográfica, profundidade de campo sutil. Referências de sensação: fotografia de produto em estúdio, *claymation* polido, brinquedo de designer. Tudo deve parecer **algo que dá vontade de tocar**, como o próprio Muse.

## 11.2 O caminho

- Faixa contínua com largura ≈ 1,4 u, material de **papel creme espesso** com bordas levemente irregulares (como recortado à mão), seguindo a curva-mestra.
- O traçado do caminho visto de cima reproduz o **gesto do logo M**: três "picos" ao longo da página (estações 2, 5 e 8 são os topos), reforçando a assinatura da marca para quem perceber.
- Pegadas: decals em `#B89F84` a 35%, instanciados (`InstancedMesh`), com acendimento emissivo azul nas ações registradas (estação 5).

## 11.3 Câmera

- **Projeção:** perspectiva com FOV baixo (18–22°) e distância grande, obtendo leitura quase isométrica com profundidade real. Nos closes (VM, portão), FOV sobe para 28° para intimidade.
- **Rig:** a câmera segue um *spline* próprio (paralelo ao caminho), com alvo (*look-at*) num segundo *spline* ligeiramente à frente do Muse (antecipação de 0,6 u).
- **Amortecimento:** posição λ = 6, alvo λ = 8.
- **Regras:** nunca girar mais de 25° de yaw por 100 vh de scroll (conforto vestibular); nenhum *roll* acima de 6° (o "+4° da gravidade diagonal" já conta); desligado em reduced motion.

## 11.4 Iluminação por fase do dia

| Fase | p | Céu / ambiente | Luz principal | Temperatura | Sombra |
|---|---|---|---|---|---|
| Amanhecer | 0,00–0,07 | Gradiente creme → pêssego | Sol baixo, lateral esquerda | 3.800 K | Longa, suave |
| Manhã | 0,07–0,26 | Creme claro | Sol alto-esquerda | 5.200 K | Média |
| Meio-dia | 0,26–0,36 | Branco quente | Zenital + bounce | 5.800 K | Curta |
| Tarde | 0,36–0,45 | Creme dourado | Sol direita | 4.600 K | Média |
| Fim de tarde | 0,45–0,56 | Pêssego → lavanda | Sol rasante | 3.400 K | Longa |
| Noite | 0,56–0,83 | `#17171A` → azul profundo `#0B1530` com estrelas | Luz da lua fria + luzes práticas (luminária, fones) | 7.500 K / 2.700 K práticas | Suave |
| Madrugada | 0,83–0,92 | Azul → violeta | Lua + luminária | — | Suave |
| Novo amanhecer | 0,92–1,00 | Volta ao creme | Sol baixo direita | 3.800 K | Longa |

**Técnica:** iluminação baseada em uma luz direcional com *shadow map* (2048² tier alto, 1024² médio, sombras de contato falsas/blob no baixo) + *environment map* pré-filtrado por fase (8 HDRIs pequenos, 256² RGBM/KTX2, interpolados). *Lightmaps* assados para os dioramas estáticos (tier médio e baixo usam somente o assado).

## 11.5 Materiais

| Material | Onde | Notas de shader |
|---|---|---|
| Papel espesso | Caminho, origami, bilhetes | Albedo creme, normal de fibra sutil, *subsurface* falso (wrap lighting) |
| Feltro/pelúcia | Muse, portão, almofadas | Sheen (Charlie), rugosidade alta |
| Cerâmica fosca | Vaso, porta-lápis, cofrinho | Rugosidade 0,6, especular baixo |
| Vidro jateado | Cubo VM, cascas | Transmissão simplificada: `MeshPhysicalMaterial` com `transmission` só no tier alto; médio/baixo usam fresnel + blur pré-renderizado do fundo |
| Plástico macio | Ícones gigantes | Igual aos renders oficiais: clearcoat leve |
| Luz/neon azul | Fios da oficina, pegadas acesas, rio de balões | Emissivo + bloom seletivo |

## 11.6 Pós-processamento (tier alto)

- Bloom seletivo (apenas emissivos), limiar alto.
- Profundidade de campo leve (bokeh) apenas em closes; desligado durante scroll rápido.
- *Color grading* por LUT por fase do dia.
- Grão de filme sutil (2%) para unificar com a fotografia da marca.
- Antialiasing: MSAA 4× (WebGL2) ou TAA leve (WebGPU) — FXAA no tier médio.
- **Tier médio:** apenas LUT + FXAA. **Tier baixo:** nada.

## 11.7 Áudio (opcional, desligado por padrão)

Botão "Som" na navegação. Paisagem sonora suave por fase do dia, passos fofos do Muse sincronizados à locomoção (tempo do ciclo), "pop" de papel no origami, "clique macio" no portão. Volume mestre −18 LUFS. Nunca autoplay; preferência lembrada.

<div class="pagebreak"></div>

# 12. Design system e tokens

## 12.1 Cores

| Token | Dia | Noite | Uso |
|---|---|---|---|
| `--surface` | `#FCFCFC` | `#17171A` | Fundo da página |
| `--surface-raised` | `#FFFFFF` | `#222226` | Cards |
| `--surface-glass` | `rgb(255 255 255 / .72)` + blur 20 px | `rgb(23 23 26 / .64)` + blur 20 px | Cards sobre o 3D |
| `--ink` | `#17171A` | `#F5F5F7` | Texto principal |
| `--ink-muted` | `#5B5B66` | `#A8A8B3` | Texto secundário (≥ 4,5:1 em ambos) |
| `--blue-400` | `#0082FB` | `#3D9BFF` | Links, foco |
| `--blue-500` | `#0064E0` | `#2B86FF` | Botão primário |
| `--blue-700` | `#0040DC` | `#0064E0` | Hover/pressed |
| `--cream-100` | `#F7F1E8` | — | Mundo |
| `--fur-300` | `#E6D3BC` | — | Personagem |
| `--orange-origami` | `#F2A93B` | `#F2A93B` | Proatividade, destaques pontuais |
| `--orange-chair` | `#E2672B` | — | Acento de cena |
| `--success` | `#1E9E5A` | `#3CCB7F` | "Concluído" |
| `--warning` | `#B26A00` | `#FFB547` | "Aguardando você" |

**Gradiente de marca:** `linear-gradient(225deg, #0040DC 0%, #0064E0 30%, #0082FB 75%)` — reservado ao logo, ao botão primário em hover e às pegadas acesas. **Nunca** como fundo de seção.

## 12.2 Tipografia [VALIDAR família]

| Token | Tamanho (desktop / mobile) | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| `display-xl` | `clamp(48px, 6.2vw, 104px)` / 44 px | 0,98 | 700 | −0,035em |
| `display-l` | `clamp(40px, 4.6vw, 76px)` / 36 px | 1,02 | 700 | −0,03em |
| `heading-m` | 32 / 26 px | 1,15 | 600 | −0,02em |
| `heading-s` | 22 / 20 px | 1,25 | 600 | −0,01em |
| `body-l` | 20 / 18 px | 1,5 | 400 | 0 |
| `body-m` | 17 / 16 px | 1,55 | 400 | 0 |
| `label` | 14 px | 1,3 | 600 | 0,01em |
| `mono-log` | 14 px (fonte mono do sistema) | 1,6 | 500 | 0 |

Fontes variáveis com `font-display: swap`, subset latin + latin-ext, `size-adjust` no fallback para CLS zero.

## 12.3 Espaçamento, grade e raios

- Escala de espaço (base 4): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Grade: 12 col desktop (margem 80, gutter 24), 8 col tablet (margem 40), 4 col mobile (margem 20).
- Raios: `--r-s 10px`, `--r-m 16px`, `--r-l 24px`, `--r-app 36%` (forma de ícone de app, usada nas portas e no passaporte), pílula `999px`.
- Sombras: `--shadow-soft: 0 8px 24px rgb(0 64 220 / .10), 0 2px 6px rgb(0 0 0 / .06)` (sombra azulada como a do ícone oficial).

## 12.4 Movimento (motion tokens)

| Token | Valor | Uso |
|---|---|---|
| `--dur-instant` | 120 ms | Hover, pressionar |
| `--dur-fast` | 200 ms | Toggles, chips |
| `--dur-base` | 320 ms | Cards, crossfades |
| `--dur-slow` | 600 ms | Entradas de seção |
| `--ease-out` | `cubic-bezier(.2,.8,.2,1)` | Entradas |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | Transições |
| `--spring-soft` | `linear()` gerado (massa 1, rigidez 170, amortecimento 26) | Botões, bandeira |
| `--spring-bouncy` | `linear()` (rigidez 260, amortecimento 18) | Celebrações |

## 12.5 Componentes de UI

| Componente | Descrição | Estados |
|---|---|---|
| `GoalInput` | Campo "Qual é a sua meta?" com placeholder rotativo e chips | vazio, digitando, enviado, bloqueado (termo ofensivo) |
| `AuthInlineForm` | Celular/e-mail + Continuar + "Cadastrar-se com sua Conta Meta" | padrão, foco, erro de validação, enviando, sem JS |
| `Passport` | Pílula flutuante inferior (mobile) / canto inferior direito (desktop): mini-avatar do Muse + "Comece com sua meta →" (ou "Continuar: {meta}") | oculto (hero visível), visível, expandido (abre `AuthInlineForm` em sheet), oculto (CTA final visível) |
| `StationHeading` | H2 + lead com diagonal | — |
| `TaskToast` | Notificação estilo app (ícone, texto, status) | concluído, aguardando você, aprovado por você, planejado |
| `ApprovalCard` | Card "Posso comprar?" | aguardando, aprovado, recusado, auto-aberto |
| `AuditLog` | `<ol>` com `<time>`, ação e status; pontilhado tipo recibo | — |
| `PermissionSwitch` | Ver / Fazer | off, ver, ver+fazer |
| `IdeaNote` | Bilhete de origami desdobrável | dobrado, desdobrando, aberto |
| `DoorCard` | Card em forma de ícone de app | repouso, hover (entreaberta), ativo |
| `StoreBadges` | App Store, Google Play, Mac, WhatsApp | — |
| `MotionToggle` | "Reduzir movimento" | on/off |
| `SoundToggle` | "Som" | on/off |
| `TopNav` | Logo Muse · âncoras (desktop) · Entrar · Começar | transparente, sólida (após hero), tema noite |
