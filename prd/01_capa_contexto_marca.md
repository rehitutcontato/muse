<div class="cover">

# PROJETO PASSO
## PRD — Product Requirements Document
### Nova landing page do Muse (muse.ai) · Experiência 3D com scroll diagonal

**Versão:** 1.0 · **Data:** 05/12/2026 · **Status:** Proposta para avaliação
**Idioma base:** PT-BR (com notas de localização EN/ES)
**Classificação:** Conceito independente — não oficial, não afiliado à Meta

> *"Você dá a meta. O Muse dá os passos."*

</div>

<div class="pagebreak"></div>

## Controle do documento

| Campo | Valor |
|---|---|
| Nome do projeto | PASSO — landing experiencial do Muse |
| Produto alvo | Muse — agente pessoal de IA da Meta (muse.ai) |
| Tipo de entrega | PRD completo: estratégia, conceito criativo, especificação funcional, especificação 3D, especificação técnica, métricas, roadmap |
| Público deste documento | Liderança de Marketing/Growth do Muse, Product Design, Engenharia Web, Motion/3D, Data Science, Jurídico/Privacidade |
| Dono do documento | Autor da proposta (estúdio/consultor independente) |
| Revisores sugeridos | PM Growth Muse, Design Lead Muse, Eng Lead Web, Brand Meta, Privacy XFN, Accessibility XFN |
| Página de referência analisada | https://muse.ai (versões EN e PT-BR, capturadas em 05/12/2026) |

### Histórico de versões

| Versão | Data | Mudança |
|---|---|---|
| 0.1 | 05/12/2026 | Auditoria da landing atual e estudo de marca |
| 0.5 | 05/12/2026 | Conceito criativo PASSO e mapa de estações |
| 1.0 | 05/12/2026 | Especificação completa, critérios de aceite, plano de experimentação e roadmap |

### Convenções usadas

- **DEVE / NÃO DEVE**: requisito obrigatório para aceite.
- **DEVERIA**: forte recomendação; desvio exige justificativa registrada.
- **PODE**: opcional / melhoria.
- **[VALIDAR]**: informação de fonte pública ou inferida que precisa ser confirmada pelo time da Meta antes da produção.
- **p** (minúsculo): progresso normalizado do scroll da página, de `0.000` (topo) a `1.000` (rodapé).
- **Estação**: cada parada narrativa da jornada do Muse (equivale a uma "seção" em uma landing tradicional).

<div class="pagebreak"></div>

## Sumário

1. Sumário executivo
2. Diagnóstico da landing atual
3. Estudo de marca: Muse e Meta
4. Conceito criativo: PASSO
5. Objetivos, hipóteses e KPIs
6. Público, contexto e jobs-to-be-done
7. Arquitetura da experiência e mapa de estações
8. Especificação estação por estação
9. Bíblia do personagem: Muse 3D
10. Sistema de scroll diagonal
11. Direção de arte do mundo 3D
12. Design system e tokens
13. Arquitetura de conversão
14. Copy deck completo
15. Arquitetura técnica
16. Performance e tiering de dispositivos
17. Acessibilidade
18. SEO, metadados e internacionalização
19. Analytics e experimentação
20. Privacidade, segurança e jurídico
21. QA, testes e matriz de dispositivos
22. Roadmap, equipe e investimento
23. Riscos e mitigação
24. Plano de conteúdo e kit de venda
25. Apêndices

<div class="pagebreak"></div>

# 1. Sumário executivo

## 1.1 O problema em uma frase

O Muse é o produto mais ambicioso de IA de consumo da Meta — um agente que **age**, que tem **um computador próprio na nuvem**, que **pede permissão** e que **anda sozinho em direção às metas do usuário** — mas a landing atual o apresenta como uma sequência de blocos de texto e ícones, no mesmo formato de qualquer SaaS. A página **descreve** um agente; ela não **demonstra** um agente.

## 1.2 A proposta em uma frase

Transformar a landing em uma **jornada diagonal em 3D** na qual o próprio Muse — o personagem de pelúcia com fones de ouvido que já existe na identidade do produto — **caminha atrás do hero e ao longo de toda a página, sincronizado com o scroll do usuário**, executando de verdade, diante dos olhos do visitante, cada promessa do produto: organizar e-mails, reservar, comprar, economizar, pedir aprovação, deixar rastro auditável, trabalhar dentro da sua VM segura e voltar com ideias.

## 1.3 Por que isso funciona (e não é só "efeito")

