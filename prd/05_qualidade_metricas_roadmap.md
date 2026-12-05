<div class="pagebreak"></div>

# 17. Acessibilidade

## 17.1 Padrão

**WCAG 2.2 nível AA** é critério de aceite de lançamento. Auditoria manual com leitores de tela + testes automáticos (axe-core) em CI.

## 17.2 Requisitos

| ID | Requisito | Critério WCAG |
|---|---|---|
| A1 | Todo conteúdo informativo existe em HTML semântico (L1); o canvas é `aria-hidden="true"` | 1.1.1, 1.3.1 |
| A2 | Ordem de leitura/foco = ordem narrativa das estações, independente da posição visual diagonal | 1.3.2, 2.4.3 |
| A3 | `prefers-reduced-motion` respeitado + toggle manual "Reduzir movimento" sempre acessível na navegação | 2.3.3, 2.2.2 |
| A4 | Nenhum conteúdo pisca mais de 3×/s | 2.3.1 |
| A5 | Animações automáticas com mais de 5 s (verbos rotativos, idle do Muse) podem ser pausadas | 2.2.2 |
| A6 | Contraste ≥ 4,5:1 (texto) e ≥ 3:1 (componentes) em todos os estados de dia/noite **e** sobre o 3D (usar `surface-glass` atrás de todo texto sobre o mundo) | 1.4.3, 1.4.11 |
| A7 | Foco visível com anel de 3 px `--blue-400` + offset 2 px, nunca obscurecido por elementos fixos (Passaporte, nav) | 2.4.7, 2.4.11 |
| A8 | Alvos de toque ≥ 24×24 px (meta interna 44×44) | 2.5.8 |
| A9 | Demos (VM, portão, permissões) operáveis por teclado; nenhuma depende de hover ou arrasto | 2.1.1, 2.5.7 |
| A10 | Card de aprovação: `role="dialog"`, `aria-modal="false"`, `aria-labelledby`; status anunciado via `aria-live="polite"` | 4.1.2, 4.1.3 |
| A11 | Link "Pular para o cadastro" como primeiro elemento focável | 2.4.1 |
| A12 | Zoom de texto até 200% e reflow a 320 px sem perda de conteúdo (diagonal desliga abaixo de 360 px de largura) | 1.4.4, 1.4.10 |
| A13 | Idioma declarado (`lang="pt-BR"`) e trechos em outro idioma marcados | 3.1.1, 3.1.2 |
| A14 | Formulários com rótulos visíveis, erros descritivos e associados (`aria-describedby`) | 3.3.1, 3.3.2 |
| A15 | Áudio nunca automático; controle de som visível | 1.4.2 |

## 17.3 Narrativa para leitores de tela

Cada estação tem, antes do conteúdo, um parágrafo `sr-only` curto que descreve a cena (textos em 14.13). O objetivo é que o usuário de leitor de tela **receba a mesma história** — "o Muse para diante de um portão e pede sua aprovação" — e não apenas os textos de marketing.

## 17.4 Conforto vestibular

- Nenhum *zoom* contínuo rápido; nenhuma rotação de câmera acima de 25° por 100 vh.
- Movimento de câmera sempre acoplado ao scroll do usuário (o usuário controla a velocidade), exceto transições curtas (≤ 900 ms).
- Teste com painel de 5 pessoas sensíveis a movimento antes do lançamento.

<div class="pagebreak"></div>

# 18. SEO, metadados e internacionalização

## 18.1 SEO técnico

- Todo o conteúdo textual é renderizado no servidor; o crawler vê a página completa sem executar o 3D.
- Estrutura de headings: um `h1` (hero), `h2` por estação, `h3` para cards.
- URLs de âncora descritivas (10.7).
- `title`: "Muse — Seu agente pessoal de IA da Meta" (PT-BR) / manter EN atual "Muse — Your Personal AI Agent from Meta".
- `meta description` (PT-BR, ≤ 155 caracteres): "Dê uma meta ao Muse e ele resolve: e-mail, reservas, compras, economia e agenda. Você aprova tudo antes. Seu agente pessoal de IA da Meta."
- `hreflang` para pt-BR, en, es-419, x-default.
- `canonical` para a URL limpa (sem parâmetros de meta/UTM).

