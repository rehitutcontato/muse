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


<div class="pagebreak"></div>

# 5. Objetivos, hipóteses e KPIs

## 5.1 Objetivos de negócio

| ID | Objetivo | Métrica primária |
|---|---|---|
| O1 | Aumentar cadastros iniciados a partir da landing | Taxa de clique em "Continuar" / sessões únicas |
| O2 | Aumentar cadastros concluídos com intenção qualificada | Taxa de conta criada + primeira meta enviada em 24 h |
| O3 | Aumentar crença nos diferenciais de confiança | Lift de pesquisa de marca ("o Muse pede permissão antes de agir") |
| O4 | Gerar alcance orgânico | Menções, compartilhamentos, visualizações de cortes da página |
| O5 | Criar plataforma reutilizável de storytelling 3D | Nº de páginas/campanhas que reutilizam o sistema em 12 meses |

## 5.2 Hipóteses testáveis

| ID | Hipótese | Como medir |
|---|---|---|
| H1 | Capturar a meta do visitante no hero aumenta o início de cadastro, porque cria compromisso e personalização | A/B do campo de meta (com vs. sem) dentro da variante PASSO |
| H2 | Encenar a aprovação (portão) reduz a objeção de controle | Pesquisa pós-visita + taxa de cadastro de quem interagiu com o portão |
| H3 | Um personagem em movimento aumenta a profundidade de scroll | Distribuição de p máximo por sessão |
| H4 | A experiência 3D não reduz conversão em dispositivos fracos, graças ao tiering | Conversão por tier de dispositivo vs. controle |
| H5 | Levar a meta digitada para o onboarding aumenta a ativação (primeira tarefa concluída) | Ativação D1 entre quem digitou meta vs. não digitou |

## 5.3 KPIs e metas

| KPI | Linha de base | Meta PASSO | Tipo |
|---|---|---|---|
| CTR do CTA principal (início de cadastro) | B (atual) | B × 1,15 a 1,30 | Primário |
| Conta criada / sessão | B | B × 1,10 | Primário |
| Ativação D1 (primeira meta enviada) | B | B × 1,15 | Secundário |
| Scroll ≥ 60% | B | +40% | Secundário |
| Tempo de engajamento médio | B | +35% | Secundário |
| LCP p75 (mobile) | ≤ 2,5 s | ≤ 2,5 s | Guardrail |
| INP p75 | ≤ 200 ms | ≤ 200 ms | Guardrail |
| CLS p75 | ≤ 0,1 | ≤ 0,05 | Guardrail |
| Taxa de rejeição | B | ≤ B | Guardrail |
| Erros JS / sessão | B | ≤ B + 0,1% | Guardrail |

> [!IMPORTANT]
> "B" representa a linha de base real, disponível apenas internamente na Meta. As metas relativas acima são hipóteses de dimensionamento; os valores absolutos são definidos na pré-análise do experimento.

## 5.4 Fora de escopo (v1)

- Alterar o fluxo de autenticação da Conta Meta (o PASSO só entrega a intenção ao fluxo existente).
- Redesenho das páginas de blog, segurança e Muse para Empresas (recebem apenas o componente de navegação e rodapé novos).
- Conteúdo dinâmico gerado por IA em tempo real na landing (avaliado para v2; ver 22.4).
- Versões nativas dentro do app.

<div class="pagebreak"></div>

# 6. Público, contexto e jobs-to-be-done

## 6.1 Segmentos

| Segmento | Descrição | Objeção principal | O que a página precisa provar |
|---|---|---|---|
| **Curiosos de IA** | Já usam assistentes de chat; ouviram falar do Muse | "É só mais um chatbot?" | Que o Muse **age** (estações 1–2) |
| **Sobrecarregados** | Pais, autônomos, profissionais com agenda cheia | "Não tenho tempo de aprender" | Que é só mandar mensagem no WhatsApp (estação 4) |
| **Cautelosos** | Interessados, mas com medo de dar acesso a e-mail/cartão | "E se ele comprar errado?" | Aprovação, auditoria, VM (estações 3, 5, 6) |
| **Pequenos negócios** | Donos de loja, prestadores de serviço | "Serve para minha empresa?" | Bifurcação para Muse para Empresas (estação 9) |
| **Imprensa e criadores** | Cobrem tecnologia | "Qual é a história?" | Uma página que é, em si, notícia |

## 6.2 Contexto Brasil