| Atributo do produto | Como a landing atual comunica | Como o PASSO comunica |
|---|---|---|
| "Dê ao Muse uma meta" | Texto em parágrafo | O visitante digita uma meta real no hero; ela vira o título da jornada e é levada para o onboarding |
| Agente que executa | Lista de verbos rotativos | O Muse literalmente anda e executa cada verbo em dioramas 3D |
| VM Segura | Parágrafo técnico | Um cubo de vidro habitável, com navegador dentro, onde o visitante pode "assumir o controle" |
| Aprovação antes de agir | Parágrafo | O Muse para em um portão e **pede aprovação ao visitante**; a jornada só continua depois do clique |
| Registro de auditoria | Parágrafo | Cada passo do Muse deixa uma pegada; as pegadas **são** a trilha de auditoria, legível e clicável |
| Camadas de defesa | Parágrafo | Cascas concêntricas se fecham ao redor do cubo do Muse |
| Proatividade | Parágrafo | Um pássaro de origami (já presente na imagem oficial) volta voando com ideias |
| Cria as próprias ferramentas | Parágrafo | O Muse monta uma ferramenta nova numa oficina, peça por peça |

## 1.4 Princípios inegociáveis

1. **Conversão primeiro, espetáculo segundo.** O formulário de cadastro com Conta Meta DEVE estar no HTML do primeiro paint, acima da dobra, funcional antes de qualquer byte de 3D carregar.
2. **Scroll nativo, nunca sequestrado.** A diagonal é uma projeção visual do scroll vertical nativo. Barra de rolagem, âncoras, busca na página, leitores de tela e "voltar" do navegador continuam funcionando.
3. **Marca intacta, marca esticada.** Nada da identidade do Muse é substituído; tudo é ampliado: o mesmo personagem, o mesmo azul Meta, o mesmo universo de objetos 3D macios, a mesma copy oficial como base.
4. **Acessível por padrão.** `prefers-reduced-motion` entrega uma versão editorial estática igualmente convertível. WCAG 2.2 AA é critério de aceite, não "fase 2".
5. **Mensurável e reversível.** Lançamento como experimento A/B contra a página atual, com guardrails de performance e de conversão.

## 1.5 Resultado esperado

- **+15% a +30%** na taxa de início de cadastro (hipótese a validar em experimento; ver seção 19).
- **+40%** no tempo de engajamento qualificado (scroll ≥ 60%).
- Peça de marca compartilhável (*earned media*): a landing como conteúdo — cortes verticais do Muse caminhando performam como vídeo nativo em Reels.
- Um **sistema reutilizável** (personagem rigado, mundo modular, motor de scroll) que alimenta campanhas, páginas de recursos, Muse para Empresas e lançamentos por país.

<div class="pagebreak"></div>

# 2. Diagnóstico da landing atual

## 2.1 Inventário (capturado em 05/12/2026)

A landing atual é construída em **Next.js** servida via **Vercel** (observado pelos caminhos `/_next/static`, chunks Turbopack e atributos `data-dpl-id`/`vercelCommit` no HTML), com **CSP baseada em nonce**, tema claro `#fcfcfc` e escuro `#17171a` (meta `theme-color`), e acento azul (`data-accent-color="blue"`). Isso é relevante: **o PASSO foi desenhado para encaixar nesse mesmo stack**, sem exigir troca de framework.

| # | Bloco atual (PT-BR) | Formato | Ativo visual |
|---|---|---|---|
| 1 | "Muse, a IA que resolve tudo para você" + verbos rotativos (organiza e-mail, faz reservas, compra, economiza, gerencia agenda, monta treinos) | Hero com formulário inline (celular ou e-mail) | Ícones 3D: envelope, avião, carrinho, cofrinho, calendário, tênis |
| 2 | "Criado para acompanhar toda a sua vida" | Texto + ilustração | — |
| 3 | "Cada usuário recebe seu próprio computador na nuvem…" / VM Segura | Texto técnico | — |
| 4 | "Desenvolvido com base na forma como você já se comunica" | Texto | App, Mac, WhatsApp |
| 5 | "Mantenha o controle das ações do seu agente" | Texto | — |
| 6 | "Um agente em quem você pode confiar…" + link segurança | Texto + link | — |
| 7 | "Ajuda proativamente com suas metas e sugere ideias" | Texto | — |
| 8 | "Conecta-se aos seus apps e cria as próprias ferramentas" | Texto | — |
| 9 | "Aproveite ao máximo seu Muse" (tour guiado) | Card | Vídeo/sizzle |
| 10 | "Saiba mais sobre o Muse" + 3 artigos do blog (Como criamos o Muse; Como incorporamos segurança; Muse para empresas) | Cards | — |
| 11 | "Quer testar o Muse?" | CTA final | — |
| 12 | Rodapé © Meta 2026, Privacidade, Cookies, Termos | Links | — |