## 18.2 Dados estruturados

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Muse",
  "applicationCategory": "ProductivityApplication",
  "operatingSystem": "iOS, Android, macOS, Web",
  "publisher": { "@type": "Organization", "name": "Meta" },
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "BRL" }
}
```
[VALIDAR oferta/preço antes de publicar]

## 18.3 Open Graph e social

- Manter `og:image` atual (Muse no laptop) — coerente com a pose final da página.
- ★ Nova `og:video`: corte de 6 s do Muse caminhando na diagonal e chegando ao laptop (1200×630, MP4 H.264, ≤ 2 MB).
- Variantes por estação para compartilhamento de âncora (ex.: `#controle` gera og com o portão), via `opengraph-image.tsx` dinâmico.

## 18.4 Internacionalização

- Todas as strings em arquivos `i18n/*.json`, incluindo textos de texturas 3D.
- Layout tolera expansão de 35% (alemão/espanhol); H1 com `text-wrap: balance`.
- Suporte RTL **não** previsto na v1 (diagonal precisaria inverter: de cima-direita para baixo-esquerda — documentado para v2).
- Formatação de moeda, data e hora com `Intl` (o log de auditoria usa `Intl.DateTimeFormat`).

<div class="pagebreak"></div>

# 19. Analytics e experimentação

## 19.1 Taxonomia de eventos

| Evento | Quando | Propriedades |
|---|---|---|
| `passo_view` | Carregamento | `tier`, `renderer` (webgpu/webgl2/static), `reduced_motion`, `locale`, `referrer_type` |
| `passo_3d_ready` | Primeiro frame 3D | `ms_after_lcp`, `tier` |
| `passo_station_enter` | Entrou em estação (1× por estação por sessão) | `station_id`, `ms_since_view`, `p` |
| `passo_scroll_depth` | Marcos 10/25/50/75/90/100% | `depth` |
| `passo_goal_typed` | Meta enviada | `source` (typed/chip), `route`, `length_bucket` (nunca o texto) |
| `passo_vm_takeover` | Clique "Assumir o controle" | `hotspot_clicked` |
| `passo_gate_decision` | Portão | `decision` (approve/decline/auto), `ms_to_decision` |
| `passo_permission_toggle` | Toggle na oficina | `app`, `level`, `state` |
| `passo_idea_view` | Bilhete aberto | `idea_index`, `personalized` |
| `passo_door_click` | Porta | `door` (tour/blog/business) |
| `passo_cta_click` | Qualquer CTA de cadastro | `cta_location` (hero/passport/gate/final), `has_goal`, `station_id` |
| `passo_whatsapp_click` | CTA WhatsApp/QR | `surface` |
| `passo_motion_toggle` / `passo_sound_toggle` | Toggles | `state` |
| `passo_perf_degrade` | Rebaixamento de tier | `from`, `to`, `avg_frame_ms` |
| `passo_error` | Erro 3D/contexto perdido | `type` |

> [!IMPORTANT]
> O **texto da meta nunca é enviado ao analytics**. Apenas a rota classificada e o tamanho em faixas.

## 19.2 Desenho do experimento

- **Tipo:** A/B com 3 braços na fase 1.
  - **A — Controle:** landing atual (com correções de copy da 2.4, para isolar o efeito da experiência).
  - **B — PASSO completo.**
  - **C — PASSO sem campo de meta** (isola H1).
- **Unidade:** visitante (cookie/identificador de dispositivo logado-deslogado conforme padrão interno).
- **Alocação:** 10% → 25% → 50% por braço B/C após checagens de guardrail (rampa de 3 etapas, 3 dias cada).
- **Métrica primária:** taxa de início de cadastro por visitante.
- **Secundárias:** conta criada, ativação D1, profundidade de scroll, tempo engajado.
- **Guardrails:** LCP/INP/CLS p75, taxa de erro JS, taxa de rejeição, reclamações de acessibilidade, consumo de dados médio.
- **Segmentações pré-registradas:** tier, plataforma (Android/iOS/desktop), país, novo vs. recorrente, origem (orgânico/pago/social).

## 19.3 Dimensionamento (exemplo ilustrativo)

Com linha de base hipotética de 8% de início de cadastro, efeito mínimo detectável de 5% relativo (8,0% → 8,4%), α = 0,05 bicaudal e poder de 80%:

$$
n \approx \frac{(z_{1-\alpha/2} + z_{1-\beta})^2 \cdot [p_1(1-p_1) + p_2(1-p_2)]}{(p_2 - p_1)^2} \approx \frac{7{,}85 \cdot 0{,}1506}{0{,}000016} \approx 73.900
$$