- **WhatsApp é o canal-mãe**: o CTA secundário "Falar com o Muse no WhatsApp" DEVE ter destaque equivalente ao download de app no mobile BR.
- **Mobile dominante**: projetar mobile-first; a maioria das sessões BR deve ocorrer em Android de gama média. O tiering (seção 16) é crítico.
- **Dados móveis caros**: modo "Economia de dados" (`Save-Data`/`navigator.connection.saveData`) DEVE desligar o 3D pesado automaticamente.
- **Exemplos locais**: metas de exemplo e cenas usam situações brasileiras (Pix, boletos, feriadão, Black Friday, consulta no SUS/convênio, aniversário da avó).

## 6.3 Jobs-to-be-done

| Quando… | Eu quero… | Para que… |
|---|---|---|
| Minha caixa de entrada explode | Alguém que separe o que importa | Eu não perca nada sem gastar a noite nisso |
| Tenho uma viagem no feriado | Comparar e reservar sem abrir 12 abas | Eu economize tempo e dinheiro |
| Quero economizar | Ver onde meu dinheiro vaza e cortar | Eu bata minha meta do mês |
| Quero voltar a treinar | Um plano que se adapte à minha rotina | Eu realmente mantenha o hábito |
| Tenho medo de dar acesso | Aprovar tudo antes de acontecer | Eu fique tranquilo |

## 6.4 Metas de exemplo (chips do hero, PT-BR)

1. "Economizar R$ 500 este mês"
2. "Planejar o feriadão em Floripa"
3. "Organizar minha caixa de entrada"
4. "Voltar a correr 3x por semana"
5. "Não esquecer nenhum aniversário"
6. "Achar o melhor preço de um tênis de corrida"

Cada chip mapeia para uma "rota" pré-renderizada (ver 8.2), alterando sutilmente a primeira estação.

<div class="pagebreak"></div>

# 7. Arquitetura da experiência e mapa de estações

## 7.1 Estrutura geral

A página é composta por **três camadas sobrepostas**, sincronizadas pelo mesmo valor de progresso `p`:

| Camada | Tecnologia | Conteúdo | Interação |
|---|---|---|---|
| **L0 — Mundo** | WebGL2/WebGPU (canvas fixo, `position: fixed`, `z-index: 0`) | Caminho diagonal, dioramas, Muse, luz | Indireta (olhar para o cursor, reações) |
| **L1 — Conteúdo** | HTML/CSS semântico | Títulos, textos, CTAs, formulários, links | Total (é a fonte de verdade para SEO e a11y) |
| **L2 — Interface fixa** | HTML | Navegação, "passaporte" de cadastro flutuante, controle de movimento, progresso | Total |

O documento é uma página de **rolagem vertical comum**. A diagonal é obtida projetando o progresso vertical num vetor inclinado (seção 10).

## 7.2 Mapa de estações

| Estação | Nome interno | Faixa de p | Altura (vh) desktop | Ato | Luz |
|---|---|---|---|---|---|
| 0 | Despertar | 0,000–0,000 | (estado inicial) | I | Amanhecer |
| 1 | Hero · "Dê uma meta" | 0,000–0,070 | 100 | I | Amanhecer |
| 2 | Vida inteira · 6 domínios | 0,070–0,260 | 260 | I | Manhã |
| 3 | O quarto do Muse · VM Segura | 0,260–0,360 | 140 | II | Meio-dia (vidro) |
| 4 | Rio de balões · Comunicação | 0,360–0,450 | 120 | II | Tarde |
| 5 | O portão · Controle e auditoria | 0,450–0,560 | 150 | II | Fim de tarde |
| 6 | As cascas · Confiança | 0,560–0,640 | 110 | II | Pôr do sol → noite |
| 7 | O pássaro · Proatividade | 0,640–0,730 | 120 | III | Noite |
| 8 | A oficina · Apps e ferramentas | 0,730–0,830 | 130 | III | Noite → madrugada |
| 9 | A bifurcação · Tour, blog, empresas | 0,830–0,920 | 110 | III | Madrugada |
| 10 | Chegada · "Quer testar o Muse?" | 0,920–1,000 | 100 | III | Amanhecer (novo dia) |
| — | Rodapé (chão) | 1,000 | 40 | — | Amanhecer |

Altura total desktop ≈ 1.380 vh. Mobile ≈ 1.150 vh (cenas comprimidas; ver 10.6).

## 7.3 Fluxo do usuário

