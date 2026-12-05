<div class="pagebreak"></div>

# 13. Arquitetura de conversão

## 13.1 Princípios

1. **O caminho mais curto sempre existe.** Do primeiro pixel, 1 campo + 1 botão levam ao cadastro. A experiência é opcional; a conversão, não.
2. **A experiência aumenta a intenção, nunca a fricção.** Nenhuma cena exige interação para prosseguir.
3. **Intenção capturada é intenção entregue.** A meta digitada percorre a página e chega ao produto.
4. **CTA persistente sem ser invasivo.** O Passaporte aparece somente quando nenhum outro CTA está visível.

## 13.2 Funil

```mermaid
flowchart LR
  A["Sessão"] --> B["Engajou (scroll > 10% ou interação)"]
  B --> C["Meta capturada (opcional)"]
  B --> D["Clique em CTA (C1, C2, C4, C6)"]
  C --> D
  D --> E["Fluxo Conta Meta iniciado"]
  E --> F["Conta criada / login"]
  F --> G["Primeira meta enviada ao Muse"]
  G --> H["Primeira tarefa concluída (ativação)"]
```

## 13.3 Regras do Passaporte (CTA persistente)

| Condição | Estado |
|---|---|
| Formulário do hero visível (`IntersectionObserver` ≥ 20%) | Oculto |
| p > 0,07 e nenhum CTA principal visível | Visível (entra com `--spring-soft`) |
| Visitante digitou meta | Texto muda para "Continuar: {meta truncada em 24 chars}" |
| Card de aprovação na tela (estação 5) | Recolhe para ícone (evita competição) |
| CTA final visível | Oculto |
| Teclado virtual aberto (mobile) | Oculto |

Toque/clique abre um *sheet* (mobile) ou *popover* ancorado (desktop, Popover API nativa) com o `AuthInlineForm`. Esc fecha. O foco retorna ao Passaporte.

## 13.4 Handoff da meta para o produto

1. A meta é salva em `sessionStorage` com estrutura `{ text, source, route, ts }`.
2. No submit, o formulário inclui um campo oculto `goal_intent` (texto da meta, máx. 140 chars, sanitizado) e `goal_route`.
3. O backend da landing anexa esses dados ao parâmetro `state` (assinado) do fluxo de autenticação existente da Conta Meta [VALIDAR mecanismo com Identity].
4. Após o login, o onboarding do Muse lê `goal_intent` e **pré-preenche a primeira mensagem** no compositor (o usuário confirma o envio — nunca enviar automaticamente).
5. Se o usuário abandonar, a meta é descartada ao fim da sessão do navegador. Nenhum dado de meta é persistido no servidor sem conta criada.

## 13.5 Matriz de CTAs por dispositivo

| Contexto | CTA primário | CTA secundário |
|---|---|---|
| Desktop | Formulário inline → Conta Meta | QR para app/WhatsApp; "Baixar para Mac" |
| Android BR | Formulário inline | "Falar no WhatsApp" · Google Play |
| iOS BR | Formulário inline | "Falar no WhatsApp" · App Store |
| Usuário já logado (cookie de sessão Meta detectado pelo fluxo oficial) | "Abrir o Muse" | "Continuar: {meta}" |
| Visitante vindo de link de Muse para Empresas (`utm` ou referrer) | Formulário | Porta Empresas destacada na estação 9 |

## 13.6 Micro-otimizações de conversão

- Validação de celular com máscara brasileira `(DD) 9XXXX-XXXX` e aceitação de e-mail no mesmo campo (detecção automática), `inputmode` adaptado, `autocomplete="username"`.
- Botão "Continuar" com estado de carregamento e prevenção de duplo envio.
- Erros inline e acionáveis ("Confira o DDD — parece faltar um número").
- Prova social **somente** com dados reais e autorizados [VALIDAR]: ex. avaliação nas lojas, número de usuários. Nunca inventar.
- Texto de risco reduzido próximo ao CTA: "Você aprova tudo antes. Cancele quando quiser." [VALIDAR com Jurídico].

<div class="pagebreak"></div>

# 14. Copy deck completo (PT-BR)

> Base: copy oficial da landing PT-BR, corrigida (seção 2.4) e expandida para as cenas. Itens marcados com ★ são **novos**.

## 14.1 Navegação

- Logo: Muse (wordmark + M)
- Âncoras (desktop): Como funciona · Segurança · Empresas · Blog
- ★ Toggle: "Reduzir movimento" · "Som"
- Botões: "Entrar" · "Começar"