≈ **74 mil visitantes por braço**. Com o tráfego de lançamento do Muse, isso é atingível em dias; a duração mínima DEVE ser de **14 dias** para cobrir sazonalidade semanal e efeito novidade.

## 19.4 Efeito novidade e leitura de longo prazo

- Comparar a primeira semana com a segunda; se o lift cair mais de 50%, tratar como efeito novidade.
- Manter *holdout* de 5% no controle por 8 semanas após o rollout total para medir ativação D7/D30.

## 19.5 Dashboards

1. **Funil** por braço e tier (sessão → engajou → meta → CTA → conta → ativação).
2. **Mapa de estações:** retenção por estação (onde as pessoas param de rolar).
3. **Saúde técnica:** CWV de campo, FPS por tier, taxa de degradação, erros.
4. **Interações:** decisões do portão, toggles, portas, takeovers.

<div class="pagebreak"></div>

# 20. Privacidade, segurança e jurídico

## 20.1 Privacidade (LGPD e políticas Meta)

- Nenhum dado pessoal é coletado pela experiência antes do fluxo oficial de login.
- A meta digitada permanece no navegador (`sessionStorage`) até o submit; depois segue apenas pelo canal assinado do fluxo de autenticação (13.4).
- Analytics segue o consentimento de cookies vigente na muse.ai; eventos do PASSO DEVEM respeitar o banner/categorias existentes.
- Nenhum *fingerprinting*: o benchmark de GPU é usado só localmente para escolher o tier e não é enviado (apenas o tier resultante).
- Texto de demonstração deixa claro que as interações (aprovação, permissões, takeover) são simulações.

## 20.2 Segurança

- **CSP com nonce** (já usada no site): todos os scripts do PASSO DEVEM ser compatíveis; sem `eval`, sem `new Function`. Workers de decodificação (Meshopt/KTX2) servidos da mesma origem com `worker-src 'self' blob:` [VALIDAR política atual].
- WASM dos decodificadores exige `'wasm-unsafe-eval'` em `script-src` — avaliar com Security; alternativa: decodificador JS do Meshopt (sem WASM) com custo de desempenho.
- Sanitização da meta (15.6) antes de qualquer renderização (DOM via `textContent`, textura via canvas 2D — nunca `innerHTML`).
- Assets 3D com `Cross-Origin-Resource-Policy` adequada e integridade via hash no nome.

## 20.3 Marca e propriedade intelectual

- Uso de marcas de parceiros (Magalu, Decolar etc.) nas cenas **somente** com autorização formal; versão padrão usa lojas fictícias ("4 lojas").
- WhatsApp é marca da Meta; uso de cor/ícone segue o guia oficial de marca do WhatsApp.
- Música/áudio: trilhas originais ou licenciadas com direitos para web e redes sociais.

## 20.4 Nota sobre esta proposta

> [!CAUTION]
> Este documento é uma **proposta independente e não solicitada**. "Muse", "Meta", "WhatsApp" e os ativos visuais citados pertencem à Meta Platforms, Inc. Ao publicar este projeto como conteúdo (vídeo, post, portfólio), recomenda-se: (1) identificar claramente como **conceito não oficial**; (2) não usar o domínio, formulários de login ou fluxos reais da Meta num protótipo público; (3) não sugerir parceria ou endosso. Isso protege o autor e aumenta a credibilidade da proposta perante a própria Meta.

<div class="pagebreak"></div>

# 21. QA, testes e matriz de dispositivos

## 21.1 Matriz de dispositivos (mínima)

| Categoria | Dispositivos | Navegadores |
|---|---|---|
| Desktop alto | MacBook Pro M3/M4, PC com RTX 3060+ | Chrome, Safari, Firefox, Edge (últimas 2) |
| Desktop médio | Notebook Intel Iris Xe / AMD Radeon integrada | Chrome, Edge |
| iOS | iPhone 13, 15, 16 Pro; iPad Air | Safari (iOS 17+), Chrome iOS |
| Android alto | Galaxy S24, Pixel 8 | Chrome, Samsung Internet |
| Android médio (**referência**) | Galaxy A35/A55, Moto G85, Redmi Note 13 | Chrome, Samsung Internet |
| Android baixo | Galaxy A05/A15, Moto E | Chrome |
| In-app browsers | Instagram, Facebook, WhatsApp (webview) | **Crítico**: grande parte do tráfego virá de anúncios e links nos apps Meta |