```mermaid
flowchart TD
  A["Chega na muse.ai"] --> B{"Reduced motion ou Save-Data?"}
  B -- Sim --> C["Versão editorial estática (mesma copy, mesmos CTAs)"]
  B -- Não --> D["Hero HTML + Muse poster (imagem)"]
  D --> E["3D carrega em segundo plano e substitui o poster"]
  E --> F{"Digita ou escolhe uma meta?"}
  F -- Sim --> G["Bandeira com a meta é fincada; jornada personalizada"]
  F -- Não --> H["Jornada padrão"]
  G --> I["Scroll pela jornada"]
  H --> I
  I --> J{"Clica em CTA (hero, passaporte, final)"}
  J --> K["Fluxo Conta Meta com meta pré-preenchida"]
  K --> L["Onboarding do Muse: primeira mensagem = meta digitada"]
  C --> J
```

## 7.4 Pontos de conversão na jornada

| Ponto | Local | Componente | Prioridade |
|---|---|---|---|
| C1 | Hero | Formulário inline (celular/e-mail) + "Continuar com Conta Meta" | P0 |
| C2 | Global (após p > 0,07) | **Passaporte**: pílula flutuante "Comece com sua meta →" | P0 |
| C3 | Estação 4 | "Falar com o Muse no WhatsApp" (mobile) / QR (desktop) | P1 |
| C4 | Estação 5 | Pós-aprovação: "Gostou de estar no controle? Crie seu Muse" | P1 |
| C5 | Estação 9 | Portas: Tour, Blog, Empresas | P2 |
| C6 | Estação 10 | Formulário final + badges App Store / Google Play / Mac | P0 |

<div class="pagebreak"></div>

# 8. Especificação estação por estação

Cada estação segue o mesmo template: **objetivo · copy · layout · Muse · câmera · interações · conversão · acessibilidade · critérios de aceite**.

---

## 8.0 Estação 0 — Despertar

**Objetivo:** primeiro frame instantâneo e encantador, sem tela de carregamento.

- **Comportamento:** o HTML do hero é renderizado no servidor (SSR) com uma **imagem-poster** (`AVIF`, ≤ 60 KB, `fetchpriority="high"`) do Muse sentado de olhos fechados, atrás do título. Quando o bundle 3D termina de carregar e o primeiro frame WebGL está pronto, o canvas faz *crossfade* de 400 ms sobre o poster no **mesmo enquadramento exato** (pixel-match ± 2 px).
- **Animação de entrada (3D):** o Muse abre os olhos (piscar duplo), olha para o cursor/centro, ajeita o fone com a mão direita (1,6 s total).
- **NÃO DEVE** haver preloader, barra de porcentagem ou bloqueio de scroll.

**Critérios de aceite**
- Dado um 4G lento simulado, quando a página carrega, então o título, a copy e o formulário estão visíveis e utilizáveis antes de qualquer requisição de assets 3D.
- O crossfade poster → 3D não gera CLS (> 0) nem "salto" perceptível do personagem.

---

## 8.1 Estação 1 — Hero · "Dê uma meta"

**Objetivo:** comunicar a promessa principal em 3 segundos e capturar intenção.

**Copy**
- Eyebrow: "Seu agente pessoal de IA, da Meta"
- H1: **"Muse, a IA que resolve tudo para você"**
- Verbo rotativo abaixo do H1 (substitui "tudo" visualmente em animação, mantendo o H1 íntegro para SEO): "organiza seu e-mail · faz reservas · compra para você · economiza seu dinheiro · cuida da sua agenda · monta seus treinos"
- Campo de meta (label visível): "Qual é a sua meta?" · placeholder rotativo com as metas da 6.4
- Chips: 4 metas de exemplo (desktop), 3 roláveis (mobile)
- Formulário: "Celular ou e-mail" + botão **"Continuar"** · abaixo: "Cadastrar-se com sua Conta Meta" · microcopy legal original sobre SMS e "Saiba mais"

**Layout desktop (1440 × 900 referência)**
- Grade de 12 colunas, margem 80 px. H1 nas colunas 1–8, alinhado à esquerda, tamanho `display-xl` (seção 12).
- O Muse 3D fica **atrás do H1**, ocupando colunas 6–11, com a cabeça na altura da segunda linha do título. **Composição em profundidade:** a parte inferior do corpo é ocluída pelas letras (o texto está em L1, sobre o canvas); a cabeça aparece entre as palavras. Para o efeito "espiar pelo o", o "o" de "resolve" recebe uma máscara (`mask-image` radial) que revela o olho do Muse quando ele se inclina — **apenas decorativo**, o glifo continua no DOM.
- Formulário nas colunas 1–5, abaixo do campo de meta.
- O caminho diagonal começa sob os pés do Muse e sai pelo canto inferior direito, convidando o olhar a descer.
- Indicador de scroll: pegadas animadas apontando a diagonal + texto "Role para acompanhar o Muse".