## 14.2 Hero

- ★ Eyebrow: Seu agente pessoal de IA, da Meta
- H1: Muse, a IA que resolve tudo para você
- Verbos: organiza seu e-mail · faz reservas · compra para você · economiza seu dinheiro · cuida da sua agenda · monta seus treinos
- ★ Label: Qual é a sua meta?
- ★ Placeholders: Economizar R$ 500 este mês… / Planejar o feriadão em Floripa… / Organizar minha caixa de entrada…
- ★ Chips: Economizar dinheiro · Planejar uma viagem · Organizar meu e-mail · Voltar a treinar
- Campo: Celular ou e-mail
- Botão: Continuar
- Link: Cadastrar-se com sua Conta Meta
- Legal: Você poderá receber notificações por SMS se usar seu número de celular. Saiba mais
- ★ Indicador: Role para acompanhar o Muse

## 14.3 Estação 2 — Vida

- H2: Criado para acompanhar toda a sua vida
- Lead: Dê ao Muse uma meta ou tarefa, e ele cuida do resto: economizar dinheiro, cuidar da saúde, fazer compras inteligentes e até fortalecer seus relacionamentos.
- ★ Cards: "Caixa de entrada em ordem" · "Viagem sem 12 abas abertas" · "O melhor preço, sem caçar" · "Dinheiro que para de vazar" · "Agenda que se resolve" · "Treino que cabe na rotina"
- ★ Toasts: (ver tabela 8.2)
- ★ Toast personalizado: Comecei: {meta}. Primeiro passo pronto.

## 14.4 Estação 3 — VM Segura

- H2: Cada usuário recebe seu próprio computador na nuvem para colaborar com seu Muse.
- Corpo: (ver 8.3)
- ★ Rótulos: Persistente · Isolada · Navegador completo · Você intervém quando quiser
- ★ Botão: Assumir o controle
- ★ Balão do Muse: Fique à vontade. / Anotado. Continuo daqui?
- ★ Botão de retorno: Continuar

## 14.5 Estação 4 — Comunicação

- H2: Desenvolvido com base na forma como você já se comunica
- Corpo: (ver 8.4)
- ★ Mensagens de exemplo: (ver tabela 8.4)
- ★ CTA: Falar com o Muse no WhatsApp / Aponte a câmera para falar no WhatsApp

## 14.6 Estação 5 — Controle

- H2: Mantenha o controle das ações do seu agente
- Corpo: (ver 8.5)
- ★ Card: Posso comprar? · Tênis de corrida azul · Tam. 40 · R$ 389,90 · Melhor preço entre 4 lojas · [Aprovar] [Agora não]
- ★ Após aprovar: Pronto. E ficou registrado.
- ★ Após recusar: Tudo bem! Guardei para depois.
- ★ Auto-abertura: Vou esperar sua resposta no app.
- ★ Título do log: Cada passo, registrado.
- ★ CTA: Gostou de estar no controle? Crie seu Muse →

## 14.7 Estação 6 — Confiança

- H2: Um agente em quem você pode confiar, com opções que você controla
- Corpo: (ver 8.6)
- ★ Camadas: VM dedicada e isolada · Permissões que você define · Aprovação antes de agir · Registro de tudo · Proteções da Meta
- Link: Veja como o Muse protege você

## 14.8 Estação 7 — Proatividade

- H2: Ajuda proativamente com suas metas e sugere ideias
- Corpo: (ver 8.7)
- ★ Ideias: (ver 8.7)
- ★ Template personalizado: Sobre "{meta}": encontrei um jeito de chegar lá mais rápido. Quer ver?

## 14.9 Estação 8 — Apps e ferramentas

- H2: Conecta-se aos seus apps e cria as próprias ferramentas
- Corpo: (ver 8.8)
- ★ Switches: Ver · Fazer · (aria) Permitir que o Muse veja seu {app} / Permitir que o Muse aja no seu {app}
- ★ Aviso: Demonstração — no app, você configura isso com segurança.
- ★ Cartão: Nova ferramenta: Rastreador de Pix do condomínio · criada pelo Muse em 4 s

## 14.10 Estação 9 — Saiba mais

- H2: Saiba mais sobre o Muse
- Sub: Explore as escolhas por trás do Muse e como ele foi feito para merecer sua confiança.
- Portas: Aproveite ao máximo seu Muse · Como criamos o Muse · Muse para empresas
- Links: Como incorporamos segurança no Muse · Leia mais no blog do Muse