> [!IMPORTANT]
> Webviews dos apps da Meta (Instagram/Facebook/WhatsApp) DEVEM ser tratadas como plataforma de primeira classe: memória limitada, WebGL às vezes restrito. Forçar no máximo tier `mid` dentro de webviews até validação.

## 21.2 Tipos de teste

| Tipo | Ferramenta | Cobertura |
|---|---|---|
| Unitário | Vitest | `progress`, `stationAt`, classificador de meta, sanitização, timeline schema |
| Componente | Testing Library | Formulários, Passaporte, ApprovalCard, switches |
| E2E | Playwright | Fluxo de cadastro em todos os CTAs; meta → handoff; âncoras; voltar do navegador; reduced motion |
| Regressão visual | Playwright screenshots com `?freeze=p0.49` (parâmetro de debug que fixa o progresso) | 1 snapshot por estação × 3 tiers × 2 temas |
| Performance | Lighthouse CI, WebPageTest (Moto G de referência), traces do Chrome | Por PR e noturno |
| Acessibilidade | axe-core (CI), NVDA+Firefox, VoiceOver iOS/macOS, TalkBack | Por estação |
| Fidelidade de marca | Revisão humana com a Brand | Personagem, cores, poses-chave |
| Campo (RUM) | CWV + eventos `passo_perf_*` | Contínuo |

## 21.3 Ferramentas de debug (somente em ambiente não produtivo)

- `?debug=1`: painel com `p`, estação, tier, FPS, draw calls, memória.
- `?freeze=0.42`: fixa o progresso para screenshot.
- `?tier=low|mid|high|static`: força tier.
- `?station=controle`: inicia numa estação.

## 21.4 Definição de pronto (DoD) por estação

1. Copy aprovada (PT-BR, EN, ES).
2. Diorama e animações aprovados por Direção de Arte e Brand.
3. Funciona nos 4 tiers + versão estática.
4. Critérios de aceite da seção 8 atendidos e cobertos por testes.
5. Orçamentos de performance verificados no dispositivo de referência.
6. Auditoria de acessibilidade sem pendências.
7. Eventos de analytics validados no ambiente de staging.

<div class="pagebreak"></div>

# 22. Roadmap, equipe e investimento

## 22.1 Fases

| Fase | Semanas | Entregas | Gate de saída |
|---|---|---|---|
| **0. Descoberta e alinhamento** | 1–2 | Kickoff com Brand/Growth/Security, acesso aos assets do personagem, linha de base de métricas, validação dos [VALIDAR] | Aprovação de conceito e escopo |
| **1. Pré-produção** | 3–5 | Storyboard animado (animatic 2D de toda a jornada), timeline JSON v0, protótipo técnico: Muse andando com pelo no dispositivo de referência | Protótipo atinge 40+ fps no Android médio |
| **2. Produção — Ato I** | 6–8 | Hero, Vida (6 dioramas), motor de scroll, Passaporte, handoff da meta | Demo interna Ato I |
| **3. Produção — Atos II e III** | 9–12 | VM, balões, portão + auditoria, cascas, pássaro, oficina, bifurcação, chegada; ciclo dia/noite | Página completa em staging |
| **4. Polimento e hardening** | 13–14 | Versão estática, a11y, performance, localização, QA de matriz, webviews | Todos os DoD atendidos |
| **5. Experimento** | 15–17 | Rampa 10→25→50%, leitura de 14 dias | Decisão de rollout |
| **6. Rollout e conteúdo** | 18+ | 100% (com holdout), cortes para redes, case study | — |

```mermaid
flowchart LR
  F0["Descoberta S1-2"] --> F1["Pré-produção S3-5"]
  F1 --> F2["Ato I S6-8"]
  F2 --> F3["Atos II e III S9-12"]
  F3 --> F4["Polimento S13-14"]
  F4 --> F5["Experimento S15-17"]
  F5 --> F6["Rollout S18+"]
```

## 22.2 Equipe recomendada