**Layout mobile (390 × 844 referência)**
- Ordem: eyebrow → H1 (3 linhas) → Muse (40% da altura, atrás da 3ª linha) → campo de meta → chips → formulário.
- O formulário DEVE estar visível sem rolar em 390 × 844 com o campo de meta recolhido em chip único "＋ Adicionar uma meta" que expande ao toque. [Decisão a validar em teste: campo aberto vs. recolhido.]

**Muse**
- Estado inicial: `idle_stand` com respiração (escala do tórax ± 1,5%, 3,2 s), piscar aleatório a cada 2,5–6 s.
- Olhar segue o cursor (desktop) com limite de ±35° de yaw e ±15° de pitch, suavização crítica de 0,25 s.
- Ao digitar no campo de meta: o Muse inclina a cabeça e "escuta" (fones brilham em azul suave, 2 Hz).
- Ao enviar/escolher meta: o Muse finca uma **bandeirinha** no chão com o texto da meta (texto renderizado como textura dinâmica via canvas 2D → `CanvasTexture`, máx. 48 caracteres, quebra em 2 linhas) e dá o primeiro passo na diagonal.
- Hover no botão "Continuar": o Muse aponta para o botão (`gesture_point`, 0,8 s), uma vez por sessão.

**Câmera:** isométrica suave (ortográfica com FOV equivalente; ver 11.3), pitch 28°, yaw −32°. Enquadramento estático até p = 0,02, depois inicia o *dolly* diagonal.

**Interações e regras**
- A meta digitada é salva em `sessionStorage` (`muse.passo.goal`), nunca enviada ao servidor antes do clique em "Continuar" e do consentimento implícito do fluxo de login.
- Filtro de conteúdo local (lista de bloqueio leve) impede que a bandeira exiba termos ofensivos; se acionado, a bandeira mostra "Minha meta" genérico.
- Os verbos rotativos param quando o usuário foca o campo de meta ou o formulário (WCAG 2.2.2).

**Conversão:** C1. Ao clicar "Continuar", o payload `{ goal, goalSource: "typed" | "chip" | "none", route }` é anexado ao `state` do fluxo de login (ver 13.4).

**Acessibilidade:** campo de meta com `<label>` visível; chips são `<button aria-pressed>`; a animação de verbos tem botão de pausa e respeita reduced motion; o canvas tem `aria-hidden="true"` e uma descrição textual equivalente em `<p class="sr-only">` ("Ilustração: o Muse, um personagem de pelúcia com fones de ouvido, se prepara para caminhar.").

**Critérios de aceite**
- O H1 é o primeiro heading da página e contém exatamente "Muse, a IA que resolve tudo para você".
- Com JS desabilitado, o formulário funciona (POST para o endpoint atual de login).
- A meta digitada aparece na bandeira em ≤ 300 ms após o envio.
- Hover no CTA dispara `gesture_point` no máximo 1× por sessão.

---

## 8.2 Estação 2 — "Criado para acompanhar toda a sua vida"

**Objetivo:** provar amplitude — o Muse ajuda em todas as áreas da vida — através de ação, não lista.

**Copy**
- H2: **"Criado para acompanhar toda a sua vida"**
- Lead: "Dê ao Muse uma meta ou tarefa, e ele cuida do resto: economizar dinheiro, cuidar da saúde, fazer compras inteligentes e até fortalecer seus relacionamentos."
- Seis micro-cards (um por domínio), cada um com um título de 2–4 palavras e uma "tarefa concluída" em formato de notificação do app:

| Domínio | Objeto gigante | Ação do Muse | Notificação exibida |
|---|---|---|---|
| E-mail | Envelope-prédio | Abre o envelope, separa cartas em 3 pilhas (Importante / Depois / Lixo) | "Organizei 214 e-mails. 6 precisam de você." |
| Viagens | Avião de papel gigante | Embarca, compara 3 rotas em placas flutuantes | "Achei voos para Floripa R$ 312 mais baratos. Quer que eu reserve?" |
| Compras | Carrinho | Coloca o tênis azul (ícone oficial) no carrinho, compara 4 lojas | "Melhor preço encontrado. Aguardando sua aprovação." |
| Dinheiro | Cofrinho | Sacode o cofrinho, moedas caem num gráfico que sobe | "Cancelei 2 assinaturas que você não usa: +R$ 79/mês." |
| Agenda | Calendário-escadaria | Sobe os degraus-dias, move blocos de compromisso | "Remarquei o dentista para não bater com a reunião." |
| Saúde | Tênis de corrida | Calça o tênis, faz um alongamento fofo | "Seu plano da semana: 3 corridas de 25 min." |

