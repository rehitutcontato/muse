export interface DomainItem {
  id: 'mail' | 'travel' | 'shop' | 'money' | 'calendar' | 'fitness';
  title: string;
  subtitle: string;
  objectLabel: string;
  toast: string;
  status: 'concluído' | 'aguardando você' | 'aprovado por você';
  icon: string;
}

export interface AuditEntry {
  time: string;
  action: string;
  status: 'concluído' | 'aguardando você' | 'aprovado por você' | 'planejado';
}

export const COPY_PT_BR = {
  brand: {
    name: 'Muse',
    tagline: 'Você dá a meta. O Muse dá os passos.',
    disclaimerShort: 'Conceito experimental independente · Não afiliado à Meta',
    disclaimerFull:
      'Projeto independente de estudo e portfólio inspirado no universo público do Muse (muse.ai). Não é um site oficial da Meta Platforms, Inc. e não coleta nem envia credenciais reais.',
  },
  nav: {
    skipToSignup: 'Pular para o cadastro',
    links: [
      { label: 'Como funciona', href: '#vida' },
      { label: 'VM Segura', href: '#vm-segura' },
      { label: 'Controle', href: '#controle' },
      { label: 'Segurança', href: '#confianca' },
      { label: 'Saiba mais', href: '#saiba-mais' },
    ],
    motionReduce: 'Reduzir movimento',
    motionFull: 'Ativar 3D',
    soundOn: 'Som ligado',
    soundOff: 'Som',
    login: 'Entrar',
    start: 'Testar demo',
  },
  hero: {
    eyebrow: 'Seu agente pessoal de IA · Conceito experimental PASSO',
    h1: 'Muse, a IA que resolve tudo para você',
    verbs: [
      'organiza seu e-mail',
      'faz reservas',
      'compra para você',
      'economiza seu dinheiro',
      'cuida da sua agenda',
      'monta seus treinos',
    ],
    goalLabel: 'Qual é a sua meta?',
    goalHint: 'Digite um objetivo — o Muse finca sua bandeira no caminho e personaliza a jornada.',
    goalPlaceholders: [
      'Economizar R$ 500 este mês...',
      'Planejar o feriadão em Floripa...',
      'Organizar minha caixa de entrada...',
      'Voltar a correr 3x por semana...',
    ],
    goalChips: [
      { label: 'Economizar R$ 500 este mês', route: 'money' as const },
      { label: 'Planejar o feriadão em Floripa', route: 'travel' as const },
      { label: 'Organizar minha caixa de entrada', route: 'mail' as const },
      { label: 'Voltar a correr 3x por semana', route: 'fitness' as const },
    ],
    goalSubmit: 'Fincar meta',
    contactLabel: 'Celular ou e-mail (simulação)',
    contactPlaceholder: '(11) 99999-0000 ou voce@email.com',
    contactRequired: '(obrigatório)',
    ctaPrimary: 'Continuar',
    ctaSecondary: 'Cadastrar-se com sua Conta Meta (demo)',
    smsNotice:
      'Modo experimental: nenhum dado é enviado a servidores externos. Ao continuar, você testa o onboarding simulado do Muse com sua meta.',
    scrollHint: 'Role para acompanhar o Muse',
    srDescription:
      'Ilustração interativa: o Muse, um personagem de pelúcia bege com fones de ouvido, está atrás do título pronto para caminhar na diagonal conforme você rola a página.',
  },
  life: {
    id: 'vida',
    h2: 'Criado para acompanhar toda a sua vida',
    lead: 'Dê ao Muse uma meta ou tarefa, e ele cuida do resto: economizar dinheiro, melhorar sua saúde, fazer compras inteligentes e até fortalecer seus relacionamentos.',
    srDescription:
      'Ilustração: o Muse caminha por seis objetos gigantes — um envelope, um avião de papel, um carrinho de compras, um cofrinho, um calendário-escadaria e um tênis de corrida — executando uma tarefa em cada parada.',
    domains: [
      {
        id: 'mail',
        title: 'Caixa de entrada em ordem',
        subtitle: 'Triagem automática com destaque só no que exige resposta sua.',
        objectLabel: 'Envelope gigante',
        toast: 'Organizei 214 e-mails. 6 precisam de você.',
        status: 'concluído',
        icon: 'mail',
      },
      {
        id: 'travel',
        title: 'Viagem sem 12 abas abertas',
        subtitle: 'Compara horários, escalas e tarifas e devolve as melhores opções.',
        objectLabel: 'Avião de papel',
        toast: 'Achei voos para Floripa R$ 312 mais baratos. Quer que eu reserve?',
        status: 'aguardando você',
        icon: 'travel',
      },
      {
        id: 'shop',
        title: 'O melhor preço, sem caçar',
        subtitle: 'Monitora lojas, frete e cupom antes de pedir sua aprovação.',
        objectLabel: 'Carrinho de compras',
        toast: 'Melhor preço encontrado no tênis azul. Aguardando sua aprovação.',
        status: 'aguardando você',
        icon: 'shop',
      },
      {
        id: 'money',
        title: 'Dinheiro que para de vazar',
        subtitle: 'Encontra cobranças esquecidas e acompanha suas metas do mês.',
        objectLabel: 'Cofrinho',
        toast: 'Cancelei 2 assinaturas que você não usa: +R$ 79/mês.',
        status: 'aprovado por você',
        icon: 'money',
      },
      {
        id: 'calendar',
        title: 'Agenda que se resolve',
        subtitle: 'Reorganiza conflitos e envia convites sem vaivém infinito.',
        objectLabel: 'Calendário-escadaria',
        toast: 'Remarquei o dentista para não bater com a reunião.',
        status: 'concluído',
        icon: 'calendar',
      },
      {
        id: 'fitness',
        title: 'Treino que cabe na rotina',
        subtitle: 'Adapta dias e intensidade à sua agenda real da semana.',
        objectLabel: 'Tênis de corrida',
        toast: 'Seu plano da semana: 3 corridas de 25 min.',
        status: 'concluído',
        icon: 'fitness',
      },
    ] satisfies DomainItem[],
  },
  vm: {
    id: 'vm-segura',
    h2: 'Cada usuário recebe seu próprio computador na nuvem para colaborar com seu Muse.',
    body: 'A VM Segura do Muse é um computador Linux persistente e isolado, com um navegador completo que você e seu agente podem usar para concluir tarefas, permitindo sua intervenção a qualquer momento. É o seu computador e o seu navegador, com armazenamento, CPU e memória para lidar com o trabalho real.',
    specs: ['Linux persistente', 'Isolada por usuário', 'Navegador completo', 'Você intervém quando quiser'],
    takeoverBtn: 'Assumir o controle',
    releaseBtn: 'Devolver para o Muse',
    museOffer: 'Fique à vontade. O mouse é seu!',
    museResume: 'Anotado. Continuo daqui?',
    browserTitle: 'Navegador da VM Segura · Comparador de Voos',
    hotspots: [
      { id: 'flight-a', label: 'Escolher voo das 09h40 (R$ 489)', result: 'Voo das 09h40 fixado no plano!' },
      { id: 'flight-b', label: 'Ver opção noturna (R$ 412)', result: 'Opção das 21h15 comparada e salva!' },
    ],
    srDescription:
      'Ilustração: o Muse entra num cubo de vidro translúcido com mesa, cadeira laranja, planta e laptop, trabalhando com janelas de navegador flutuantes.',
  },
  communication: {
    id: 'comunicacao',
    h2: 'Desenvolvido com base na forma como você já se comunica',
    body: 'Converse com seu agente da mesma forma que você troca mensagens com outras pessoas, usando o app Muse no celular, no Mac ou diretamente no WhatsApp — por texto ou voz. Não é necessário aprender nada. Basta dizer ao Muse o que você quer fazer.',
    channels: [
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        accent: '#25D366',
        message: '“Muse, lembra de pagar o boleto da luz sexta?”',
        reply: 'Anotado! Te aviso sexta às 9h e já deixo o código pronto.',
      },
      {
        id: 'mobile',
        name: 'App Muse (iOS / Android)',
        accent: '#0064E0',
        message: '“Me acha um presente pra minha avó até R$ 150”',
        reply: 'Separei 3 opções com entrega até sábado. Quer ver?',
      },
      {
        id: 'mac',
        name: 'App no Mac',
        accent: '#4F5BD5',
        message: '“Resume as 3 planilhas do orçamento da casa”',
        reply: 'Resumo pronto: alimentação caiu 11% e sobraram R$ 420.',
      },
      {
        id: 'voice',
        name: 'Modo de voz',
        accent: '#0082FB',
        message: '“Reserva uma mesa pra dois sábado às 20h”',
        reply: 'Encontrei vaga no bistrô favorito. Posso confirmar?',
      },
    ],
    whatsappCta: 'Testar conversa estilo WhatsApp',
    qrCaption: 'No produto final: QR direto para o WhatsApp oficial do Muse',
    srDescription:
      'Ilustração: o Muse atravessa um rio de luz pulando de balão de conversa em balão de conversa — WhatsApp, app no celular, Mac e modo de voz.',
  },
  control: {
    id: 'controle',
    h2: 'Mantenha o controle das ações do seu agente',
    body: 'Aprove as ações que seu agente realizar em seu nome antes que elas aconteçam, como enviar e-mails e fazer compras. Veja um registro de auditoria completo de tudo o que ele fez — e do que está planejando fazer.',
    card: {
      badge: 'Aprovação necessária',
      title: 'Posso comprar?',
      item: 'Tênis de corrida azul · Tam. 40',
      price: 'R$ 389,90',
      detail: 'Melhor preço entre 4 lojas · Frete grátis',
      approveBtn: 'Aprovar',
      declineBtn: 'Agora não',
      approvedMsg: 'Pronto. Compra autorizada na simulação — e ficou registrada.',
      declinedMsg: 'Tudo bem! Dizer não faz parte do controle. Guardei para depois.',
      autoMsg: 'Sem pressa — vou esperar sua resposta no app.',
      ctaAfter: 'Gostou de estar no controle? Testar o Muse →',
    },
    auditTitle: 'Cada passo, registrado.',
    auditSubtitle: 'Cada pegada do Muse no caminho corresponde a uma entrada imutável do log.',
    auditEntries: [
      { time: '08:02', action: 'Organizou 214 e-mails', status: 'concluído' },
      { time: '08:15', action: 'Comparou voos para Floripa', status: 'aguardando você' },
      { time: '08:31', action: 'Cancelou 2 assinaturas sem uso', status: 'aprovado por você' },
      { time: '08:47', action: 'Remarcou o dentista', status: 'concluído' },
      { time: '09:03', action: 'Comprar tênis de corrida azul', status: 'aguardando você' },
      { time: '09:04', action: 'Próximo: montar treino da semana', status: 'planejado' },
    ] satisfies AuditEntry[],
    srDescription:
      'Ilustração: o Muse para diante de um portão azul e segura um cartão pedindo sua aprovação antes de comprar. Atrás dele, as pegadas no caminho acendem mostrando o log de auditoria.',
  },
  trust: {
    id: 'confianca',
    h2: 'Um agente em quem você pode confiar, com opções que você controla',
    body: 'A Meta criou o Muse do zero para ser seguro e privado. Seu Muse é executado na própria máquina virtual segura dedicada, protegido por camadas de defesa, e verifica com você antes de realizar ações importantes, como enviar um e-mail ou fazer uma compra.',
    layers: [
      { id: 1, title: 'VM dedicada e isolada', desc: 'Ambiente Linux exclusivo que não mistura dados entre usuários.' },
      { id: 2, title: 'Permissões que você define', desc: 'Controle granular entre “Ver” e “Fazer” em cada app conectado.' },
      { id: 3, title: 'Aprovação antes de agir', desc: 'Portão obrigatório para pagamentos, envios externos e ações críticas.' },
      { id: 4, title: 'Registro de tudo', desc: 'Auditoria com horário de cada ação executada e planejada.' },
      { id: 5, title: 'Camadas de defesa', desc: 'Proteções contra injeção de prompt, phishing e exfiltração.' },
    ],
    ctaLink: 'Veja como o Muse protege você →',
    srDescription:
      'Ilustração: ao cair da noite, cinco cascas translúcidas concêntricas se fecham suavemente ao redor do cubo do Muse.',
  },
  proactive: {
    id: 'proatividade',
    h2: 'Ajuda proativamente com suas metas e sugere ideias',
    body: 'O Muse ajuda você a manter tudo em ordem, tira o peso de tarefas e projetos e transforma metas de longo prazo em progresso real. Ele aprende com as conversas, reflete sobre o que importa e fica cada vez mais esperto, voltando com ideias baseadas nas suas necessidades reais e pronto para colocá-las em prática sob sua orientação.',
    ideas: [
      {
        tag: 'Finanças',
        title: 'Seguro do carro vence em 12 dias',
        body: 'Quer que eu compare 5 cotações mantendo sua cobertura atual?',
      },
      {
        tag: 'Saúde',
        title: 'Você correu 3x esta semana',
        body: 'Seu ritmo melhorou 8%. Que tal subir para 30 minutos na terça?',
      },
      {
        tag: 'Relacionamentos',
        title: 'Aniversário da sua avó domingo',
        body: 'Separei 3 ideias de presente até R$ 150 com entrega expressa.',
      },
    ],
    srDescription:
      'Ilustração: sob o céu estrelado, o Muse dobra um pássaro de origami laranja que voa e retorna trazendo bilhetes com ideias úteis.',
  },
  workshop: {
    id: 'apps',
    h2: 'Conecta-se aos seus apps e cria as próprias ferramentas',
    body: 'Conecte os apps que você usa diariamente, como e-mail, calendário e Instagram. Você decide o que seu agente pode ver e o que ele pode fazer. E se uma tarefa precisar de uma ferramenta que não existe, seu agente cria a ferramenta para você.',
    demoNotice: 'Demonstração interativa — ligue ou desligue e veja os cabos na oficina 3D responderem.',
    apps: [
      { id: 'mail' as const, name: 'E-mail', desc: 'Ler threads, resumir e rascunhar respostas' },
      { id: 'calendar' as const, name: 'Calendário', desc: 'Ver disponibilidade e remarcar horários' },
      { id: 'instagram' as const, name: 'Instagram', desc: 'Acompanhar salvos e mensagens comerciais' },
    ],
    createdTool: {
      badge: 'Ferramenta criada pelo Muse em 4 s',
      title: 'Rastreador de Pix do condomínio',
      desc: 'Lê o PDF do boleto no e-mail, extrai o código copia-e-cola e agenda lembrete com aprovação.',
    },
    srDescription:
      'Ilustração: na oficina iluminada da madrugada, três tomadas conectam fios azuis brilhantes ao laptop do Muse enquanto ele dobra uma ferramenta nova em origami.',
  },
  more: {
    id: 'saiba-mais',
    h2: 'Saiba mais sobre o Muse',
    sub: 'Explore as escolhas por trás do Muse e como ele foi desenvolvido para merecer sua confiança.',
    doors: [
      {
        id: 'door-tour' as const,
        eyebrow: 'Tour guiado',
        title: 'Aproveite ao máximo seu Muse',
        desc: 'Um tour guiado pelo Muse, desde a definição de uma primeira meta até a conclusão.',
        cta: 'Abrir tour guiado',
      },
      {
        id: 'door-blog' as const,
        eyebrow: 'Design & Produto',
        title: 'Como criamos o Muse',
        desc: 'Quando o Muse funciona, parece mágica. Estas são as escolhas de produto que tornam a experiência possível.',
        cta: 'Ler bastidores',
      },
      {
        id: 'door-business' as const,
        eyebrow: 'Pequenos negócios',
        title: 'Muse para empresas',
        desc: 'Conheça o agente de IA que trabalha para sua pequena empresa e mantém as tarefas em andamento entre suas decisões.',
        cta: 'Explorar modo empresas',
      },
    ],
    securityLink: 'Como incorporamos segurança no Muse',
    prdLink: 'Abrir resumo do PRD (74 páginas)',
    srDescription:
      'Ilustração: o caminho se divide em três portas com o formato arredondado do ícone do Muse — Tour guiado, Como criamos o Muse e Muse para empresas.',
  },
  arrival: {
    id: 'comecar',
    h2Default: 'Quer testar o Muse?',
    subDefault: 'Dê a primeira meta. O Muse dá os passos.',
    h2WithGoal: 'Sua meta já tem o primeiro passo.',
    subWithGoal: 'O Muse está pronto para continuar de onde paramos na jornada.',
    microcopy: 'Simulação completa no navegador · Projeto PASSO (conceito não oficial)',
    badges: ['App Store', 'Google Play', 'macOS', 'WhatsApp'],
    srDescription:
      'Ilustração: o sol nasce novamente no topo da trilha. O Muse senta à mesa com o laptop, recriando sua pose icônica, e acena para você.',
  },
  footer: {
    copyright: 'Projeto PASSO · Conceito experimental independente inspirado em muse.ai (não afiliado à Meta Platforms, Inc.)',
    links: [
      { label: 'Política de Privacidade (demo)', modal: 'door-security' as const },
      { label: 'Arquitetura & PRD', modal: 'prd' as const },
      { label: 'Tour guiado', modal: 'door-tour' as const },
      { label: 'Muse para empresas', modal: 'door-business' as const },
    ],
    easterEggHint: 'Dica: experimente rolar para cima para ver o moonwalk, correr rápido no scroll ou esperar 5s aqui no rodapé.',
  },
};