## 14.11 Estação 10 — Chegada

- ★ H2 (com meta): Sua meta já tem o primeiro passo.
- ★ Sub (com meta): "{meta}" — o Muse está pronto para continuar. É só entrar.
- H2 (sem meta): Quer testar o Muse?
- ★ Sub (sem meta): Dê a primeira meta. O Muse dá os passos.
- ★ Tela do laptop: Meta: {meta} · Passo 1 ✓

## 14.12 Rodapé

© Meta 2026 · Política de Privacidade · Política de Cookies · Termos · Idioma

## 14.13 Textos alternativos e descrições para leitor de tela (amostra)

| Contexto | Texto |
|---|---|
| Hero | Ilustração: o Muse, um personagem de pelúcia bege com fones de ouvido, se prepara para caminhar. |
| Estação 2 | Ilustração: o Muse passa por objetos gigantes — um envelope, um avião de papel, um carrinho, um cofrinho, um calendário e um tênis — resolvendo uma tarefa em cada um. |
| Estação 3 | Ilustração: o Muse trabalha num laptop dentro de um cubo de vidro que representa sua VM Segura. |
| Estação 5 | Ilustração: o Muse para diante de um portão e pede sua aprovação para uma compra. Atrás dele, pegadas marcam cada ação já registrada. |
| Estação 6 | Ilustração: cinco camadas translúcidas se fecham ao redor do cubo do Muse, à noite. |
| Estação 10 | Ilustração: o Muse chega ao topo do caminho ao amanhecer, senta-se com o laptop e acena. |

## 14.14 Notas de localização

- **EN:** manter a copy oficial em inglês ("Muse, AI that gets it done for you"); tagline ★ "You set the goal. Muse takes the steps."
- **ES (LatAm):** "Tú pones la meta. Muse da los pasos."
- Metas de exemplo e cenas (Pix, feriadão, Floripa) DEVEM ser localizadas por país via arquivo de conteúdo, não por código.
- Texto em texturas 3D (bandeira, laptop, placas) é gerado em runtime a partir das strings localizadas — **nenhum texto assado em textura**.

<div class="pagebreak"></div>

# 15. Arquitetura técnica

## 15.1 Stack

| Camada | Escolha | Justificativa |
|---|---|---|
| Framework | **Next.js (App Router)**, mesmo do site atual | Zero troca de infraestrutura; SSR/SSG; CSP com nonce já existente |
| Linguagem | TypeScript estrito | — |
| 3D | **three.js** + **React Three Fiber** + drei (seletivo) | Ecossistema React da Meta; componentes declarativos |
| Renderer | `WebGPURenderer` (three) com fallback automático WebGL2 | WebGPU onde disponível (desempenho de instâncias e shells); WebGL2 como base |
| Shaders | TSL (Three Shading Language) para compatibilidade WebGPU/WebGL | Um shader de pelo, dois backends |
| Animação DOM | **CSS Scroll-Driven Animations** + Web Animations API | Fora do thread principal |
| Coreografia | Timeline JSON própria (10.4); Theatre.js Studio só em dev (opcional) | Runtime leve, autoria visual |
| Estado | Zustand (stores mínimas) ou `useSyncExternalStore` com objeto mutável para o loop | Evita re-render React por frame |
| Física leve | Springs próprias (sem engine de física) | Peso zero |
| Assets | glTF 2.0 (GLB), Meshopt, KTX2, `gltf-transform` no pipeline | Padrão aberto |
| Hospedagem | Infra atual (Vercel / CDN Meta) | — |
| Testes | Vitest, Playwright, Lighthouse CI, axe-core, testes de regressão visual | Ver 21 |

## 15.2 Estrutura de pastas

```
app/
  (landing)/
    page.tsx                  # SSR: L1 + L2, poster do Muse
    layout.tsx
    opengraph-image.tsx
components/
  ui/                         # GoalInput, AuthInlineForm, Passport, ApprovalCard, AuditLog...
  stations/                   # Station01Hero.tsx ... Station10Arrival.tsx (HTML)
  world/                      # carregado via dynamic import, ssr:false
    WorldCanvas.tsx
    Path.tsx  Footprints.tsx  Lighting.tsx  Sky.tsx  PostFX.tsx
    muse/
      Muse.tsx  useLocomotion.ts  useLookAt.ts  behavior.machine.ts  furMaterial.ts
    dioramas/
      Life.tsx  VmCube.tsx  BubbleRiver.tsx  Gate.tsx  Shells.tsx  Origami.tsx  Workshop.tsx  Doors.tsx  Summit.tsx
lib/
  scroll/ progress.ts  stations.ts  diag.css
  timeline/ timeline.json  schema.ts  validate.ts
  tier/ detectTier.ts
  goal/ classify.ts  sanitize.ts  storage.ts
  analytics/ events.ts
  i18n/ pt-BR.json  en.json  es.json
public/
  models/ muse.lod0.glb muse.lod1.glb muse.lod2.glb world.*.glb
  textures/*.ktx2   env/*.ktx2   posters/*.avif   sprites/muse-impostor.ktx2
scripts/
  assets-pipeline.mjs  validate-timeline.mjs  budget-check.mjs
```