## 2.2 O que a página faz bem (e o PASSO preserva)

- **CTA no hero com formulário real**, sem clique intermediário. Isso é ouro de conversão e é mantido.
- **Mensagem de confiança forte** (VM, aprovação, auditoria). O PASSO dá ainda mais peso a ela.
- **Personagem carismático** na imagem OG (o Muse de fones no laptop) — o maior ativo de marca do produto. Hoje ele quase não aparece na página.
- **Objetos 3D macios** consistentes (ícones `.webp` renderizados), que já apontam para uma linguagem tridimensional.
- **Leveza técnica**: página rápida, poucos assets.

## 2.3 Problemas e oportunidades

| ID | Achado | Impacto | Oportunidade no PASSO |
|---|---|---|---|
| D1 | O personagem Muse não protagoniza a página | Marca sem rosto; produto parece genérico | Muse vira o fio condutor de toda a experiência |
| D2 | Promessas são descritas, não demonstradas | Baixa crença em "agente que age" | Cada estação é uma demonstração encenada |
| D3 | Sem captura de intenção | O visitante não se projeta no produto | Campo "Qual é a sua meta?" no hero, levado ao onboarding |
| D4 | Seções de confiança são blocos de texto equivalentes | Diferenciais (VM, aprovação, auditoria) se diluem | Viram as três cenas mais memoráveis (cubo, portão, pegadas) |
| D5 | Hierarquia plana: tudo tem o mesmo peso | Escaneabilidade baixa | Ritmo narrativo com picos e respiros |
| D6 | Pouca diferenciação competitiva | Parece com qualquer landing de IA | Formato proprietário e citável ("a landing em que o Muse anda") |
| D7 | Página não gera conteúdo social | Zero *earned media* | Cenas pensadas para cortes 9:16 |
| D8 | Inconsistências de copy PT-BR (ver 2.4) | Percepção de tradução | Copy revisada e unificada |

## 2.4 Revisão de copy PT-BR (achados objetivos)

| Trecho atual | Problema | Sugestão |
|---|---|---|
| "Muse, a IA queresolve tudo para você" | Falta espaço ("queresolve") | "Muse, a IA que resolve tudo para você" |
| "Dê a Muse uma meta ou tarefa, e ele cuidará do resto" | Gênero inconsistente ("a Muse" / "ele") | Padronizar masculino: "Dê ao Muse uma meta…" |
| "Basta dizer a Muse o que você deseja fazer" | Mesmo problema de gênero | "Basta dizer ao Muse o que você quer fazer" |
| "…para que fosse seguro e privado.Seu Muse…" | Falta espaço após ponto | Inserir espaço |
| "Ajuda proativamente… organizado(a)" | Marcação de gênero pesada no meio da frase | "…ajuda você a manter tudo em ordem…" |
| "O Muse funciona como se fosse mágico" | Tradução literal de "it feels like magic" | "Quando o Muse funciona, parece mágica" |

> [!NOTE]
> A decisão de gênero (o Muse) segue o uso majoritário na própria página e na imprensa brasileira. Se a Meta tiver guia de estilo diferente, o copy deck da seção 14 é facilmente ajustável.

<div class="pagebreak"></div>

# 3. Estudo de marca: Muse e Meta

## 3.1 O que é o Muse (para alinhar o time)

O Muse é o **agente pessoal de IA da Meta**: recebe uma meta ou tarefa, monta um plano, navega na web, preenche formulários, conecta-se a apps (e-mail, calendário, Instagram) e executa tarefas em segundo plano, **pedindo aprovação antes de ações sensíveis** (enviar e-mail, comprar). Cada usuário tem uma **VM Segura** — um computador Linux persistente e isolado, com navegador completo, onde usuário e agente colaboram e o usuário pode intervir a qualquer momento. Disponível em muse.ai, apps iOS/Android/Mac e **WhatsApp**, por texto ou voz.

No Brasil, a imprensa reporta lançamento em português com parceiros locais de varejo, viagens, beleza e entretenimento (citados: Magalu, Shopee, Carrefour, Grupo Boticário, Decolar, CVC, Localiza, Movida, Rappi) **[VALIDAR — lista e direito de uso de marcas parceiras]**.

## 3.2 Ativos de marca observados