| Papel | Alocação | Responsabilidade |
|---|---|---|
| Diretor(a) criativo(a) | 50% | Conceito, qualidade final, relação com Brand |
| Product manager / producer | 100% | Escopo, cronograma, experimentação |
| Product designer (UI/UX) | 100% | L1/L2, componentes, versão estática, a11y |
| Motion designer | 100% (S3–12) | Animatic, coreografia, timeline |
| Artista 3D — personagem | 100% (S3–10) | Modelo, LODs, pelo, texturas |
| Animador(a) 3D | 100% (S4–12) | Todos os clipes da 9.8 |
| Artista 3D — ambientes | 100% (S5–12) | Dioramas, iluminação, lightmaps |
| Creative developer (WebGL) ×2 | 100% | Mundo, Muse, shaders, performance |
| Front-end engineer | 100% | Next.js, formulários, scroll DOM, analytics, a11y |
| QA (manual + automação) | 50% → 100% (S11+) | Matriz, regressão |
| Copywriter PT-BR/EN/ES | 25% | Copy deck, localização |
| Sound designer | 15% | Paisagem sonora opcional |

## 22.3 Estimativa de investimento (referência de mercado, Brasil, estúdio sênior)

| Pacote | Escopo | Faixa estimada |
|---|---|---|
| **P1 — Conceito vendável** | Este PRD + animatic 2D de 60–90 s + protótipo navegável do hero (Muse andando, 1 estação) | R$ 60 mil – R$ 120 mil |
| **P2 — Produção completa** | P1 + todas as 10 estações, 3 idiomas, versão estática, QA de matriz | R$ 480 mil – R$ 850 mil |
| **P3 — Plataforma** | P2 + sistema reutilizável (CMS de estações, editor de timeline, kit para campanhas e Muse para Empresas) + 3 meses de otimização pós-experimento | R$ 900 mil – R$ 1,4 milhão |

> [!NOTE]
> Faixas de referência para orientar a negociação; variam conforme assets já existentes do personagem (um rig oficial reduz em 20–30% o custo de P2), exigências de compliance e número de mercados. Valores não incluem mídia.

## 22.4 Evoluções futuras (v2+)

- **Meta viva com IA:** a meta digitada gera, via modelo do próprio Muse, um plano real de 3 passos exibido na chegada (exige revisão de Privacy e custo de inferência).
- **Muse personalizável:** visitante escolhe um acessório (boné, cachecol) que o acompanha até o app.
- **Páginas de recurso no mesmo mundo:** /security vira um tour noturno pelas cascas; /business, uma "loja" no mesmo caminho.
- **Modo "Passeio" para Reels:** URL que grava a jornada em 9:16 automaticamente para criadores.
- **RTL e novos mercados.**

<div class="pagebreak"></div>

# 23. Riscos e mitigação

| ID | Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|---|
| R1 | Queda de conversão por distração | Média | Alto | Formulário SSR acima da dobra, Passaporte, braço C do experimento, kill switch |
| R2 | Performance ruim em Android médio | Alta | Alto | Dispositivo de referência diário, tiering, orçamentos em CI, pelo em 3 níveis |
| R3 | Webviews de Instagram/WhatsApp travam | Média | Alto | Tier máximo `mid` em webviews; testes dedicados; fallback estático |
| R4 | Pelo do personagem não fica fiel à marca no tier baixo | Média | Médio | Material de pelúcia com sheen aprovado por Brand como "versão oficial leve" |
| R5 | Enjoo de movimento | Baixa | Alto | Regras da 17.4, toggle sempre visível, painel de teste |
| R6 | Scroll "estranho" (diagonal) confunde | Média | Médio | Scroll 100% nativo; a diagonal é só visual; testes de usabilidade com 8+ participantes |
| R7 | Escopo de animação explode | Alta | Médio | Lista fechada de clipes (9.8), animatic aprovado antes da produção |
| R8 | Conflito com CSP (WASM/workers) | Média | Médio | Validar com Security na fase 0; fallback JS |
| R9 | Uso indevido de marcas de parceiros | Baixa | Alto | Lojas fictícias por padrão |
| R10 | Efeito novidade infla resultado | Média | Médio | Leitura semana 1 vs. 2, holdout de 8 semanas |
| R11 | Meta ofensiva exibida na bandeira (print viral negativo) | Média | Alto | Lista de bloqueio + limite de caracteres + bandeira genérica; nada é público (só local) |
| R12 | Acessibilidade tratada como "depois" | Média | Alto | A11y no DoD de cada estação, não na fase 4 |