> [!NOTE]
> Todas as notificações que envolvem gasto terminam em **pergunta** ou em **"aguardando sua aprovação"** — consistência com o pilar de controle desde a primeira estação.

**Layout:** os seis dioramas ficam ao longo da diagonal, alternando lados (esquerda/direita do caminho). O texto de cada card em L1 aparece no lado oposto ao diorama. Em desktop, cada domínio ocupa ~40 vh; em mobile ~35 vh, com o card sobreposto em baixo, fundo `surface-glass`.

**Muse:** `walk` sincronizado (seção 9.6). Em cada diorama, entre p_início+30% e p_início+70% da sub-faixa, executa a animação de ação específica (`act_mail`, `act_travel`, `act_shop`, `act_money`, `act_calendar`, `act_fitness`). As ações são **scrubbed** (tempo da animação = função do scroll), não disparadas: rolar para trás desfaz a ação.

**Personalização pela meta:** se a meta do hero corresponde a um domínio (classificador por palavras-chave local, ver 15.6), aquele diorama recebe a bandeira do usuário e uma notificação reescrita com o texto da meta (template: "Comecei: {meta}. Primeiro passo pronto."). Ele também é movido para a primeira posição da sequência.

**Critérios de aceite**
- Rolar para trás reverte todas as ações sem saltos.
- Cada card tem heading `h3` e é lido em ordem lógica por leitor de tela, independente da posição visual.
- O tênis, envelope, avião, carrinho, cofrinho e calendário reproduzem fielmente os ícones oficiais (validação de brand).

---

## 8.3 Estação 3 — O quarto do Muse · VM Segura

**Objetivo:** tornar compreensível e desejável "seu próprio computador na nuvem".

**Copy**
- H2: **"Cada usuário recebe seu próprio computador na nuvem para colaborar com seu Muse."**
- Corpo: "A VM Segura do Muse é um computador Linux persistente e isolado, com um navegador completo que você e seu agente podem usar para concluir tarefas — e você pode intervir a qualquer momento. É o seu computador e o seu navegador, com armazenamento, CPU e memória para lidar com trabalho de verdade."
- Rótulos flutuantes (specs): "Persistente" · "Isolada" · "Navegador completo" · "Você intervém quando quiser"
- Botão de demonstração: **"Assumir o controle"**

**Cena:** o caminho entra num **cubo de vidro** (aresta ≈ 3× a altura do Muse), com caixilhos finos em azul `blue-500` a 30% de opacidade. Dentro: a mesa, a cadeira laranja, a planta e o laptop da imagem oficial — **a imagem OG ganha vida em 3D**. Janelas de navegador (planos com textura de UI estilizada) flutuam ao redor do Muse, mostrando uma tarefa em andamento (comparação de passagens).

**Muse:** entra no cubo (`walk` → `sit_down`), digita no laptop (`type_loop`). Quando o visitante clica "Assumir o controle": o Muse tira as mãos do teclado, gira na cadeira para a câmera, faz um gesto de "fique à vontade" (`gesture_offer`) e um **cursor grande** aparece sob o controle do mouse do visitante dentro da janela de navegador simulada por 6 s (ele pode clicar em 2 hotspots: "Escolher este voo" / "Ver outro"). Depois o Muse retoma, com um balão: "Anotado. Continuo daqui?" + botões "Continuar" (retoma) .

**Câmera:** dolly entra no cubo atravessando o vidro (reflexo e refração simplificados; ver 11.4); pitch reduz para 18° para um enquadramento mais íntimo.

**Critérios de aceite**
- A demo "Assumir o controle" é operável por teclado (Tab para hotspots, Enter para ativar, Esc para devolver).
- Nenhuma UI simulada pode parecer um site real de terceiro (marcas fictícias ou parceiros com autorização).
- Em reduced motion, a demo vira uma sequência de 3 imagens com legenda.

---

## 8.4 Estação 4 — Rio de balões · Comunicação natural

**Objetivo:** mostrar que não é preciso aprender nada — é só mandar mensagem.