## 15.3 Estratégia de carregamento

| Fase | Quando | O que carrega | Tamanho alvo (gzip/br) |
|---|---|---|---|
| F0 — Crítico | Navegação | HTML SSR, CSS crítico inline, fonte variável (subset), poster AVIF do Muse | HTML+CSS ≤ 45 KB; fonte ≤ 60 KB; poster ≤ 60 KB |
| F1 — Interatividade | Após `DOMContentLoaded` | JS de UI (formulários, Passaporte, analytics) | ≤ 90 KB JS |
| F2 — Motor 3D | `requestIdleCallback` após LCP, se tier ≥ médio | three + R3F + world core | ≤ 230 KB JS |
| F3 — Muse + hero | Junto com F2 | `muse.lodX.glb`, texturas do Muse, env do amanhecer | ≤ 2,2 MB (alto) / 0,9 MB (médio) |
| F4 — Estações | Streaming por proximidade (estação atual + 1 à frente) | GLBs dos dioramas, envs | ≤ 600 KB por estação |

**Regras:**
- Nada de F2+ bloqueia o LCP (o LCP é o H1 ou o poster).
- Assets de estações são carregados com `fetchpriority="low"` e cancelados (`AbortController`) se o usuário sair da página.
- Cache imutável com hash em todos os assets 3D.

## 15.4 Loop de renderização

- Um único `requestAnimationFrame` (o do R3F, `frameloop="demand"` + invalidação quando `pVis`, cursor ou animações mudam). Quando o Muse está parado e nada muda, **zero frames** são renderizados (economia de bateria), exceto o idle a 30 fps.
- Limite de DPR: alto `min(devicePixelRatio, 2)`, médio 1,5, baixo 1.
- **Resolução adaptativa:** monitor de tempo de frame (média móvel de 60 frames); se > 20 ms por 2 s, reduz DPR em 0,25 e desliga pós-processamento; se < 12 ms por 5 s, sobe.

## 15.5 Sincronização 3D ↔ HTML (cards presos ao mundo)

Elementos como o `ApprovalCard` e os `TaskToast` acompanham pontos 3D (mãos do Muse, topo dos dioramas):

```ts
// a cada frame, para cada âncora ativa
const v = anchor.getWorldPosition(tmp).project(camera);
const x = (v.x * 0.5 + 0.5) * width;
const y = (-v.y * 0.5 + 0.5) * height;
el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
```

- Escritas em lote no mesmo frame, sem leituras de layout intercaladas.
- O elemento HTML é a fonte de verdade de foco/teclado; a posição é decorativa. Em reduced motion, os cards ficam no fluxo normal do documento.

## 15.6 Classificador local de metas

Mapeia o texto da meta para uma rota (domínio) sem enviar nada ao servidor:

```ts
const ROUTES = {
  money:    ['economizar','poupar','gastos','dinheiro','assinatura','r$','dívida','pix'],
  travel:   ['viagem','viajar','feriado','voo','hotel','passagem','férias'],
  mail:     ['email','e-mail','caixa de entrada','inbox','mensagens'],
  fitness:  ['correr','treino','academia','saúde','dieta','peso','caminhar'],
  calendar: ['agenda','reunião','compromisso','lembrar','consulta','horário'],
  shop:     ['comprar','preço','tênis','presente','oferta','black friday'],
} as const;
// normaliza (minúsculas, sem acentos), pontua por ocorrência, empate -> 'general'
```

- Sanitização: remove HTML, limita a 140 caracteres, normaliza espaços; lista de bloqueio de termos ofensivos para renderização em textura.

## 15.7 Navegação e View Transitions

- Saída para Blog/Empresas/Tour: `document.startViewTransition` (mesma origem) com *push-in* da porta; fallback navegação direta.
- Prefetch das páginas de destino ao hover nas portas (Next `<Link prefetch>`).