| Ativo | Descrição | Uso no PASSO |
|---|---|---|
| **Logo "M rabiscado"** | Monograma caligráfico, traço contínuo, gesto de mão livre. Gradiente linear de `#0082FB` → `#0064E0` → `#0040DC` (azuis Meta, com valores Display-P3) | O traço do M é a **trilha** da jornada: o caminho diagonal que o Muse percorre é desenhado como o gesto do logo |
| **Ícone do app** | Quadrado branco com cantos muito arredondados (raio ≈ 36% do lado), M azul, sombra suave azulada | Portais, cards e o "passaporte" de cadastro herdam a mesma forma |
| **Personagem Muse** | Criatura de pelúcia bege, pelo longo e macio, rosto liso cor pêssego, olhos pretos de ponto, bochechas rosadas, sorriso simples, fones de ouvido pretos. Proporção "batata": sem pescoço, corpo em gota | Protagonista 3D da página inteira |
| **Universo cenográfico** | Luz natural quente, parede creme, mesa clara, cadeira laranja, planta, porta-lápis verde, celular em suporte, **pássaro de origami laranja** | Paleta e props do mundo; o origami vira o símbolo da proatividade |
| **Ícones 3D** | Objetos renderizados macios (envelope, avião, carrinho, cofrinho, calendário, tênis azul) | Viram os "prédios" gigantes do diorama de domínios da vida |
| **Temas** | Claro `#FCFCFC` e escuro `#17171A` | A jornada vai do dia (claro) à noite (escuro) e volta ao amanhecer |
| **Tom de voz** | Direto, caloroso, sem jargão ("Basta dizer ao Muse o que você quer") | Mantido; microcopy das cenas segue o mesmo tom |

## 3.3 Tipografia [VALIDAR]

A landing usa fontes variáveis próprias (classes `*_variable` no HTML). A família corporativa da Meta é a **Optimistic** (Display/Text, variável). O PASSO DEVE usar exatamente a família que o time do Muse usa em produção; esta especificação assume **Optimistic VF** e define fallback `system-ui`.

## 3.4 Personalidade do personagem (bíblia resumida)

| Eixo | Muse é | Muse não é |
|---|---|---|
| Energia | Calmo, constante, determinado — "anda", não "corre desesperado" | Hiperativo, frenético |
| Humor | Gentil, levemente travesso (easter eggs) | Sarcástico, piadista |
| Relação com o usuário | Parceiro que pede licença | Servo, ou chefe |
| Competência | Faz parecer fácil | Exibido |
| Expressividade | Pequenos gestos: piscar, inclinar a cabeça, ajustar o fone | Caretas, exageros de cartoon |

## 3.5 Pilares de mensagem (hierarquia)

1. **Resolve de verdade** (agente que age) — promessa principal.
2. **Você no controle** (aprovação + auditoria) — remoção da principal objeção.
3. **Seguro por construção** (VM + camadas) — prova.
4. **Do seu jeito** (WhatsApp, app, voz; aprende com você) — facilidade.
5. **Fica melhor com o tempo** (proatividade, ferramentas próprias) — visão.

## 3.6 Limites de marca (guardrails)

- NÃO DEVE alterar o desenho do logo, o gradiente oficial ou as proporções do ícone.
- NÃO DEVE redesenhar o personagem: o modelo 3D DEVE ser derivado dos assets oficiais do Muse (o PASSO especifica rig, animação e shading, não um novo personagem).
- NÃO DEVE usar o Muse em situações de risco, de humor às custas do usuário, ou fazendo algo que o produto não faz.
- NÃO DEVE mostrar o Muse comprando ou enviando algo **sem** um momento visível de aprovação — isso contradiria o pilar 2.
- Toda tela de produto simulada DEVE ser fiel à UI real do app (ou explicitamente estilizada como ilustração).

<div class="pagebreak"></div>

# 4. Conceito criativo: PASSO

## 4.1 A grande ideia

> **Você dá a meta. O Muse dá os passos.**

A página inteira é **um caminho**. O visitante escolhe uma meta no topo; o Muse — em 3D, atrás do título — se levanta, ajeita os fones e começa a **andar**. Cada rolagem do mouse é um passo dele. O caminho corta a tela **na diagonal**, de cima-esquerda para baixo-direita, como o traço do logo M. Ao longo do caminho, o Muse atravessa um mundo em miniatura onde cada promessa do produto acontece de verdade.

O visitante não lê sobre um agente. **Ele acompanha um agente trabalhando.**

## 4.2 Por que diagonal

- **Ruptura visual imediata**: nenhuma landing de IA de grande porte usa eixo diagonal; o formato vira assinatura e é citável.
- **Coerência de marca**: o M do Muse é um gesto inclinado, ascendente e descendente; a diagonal é o logo em movimento.
- **Coerência semântica**: diagonal = progresso. O Muse não sobe uma escada vertical nem desliza num carrossel horizontal; ele **avança**.
- **Profundidade**: uma câmera isométrica percorrendo uma diagonal revela os dioramas com paralaxe natural, sem precisar de truques de zoom.