<div class="pagebreak"></div>

# 24. Plano de conteúdo e kit de venda

O objetivo declarado é duplo: **mostrar o resultado como conteúdo** e **vender o projeto à Meta**. Esta seção organiza os dois.

## 24.1 Sequência de conteúdo (redes)

| # | Formato | Gancho | Duração |
|---|---|---|---|
| 1 | Reel/TikTok | "A landing da IA mais nova da Meta é simples demais. Refiz." — split-screen atual vs. PASSO | 20–30 s |
| 2 | Reel | O Muse andando junto com o scroll (tela gravada, sem cortes) | 15 s |
| 3 | Carrossel | "8 metáforas para vender um agente de IA" (tabela 4.3 visual) | 10 slides |
| 4 | Reel | O portão: "a IA que te pede permissão" — clique em Aprovar | 12 s |
| 5 | Vídeo longo (YouTube) | Breakdown: do PRD ao protótipo, decisões de conversão e performance | 8–12 min |
| 6 | Post LinkedIn | Case: diagnóstico, conceito, plano de experimento (números como hipóteses) | — |
| 7 | Reel | Easter eggs: moonwalk, Muse dormindo no rodapé | 10 s |

**Regra de ouro do conteúdo:** sempre com o selo "Conceito não oficial" (20.4).

## 24.2 Roteiro do vídeo-pitch (90 s)

| Tempo | Imagem | Narração |
|---|---|---|
| 0–8 s | Landing atual rolando rápido | "Este é o Muse, o agente de IA da Meta. Ele age por você. Mas a página dele… só descreve." |
| 8–20 s | Hero do PASSO, visitante digita "Economizar R$ 500" | "E se a página deixasse você dar uma meta…" |
| 20–40 s | Muse anda na diagonal pelos dioramas | "…e o Muse começasse a trabalhar na sua frente?" |
| 40–55 s | Portão, clique em Aprovar, pegadas acendendo | "Ele pede permissão. E cada passo fica registrado." |
| 55–70 s | Cubo de vidro, cascas, noite | "Um computador só seu, protegido por camadas." |
| 70–85 s | Chegada, pose da imagem oficial | "Você dá a meta. O Muse dá os passos." |
| 85–90 s | Logo + "Conceito não oficial · PRD de 40+ páginas" | — |

## 24.3 Estrutura da apresentação para a Meta (12 slides)

1. Título e a frase-âncora
2. O que o Muse é (em uma linha) e o que a página atual comunica
3. Diagnóstico (2.3) — 3 achados principais
4. A grande ideia e a diagonal = gesto do logo
5. Mapa das 10 estações
6. As três cenas-assinatura: cubo, portão, pegadas
7. Conversão: meta → onboarding; CTAs; nada bloqueia
8. Performance e tiering para o Brasil
9. Acessibilidade e versão estática
10. Plano de experimento e métricas
11. Roadmap e pacotes (22.3)
12. Próximo passo: protótipo P1 em 4–6 semanas

## 24.4 Canais de abordagem

- Times de Marketing/Growth do Muse e de Brand da Meta (LinkedIn; eventos de parceiros Meta no Brasil).
- Agências parceiras da Meta no Brasil, que podem levar a proposta para dentro.
- O próprio conteúdo viral como porta de entrada: marcar perfis oficiais **sem** sugerir endosso.

<div class="pagebreak"></div>

# 25. Apêndices

## A. Glossário

| Termo | Definição |
|---|---|
| Agente | IA que executa ações em nome do usuário, não apenas responde |
| VM Segura | Máquina virtual Linux dedicada e isolada de cada usuário do Muse |
| Estação | Parada narrativa da jornada (equivale a uma seção) |
| p | Progresso normalizado do scroll (0–1) |
| Scrubbed | Animação cujo tempo é controlado pelo scroll, não pelo relógio |
| Tier | Nível de qualidade escolhido conforme o dispositivo |
| Shell texturing | Técnica de pelo com várias cascas da malha deslocadas |
| Foot sliding | Pés deslizando no chão por descompasso entre animação e deslocamento |
| LCP / INP / CLS | Core Web Vitals: carregamento, responsividade e estabilidade visual |
| Passaporte | CTA flutuante persistente da página |
| Kill switch | Flag remota que desliga o 3D instantaneamente |

## B. Checklist de assets