## 15.8 Detecção de tier

```ts
export type Tier = 'high' | 'mid' | 'low' | 'static';
export async function detectTier(): Promise<Tier> {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static';
  const c = (navigator as any).connection;
  if (c?.saveData || /(^|-)2g$/.test(c?.effectiveType ?? '')) return 'static';
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return 'static';
  const mem = (navigator as any).deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  const gpu = await benchmarkGpu(gl); // micro-benchmark de 120 ms com shells de pelo
  if (gpu.ms < 4 && mem >= 8 && cores >= 8) return 'high';
  if (gpu.ms < 10 && mem >= 4) return 'mid';
  return 'low';
}
```

O tier é recalculado se o monitor de frame (15.4) detectar degradação sustentada, com rebaixamento progressivo (nunca promoção acima do tier inicial na mesma sessão).

## 15.9 Robustez

- `webglcontextlost`: pausa, mostra o poster da estação atual, tenta restaurar 1×; se falhar, cai para `static`.
- Erros no carregamento de assets: a estação usa o poster; o restante da experiência continua.
- `ErrorBoundary` ao redor do `WorldCanvas`: qualquer exceção do 3D degrada para `static` sem afetar L1/L2.
- *Feature flag* remota para desligar o 3D globalmente (kill switch) e por país.

<div class="pagebreak"></div>

# 16. Performance e tiering de dispositivos

## 16.1 Metas de Core Web Vitals (p75, dados de campo)

| Métrica | Mobile | Desktop |
|---|---|---|
| LCP | ≤ 2,5 s | ≤ 1,8 s |
| INP | ≤ 200 ms | ≤ 150 ms |
| CLS | ≤ 0,05 | ≤ 0,05 |
| TTFB | ≤ 600 ms | ≤ 400 ms |

## 16.2 Metas de experiência 3D

| Métrica | Alto | Médio | Baixo |
|---|---|---|---|
| FPS sustentado (p50 / p5) | 60 / 50 | 60 / 40 | 30 / 25 |
| Tempo até primeiro frame 3D após LCP | ≤ 1,5 s | ≤ 2,5 s | ≤ 3,5 s |
| Draw calls por frame | ≤ 120 | ≤ 70 | ≤ 40 |
| Triângulos na tela | ≤ 600k | ≤ 250k | ≤ 90k |
| Memória de GPU (texturas) | ≤ 256 MB | ≤ 128 MB | ≤ 64 MB |
| Transferência total (página inteira percorrida) | ≤ 9 MB | ≤ 5 MB | ≤ 2,5 MB |

## 16.3 Distribuição esperada de tiers no Brasil (hipótese)

| Tier | Perfil | % esperado de sessões |
|---|---|---|
| Alto | Desktops com GPU dedicada, MacBooks M-series, iPhone recentes, Android topo | 25–30% |
| Médio | Notebooks com GPU integrada, Android intermediário recente | 40–45% |
| Baixo | Android de entrada, aparelhos com 3+ anos | 20–25% |
| Estático | Reduced motion, Save-Data, sem WebGL2 | 5–8% |

> [!WARNING]
> O tier médio é o cenário mais importante para o Brasil. O desenvolvimento DEVE usar um aparelho Android intermediário como **dispositivo de referência diário**, não um MacBook.

## 16.4 Orçamento de JS e verificação em CI

- `budget-check.mjs` falha o build se: JS inicial (F0+F1) > 135 KB br; chunk 3D (F2) > 230 KB br; qualquer GLB acima do orçamento da sua estação; qualquer textura não-KTX2 no diretório de modelos.
- Lighthouse CI em cada PR (perfil mobile, throttling 4G lento): Performance ≥ 90, Acessibilidade = 100, Boas Práticas ≥ 95, SEO = 100.

## 16.5 Técnicas obrigatórias

- `InstancedMesh` para pegadas, estrelas, moedas, folhas de papel.
- Frustum culling + desativação de dioramas fora da faixa `[estação − 1, estação + 1]`.
- Compilação de shaders antecipada (`renderer.compileAsync`) durante idle, para evitar *jank* na entrada de estações.
- Texturas com mipmaps pré-gerados (KTX2), anisotropia 4× no alto.
- Sombras: atualizar o shadow map apenas quando a luz ou o Muse se movem (`shadowMap.autoUpdate = false` + `needsUpdate` manual).
- Pausa total com aba oculta e com canvas fora da viewport (rodapé longo, por exemplo).