## 4.3 O sistema de metáforas

Cada metáfora traduz **um recurso real** do produto. Nada é decorativo.

| Recurso real | Metáfora visual | Por que funciona |
|---|---|---|
| Meta do usuário | Uma bandeirinha que o visitante finca no início do caminho com o texto que digitou | Personalização imediata; a página passa a ser "sobre mim" |
| Execução de tarefas | O Muse caminha e manipula objetos gigantes (envelope, avião, carrinho…) | Mostra ação, não promessa |
| VM Segura | Cubo de vidro habitável — "o quarto do Muse" — com uma mesa, um laptop e janelas de navegador flutuando dentro | Torna tangível algo abstrato: "é um computador só seu" |
| Intervir a qualquer momento | Botão "Assumir o controle": o Muse se afasta e entrega o mouse | Demonstra colaboração |
| Aprovação de ações | Portão/catraca que só abre com o clique do visitante | O visitante **vive** o controle |
| Registro de auditoria | As pegadas do Muse no caminho; cada uma é uma ação registrada, com hora | "Cada passo fica registrado" — literal |
| Camadas de defesa | Cascas translúcidas que se fecham ao redor do cubo | Leitura instantânea de proteção |
| Comunicação natural | O Muse atravessa um rio pulando de balão de conversa em balão de conversa (WhatsApp, app, Mac, voz) | Os canais são o chão por onde ele anda |
| Aprende e reflete | O caminho vai ficando mais "macio" e o Muse ganha pequenos adesivos/conquistas no fone | Evolução visível |
| Proatividade | Pássaro de origami laranja sai e volta voando com um bilhete-ideia | Reaproveita um prop da imagem oficial |
| Conecta apps | Tomadas/plugues com chaves "Ver" e "Fazer" que o visitante liga e desliga | Permissões granulares, tangíveis |
| Cria ferramentas | Oficina em que o Muse dobra papel e monta uma ferramenta nova | Origami = criação a partir do nada |
| Dia de trabalho | Luz vai do amanhecer → dia → pôr do sol → noite → amanhecer | "Trabalha enquanto você vive (e dorme)" |

## 4.4 O "bizarro" calibrado

O pedido é por algo ousado. O PASSO é ousado de forma **controlada**: estranho o bastante para ser memorável, nunca a ponto de confundir quem quer só se cadastrar.

| Elemento surreal | Onde | Limite |
|---|---|---|
| Escala absurda: envelope do tamanho de um prédio, calendário que é uma escadaria | Estação 2 | Objetos sempre reconhecíveis |
| O título do hero é físico: o Muse aparece **atrás** das letras e espia pelo "o" de "resolve" | Estação 1 | Texto continua HTML, legível e selecionável |
| Rolar para cima faz o Muse andar de costas (*moonwalk*) | Global | Easter egg; nunca bloqueia nada |
| Rolagem rápida: o pelo do Muse "venta" e ele corre; rolagem muito rápida: ele segura o fone | Global | Animação limitada para não causar desconforto |
| Inatividade de 8 s: o Muse senta e abre o laptop (pose da imagem OG) | Global | Volta a andar no próximo scroll |
| O cursor é notado: o Muse olha para ele; se o cursor pairar sobre o CTA, ele aponta | Global (desktop) | Nunca cobre o CTA |
| Gravidade diagonal: na estação dos balões, a tela inteira inclina alguns graus a mais | Estação 4 | Máximo 6° adicionais; desligado em reduced-motion |
| O rodapé é o chão: o Muse para em cima do texto "© Meta 2026" | Rodapé | Links continuam clicáveis |

## 4.5 Arco narrativo (estrutura em 3 atos)

| Ato | Estações | Emoção | Pergunta do visitante respondida |
|---|---|---|---|
| I — A partida | 0, 1, 2 | Curiosidade → encanto | "O que isso faz por mim?" |
| II — A confiança | 3, 4, 5, 6 | Encanto → segurança | "Posso confiar isso a uma IA?" |
| III — O futuro | 7, 8, 9, 10 | Segurança → desejo | "Como fica minha vida com isso?" → "Quero testar" |

## 4.6 Frases-âncora da campanha

- "Você dá a meta. O Muse dá os passos."
- "Cada passo, registrado."
- "Ele pergunta antes de agir."
- "Um computador só seu. E dele."
- "Enquanto você vive, o Muse resolve."