| Asset | Formato | Responsável | Status |
|---|---|---|---|
| Muse LOD0/1/2 + rig | GLB (Meshopt) | 3D personagem | ☐ |
| Texturas do Muse (albedo, normal, fur mask, face atlas) | KTX2 | 3D personagem | ☐ |
| 24 clipes de animação (9.8) | GLB (mesmo arquivo do rig, ou separado por estação) | Animação | ☐ |
| Impostor do Muse | KTX2 sprite sheet | 3D personagem | ☐ |
| Caminho + 10 dioramas | GLB + lightmaps KTX2 | 3D ambientes | ☐ |
| 8 HDRIs por fase do dia | KTX2 256² | 3D ambientes | ☐ |
| Posters por estação (versão estática) | AVIF + WebP, 3 tamanhos | 3D ambientes | ☐ |
| Ícones gigantes (6) fiéis aos oficiais | GLB | 3D ambientes + Brand | ☐ |
| LUTs por fase | PNG 3D LUT | Direção de arte | ☐ |
| Paisagem sonora + SFX | OGG/AAC | Som | ☐ |
| og:video | MP4 1200×630 | Motion | ☐ |
| Copy deck PT-BR/EN/ES | JSON | Copy | ☐ |

## C. Critérios globais de aceite (resumo)

1. Formulário funcional no HTML do primeiro paint, inclusive sem JS.
2. Scroll nativo, nunca bloqueado; âncoras e "voltar" funcionam.
3. Muse anda sem foot sliding (verificação visual a 0,25× de velocidade).
4. Versão estática completa e igualmente convertível.
5. CWV p75 dentro das metas em dados de laboratório no dispositivo de referência.
6. WCAG 2.2 AA sem pendências.
7. Texto da meta nunca enviado a analytics; handoff apenas via fluxo de login.
8. Kill switch testado em produção.
9. Aprovação de Brand para personagem, cores e poses-chave.
10. Experimento configurado com guardrails antes do primeiro visitante.

## D. Mapa de requisitos → seções

| Requisito do briefing | Onde está atendido |
|---|---|
| "Muse 3D andando atrás do hero, junto com o scroll" | 8.1, 9.6, 9.7 |
| "Scroll diagonal" | 4.2, 10 |
| "Totalmente bizarro/disruptivo" | 4.4, 8.4, 9.6 (moonwalk), 8.10 (easter eggs) |
| "100% convertível" | 1.4, 7.4, 13 |
| "100% alinhável à marca" | 3, 12, 9.1 |
| "Possível de vender para a Meta" | 15 (mesmo stack), 19, 22, 24 |
| "Tudo para desenvolver" | 8–21 |

## E. Fontes e evidências

- Landing oficial https://muse.ai (HTML, metadados, assets de marca e copy EN), capturada em 05/12/2026.
- Copy oficial PT-BR fornecida pelo solicitante (05/12/2026).
- Assets observados: `muse-logo.svg` (gradiente `#0082FB`/`#0064E0`/`#0040DC`), `muse-app-icon.svg`, `og-image.jpg` ("Muse wearing headphones and working at a laptop"), ícones 3D `icon-envelope`, `icon-airplane`, `icon-cart`, `icon-piggybank`, `icon-calendar`, `b-01` (tênis).
- Cobertura de imprensa sobre o lançamento do Muse no Brasil e parceiros locais (Estadão, Tecnoblog, Meio & Mensagem, Forbes Brasil, Abril, Panrotas) — **itens marcados [VALIDAR]**.

## F. Itens [VALIDAR] consolidados

1. Família tipográfica oficial (3.3, 12.2).
2. Lista e permissão de uso de marcas parceiras no Brasil (3.1, 20.3).
3. UI oficial do card de aprovação (8.5).
4. Nomenclatura das camadas de segurança (8.6).
5. Número/deep link oficial do Muse no WhatsApp (8.4).
6. Uso da marca WhatsApp nos balões (8.4).
7. Mecanismo de `state` no fluxo de Conta Meta para levar a meta (13.4).
8. Planos/preço ("Grátis para começar") e dados estruturados (8.10, 18.2).
9. Prova social autorizada (13.6).
10. Política de CSP para WASM/workers (20.2).

---

<div class="end">

**PROJETO PASSO** · *Você dá a meta. O Muse dá os passos.*
Conceito independente, não oficial e não afiliado à Meta Platforms, Inc.

</div>