**Copy**
- H2: **"Desenvolvido com base na forma como você já se comunica"**
- Corpo: "Converse com seu agente do jeito que você conversa com qualquer pessoa: no app Muse no celular, no Mac ou direto no WhatsApp. Por mensagem ou por voz. Não precisa aprender nada — é só dizer ao Muse o que você quer."
- CTA C3: mobile "Falar com o Muse no WhatsApp" (deep link oficial [VALIDAR número/link]); desktop: QR "Aponte a câmera para falar no WhatsApp"

**Cena:** o caminho é interrompido por um rio de luz azul. Balões de conversa flutuam como plataformas. O Muse pula de balão em balão (`hop`, 4 saltos, scrubbed). Cada balão representa um canal e contém uma mensagem real de exemplo:

| Balão | Estilo | Mensagem |
|---|---|---|
| WhatsApp | Verde característico (estilizado, não a marca) [VALIDAR uso de marca WhatsApp — é da Meta] | "Muse, lembra de pagar o boleto da luz sexta?" |
| App Muse (celular) | Branco com M azul | "Me acha um presente pra minha avó até R$ 150" |
| Mac | Janela de desktop | "Resume as 3 planilhas do orçamento" |
| Voz | Forma de onda | 🎙️ "Reserva uma mesa pra dois sábado às 20h" (onda animada) |

**Bizarro calibrado:** a cena inteira inclina +4° extras na diagonal enquanto o Muse pula ("gravidade diagonal"); volta ao normal ao sair.

**Muse:** nos saltos, os fones brilham na cor do canal. No balão de voz, o Muse fala (boca simples em `blendshape` `mouth_talk`, sem áudio por padrão; áudio opcional com botão de som — nunca autoplay).

**Critérios de aceite**
- O deep link do WhatsApp abre o app no Android e iOS testados (seção 21).
- O QR é gerado no cliente, com texto alternativo contendo a URL.

---

## 8.5 Estação 5 — O portão · Controle e auditoria

**Objetivo:** a cena-assinatura. O visitante **vive** o controle do Muse.

**Copy**
- H2: **"Mantenha o controle das ações do seu agente"**
- Corpo: "Aprove as ações que o seu agente realizar em seu nome antes que elas aconteçam, como enviar e-mails e fazer compras. Veja um registro de auditoria completo de tudo o que ele fez — e do que está planejando fazer."
- Card de aprovação (UI fiel ao padrão do app [VALIDAR]):
  - Título: "Posso comprar?"
  - Item: "Tênis de corrida azul · Tam. 40" · "R$ 389,90" · "Loja: melhor preço entre 4"
  - Botões: **"Aprovar"** (primário) · "Agora não" (secundário)
- Pós-aprovação: "Pronto. E ficou registrado." · CTA C4: "Gostou de estar no controle? Crie seu Muse →"

**Cena:** o caminho chega a uma **catraca/portão** macio, de pelúcia azul. O Muse para, vira para a câmera e segura o card de aprovação (o card é HTML em L1, posicionado sobre as mãos dele via projeção 3D→2D a cada frame; ver 15.5).

**Mecânica de "scroll gate" suave:**
- Ao atingir p = 0,49, o Muse para (o scroll continua livre; o **mundo** para de avançar e o conteúdo de L1 continua rolando normalmente).
- Se o visitante clicar "Aprovar": portão abre, o Muse comemora (`celebrate_small`), e o mundo "alcança" o scroll com uma interpolação de 900 ms.
- Se clicar "Agora não": o Muse faz um aceno positivo ("Tudo bem!"), guarda o tênis, e o portão abre mesmo assim (nunca punir a recusa — isso é parte da mensagem: **dizer não é uma opção respeitada**).
- Se não clicar e continuar rolando: após 40 vh de scroll sem interação, o portão abre sozinho com o Muse dizendo "Vou esperar sua resposta no app 😉". **Nunca há bloqueio de scroll.**

**Trilha de auditoria (pegadas):**
- A partir do hero, cada passo do Muse deixa uma pegada (decal instanciado, máx. 400 instâncias, fade após 30 m de distância).
- Nesta estação, a câmera faz um *pull-back* revelando o caminho percorrido. As pegadas das ações-chave **acendem** e mostram rótulos em L1 em formato de log:

```
08:02  Organizou 214 e-mails ............. concluído
08:15  Comparou voos para Floripa ........ aguardando você
08:31  Cancelou 2 assinaturas ............ aprovado por você
08:47  Remarcou o dentista ............... concluído
09:03  Comprar tênis azul ................ aprovado por você ✓
09:04  Próximo: montar treino da semana .. planejado
```

- Essa lista é um `<ol>` real, legível, com `<time>` em cada item.

