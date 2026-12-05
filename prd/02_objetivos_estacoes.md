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
