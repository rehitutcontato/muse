# Projeto PASSO — Experiência 3D com Scroll Diagonal para o Muse

> *"Você dá a meta. O Muse dá os passos."*

**Aviso importante:** Este é um **projeto independente e experimental de desenvolvimento pessoal, design de interação e engenharia WebGL**, inspirado no universo público do agente **Muse (`muse.ai`)**. Não é um produto oficial, não é afiliado à Meta Platforms, Inc. e não coleta nem envia credenciais reais — todos os formulários abrem uma demonstração local no navegador.

---

## O que foi construído

Uma landing page experiencial completa em **Next.js 15 + TypeScript + Three.js**, especificando e implementando integralmente o PRD de 74 páginas ([PRD_Projeto_PASSO_Muse.pdf](./PRD_Projeto_PASSO_Muse.pdf)):

- **Muse 3D procedural com pelúcia viva:** silhueta em gota (`1.0u`), *shell texturing* em GLSL customizado em 3 tiers (`high`/`mid`/`low`) com vento reativo à velocidade do scroll, olhos brilhantes com piscar duplo e *look-at* para o cursor, fones foscos com LED azul emissivo, e **locomoção sincronizada à distância percorrida** (zero *foot sliding*), *moonwalk* ao rolar para cima, segurar o fone na corrida, sentar no laptop após 8s parado e dormir com "Zzz" de origami no rodapé.
- **Scroll diagonal nativo (nunca sequestrado):** barra de rolagem, âncoras, SEO e leitores de tela intactos. Projeção diagonal no DOM via **CSS Scroll-Driven Animations** (`@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`) e câmera isométrica-suave percorrendo uma curva 3D Catmull-Rom que desenha o gesto do monograma M.
- **10 estações completas + ciclo Dia → Pôr do Sol → Noite → Novo Amanhecer:**
  1. **Hero · Dê uma meta:** campo *"Qual é a sua meta?"* que finca uma bandeira 3D com textura dinâmica (`CanvasTexture`) e personaliza a jornada inteira.
  2. **Vida inteira (6 dioramas gigantes):** Envelope, Avião de papel, Carrinho com tênis azul, Cofrinho com moedas, Calendário-escadaria e Tênis de corrida — reordenados pela meta do usuário.
  3. **O quarto do Muse (VM Segura):** cubo de vidro habitável com navegador interativo e botão **"Assumir o controle"**.
  4. **Rio de balões (Comunicação):** WhatsApp, App, Mac e Voz com inclinação diagonal extra (+4°).
  5. **O portão & Trilha de Auditoria:** card *"Posso comprar?"* que abre o portão 3D em tempo real ao aprovar ou recusar, acompanhado de 240 pegadas instanciadas que acendem como log auditável.
  6. **As 5 cascas (Confiança):** transição suave para tema escuro `#17171A` com `color-mix(in oklab, ...)` e céu estrelado.
  7. **O pássaro de origami (Proatividade):** pássaro laranja animado orbitando a cena com 3 bilhetes-ideia.
  8. **A oficina (Apps e ferramentas):** switches `Ver` / `Fazer` que acendem e apagam os fios néon 3D em tempo real + ferramenta criada em origami.
  9. **A bifurcação (3 portas):** Tour guiado, Bastidores do conceito e Muse para empresas em modais `<dialog closedby="any">`.
  10. **Chegada & Sandbox:** laptop com a meta do visitante na tela, confete de origami e chat simulado de onboarding.
- **Acessibilidade, performance e som procedural:** WCAG 2.2 AA, modo estático / `prefers-reduced-motion`, toggle manual "Reduzir movimento", sintetizador Web Audio opcional (desligado por padrão), DPR adaptativo e HUD técnico via `?debug=1`.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` (ou `http://localhost:3000/?debug=1` para ver o HUD de telemetria FPS/draw calls/tiers).

### Scripts úteis

- `npm run dev` — servidor de desenvolvimento
- `npm run typecheck` — checagem TypeScript estrita
- `npm run build` — build de produção Next.js
- `npm run prd:build` — regenera `PRD_Projeto_PASSO_Muse.md`, `.html` e `.pdf` a partir dos capítulos em `prd/`

---

## Documentação completa (PRD)

- [PRD_Projeto_PASSO_Muse.pdf](./PRD_Projeto_PASSO_Muse.pdf) (74 páginas A4)
- [PRD_Projeto_PASSO_Muse.md](./PRD_Projeto_PASSO_Muse.md)
- [PRD_Projeto_PASSO_Muse.html](./PRD_Projeto_PASSO_Muse.html)