**Critérios de aceite**
- O scroll do documento NUNCA é bloqueado ou desacelerado artificialmente.
- O card de aprovação é focável e anunciado como `role="dialog"` não modal (`aria-modal="false"`), com título.
- "Agora não" leva a um desfecho positivo, nunca a uma mensagem de culpa.
- A trilha de auditoria é renderizada em HTML mesmo sem WebGL.

---

## 8.6 Estação 6 — As cascas · "Um agente em quem você pode confiar"

**Objetivo:** prova de segurança, sem jargão.

**Copy**
- H2: **"Um agente em quem você pode confiar, com opções que você controla"**
- Corpo: "A Meta criou o Muse do zero para ser seguro e privado. Seu Muse roda na própria máquina virtual segura e dedicada, protegido por camadas de defesa, e confirma com você antes de ações importantes, como enviar um e-mail ou fazer uma compra."
- Rótulos das camadas (um por casca, de dentro para fora) [VALIDAR nomenclatura com Security]: "VM dedicada e isolada" · "Permissões que você define" · "Aprovação antes de agir" · "Registro de tudo" · "Proteções da Meta"
- Link: **"Veja como o Muse protege você →"** (https://muse.ai/security-and-privacy)

**Cena:** câmera sai do chão e sobe. O cubo de vidro da estação 3 reaparece em miniatura; cinco cascas translúcidas (esferas facetadas suaves, material *frosted glass*) se fecham uma a uma ao redor dele, sincronizadas com o scroll. O céu faz a transição pôr do sol → noite: a interface alterna de tema claro para **tema escuro `#17171A`** (transição de cor de L1 via CSS custom properties interpoladas por scroll — ver 10.5).

**Muse:** dentro do cubo, acena e coloca o fone, tranquilo. Pequeno detalhe: um cobertor aparece no ombro dele quando a noite chega.

**Critérios de aceite**
- A troca de tema mantém contraste AA em todos os estados intermediários (testar a cada 10% da transição).
- Os rótulos das cascas são uma lista HTML; a visualização é decorativa.

---

## 8.7 Estação 7 — O pássaro · Proatividade

**Objetivo:** mostrar que o Muse não espera ordens: ele volta com ideias.

**Copy**
- H2: **"Ajuda proativamente com suas metas e sugere ideias"**
- Corpo: "O Muse ajuda você a manter tudo em ordem, tira o peso de tarefas e projetos e transforma metas de longo prazo em progresso real. Ele aprende com as conversas, reflete sobre o que importa e fica cada vez mais esperto — voltando com ideias feitas para as suas necessidades reais, prontas para colocar em prática sob a sua orientação."
- Bilhetes-ideia (3, desdobram do origami):
  1. "Seu seguro do carro vence em 12 dias. Quer que eu compare 5 cotações?"
  2. "Você correu 3x esta semana. Que tal subir para 30 min?"
  3. "Aniversário da sua avó domingo. Separei 3 presentes até R$ 150."

**Cena:** noite estrelada. O Muse senta numa pedra-almofada e dobra um **pássaro de origami laranja** (o mesmo da imagem oficial), que sai voando para fora do quadro. Alguns vh depois, o pássaro **volta** trazendo um bilhete, que se desdobra numa notificação HTML. Repete 3×, cada volta com uma ideia diferente. Se o visitante tiver digitado uma meta, a 3ª ideia é derivada dela (template).

**Muse:** `sit_rock`, `fold_origami` (scrubbed), `look_up_follow` (segue o pássaro com a cabeça).

**Critérios de aceite**
- Ideias derivadas da meta são geradas apenas por templates locais (sem chamada a modelo de IA na v1).
- O bilhete é lido por leitor de tela como `<aside>` com `aria-label="Ideia do Muse"`.

---

## 8.8 Estação 8 — A oficina · Apps e ferramentas próprias

**Objetivo:** conectores com controle granular e a capacidade única de criar ferramentas.

**Copy**
- H2: **"Conecta-se aos seus apps e cria as próprias ferramentas"**
- Corpo: "Conecte os apps que você usa todo dia, como e-mail, calendário e Instagram. Você decide o que o seu agente pode ver e o que ele pode fazer. E se uma tarefa precisar de uma ferramenta que não existe, o Muse cria a ferramenta para você."
- Painel de permissões (demo interativa): 3 linhas — E-mail · Calendário · Instagram — cada uma com dois toggles: **"Ver"** e **"Fazer"**.
- Ferramenta criada (cartão): "Nova ferramenta: Rastreador de Pix do condomínio · criada pelo Muse em 4 s"

**Cena (madrugada):** bancada de oficina iluminada por luminária. Na parede, três tomadas grandes com plugues correspondentes aos apps. Quando o visitante liga um toggle "Ver", o plugue entra na tomada e acende um fio azul que vai até o laptop do Muse; "Fazer" acende um segundo fio, mais grosso. Desligar desconecta fisicamente (com um "pop" visual). Na segunda metade da estação, o Muse pega folhas de papel, dobra e monta uma ferramenta nova (uma chave inglesa de origami que se transforma em um ícone de app), que é "pendurada" no painel de ferramentas.

**Regra de coerência:** "Fazer" não pode ser ligado sem "Ver" (o toggle "Fazer" liga "Ver" automaticamente; desligar "Ver" desliga "Fazer").

**Critérios de aceite**
- Toggles são `<button role="switch" aria-checked>` com rótulo completo ("Permitir que o Muse veja seu e-mail").
- Estado dos toggles NÃO é persistido nem enviado (é demonstração); aviso visível: "Demonstração — no app, você configura isso com segurança."

---

## 8.9 Estação 9 — A bifurcação · Tour, blog e empresas

**Objetivo:** distribuir intenções secundárias sem perder o fluxo principal.

**Copy**
- H2: **"Saiba mais sobre o Muse"**
- Sub: "Explore as escolhas por trás do Muse e como ele foi feito para merecer sua confiança."
- Três portas (cards):
  1. **"Aproveite ao máximo seu Muse"** — "Um tour guiado, da primeira meta até a conclusão." → Tour
  2. **"Como criamos o Muse"** — "Quando o Muse funciona, parece mágica. Estas são as escolhas de produto por trás disso." → /blog/how-we-designed-muse
  3. **"Muse para empresas"** — "O agente de IA que trabalha para sua pequena empresa e mantém tudo andando entre as suas decisões." → /business
- Link adicional: "Como incorporamos segurança no Muse" → /blog/security-and-safety-for-ai-agents-our-approach-with-muse · "Leia mais no blog do Muse" → /blog

**Cena:** o caminho se divide em três trilhas que levam a três portas com forma de ícone de app (quadrado arredondado). Hover em uma porta faz ela entreabrir e emitir luz; o Muse olha para ela. Clique: a câmera faz um *push-in* rápido (350 ms) pela porta antes da navegação (View Transition; ver 15.7). O Muse **sempre** segue pela trilha central, que continua até a chegada.

**Critérios de aceite**
- Navegação funciona com clique do meio / Ctrl+clique (abre em nova aba sem animação).
- A animação de push-in não atrasa a navegação em mais de 350 ms.

---

## 8.10 Estação 10 — Chegada · "Quer testar o Muse?"

**Objetivo:** fechar a jornada com emoção e o CTA mais forte da página.

**Copy**
- Se o visitante digitou meta: H2 **"Sua meta já tem o primeiro passo."** · Sub: "“{meta}” — o Muse está pronto para continuar. É só entrar."
- Sem meta: H2 **"Quer testar o Muse?"** · Sub: "Dê a primeira meta. O Muse dá os passos."
- Formulário completo (igual ao hero) + "Cadastrar-se com sua Conta Meta"
- Badges: App Store · Google Play · Mac · WhatsApp
- Microcopy: "Grátis para começar." [VALIDAR planos]

**Cena:** amanhecer de um novo dia. O caminho termina num ponto alto, de onde se vê toda a trilha percorrida, com as pegadas brilhando suavemente. A bandeira do usuário está fincada no topo. O Muse senta na mesa com o laptop — **recriando exatamente a imagem OG** — vira para a câmera e acena. Ao hover no CTA: o Muse vira o laptop para o visitante, mostrando a tela "Meta: {meta} · Passo 1 ✓".

**Ao clicar em "Continuar":** o Muse faz `celebrate_big` (pulinho, confete de origami — 1,2 s, não bloqueante: a navegação ocorre em paralelo, sem esperar a animação).

**Rodapé (o chão):** © Meta 2026 · Política de Privacidade · Política de Cookies · Termos · seletor de idioma. Easter egg: se o visitante rolar até o fim e esperar 5 s, o Muse deita no chão do rodapé e dorme (`sleep_loop`, "zzz" em origami).

**Critérios de aceite**
- A pose final do Muse corresponde à composição da imagem OG (validação visual por Brand).
- O CTA final funciona idêntico ao do hero, e o evento de analytics distingue a origem (`cta_location: "final"`).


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
