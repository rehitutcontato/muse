export type GoalRoute = 'money' | 'travel' | 'mail' | 'fitness' | 'calendar' | 'shop' | 'general';

export interface StoredGoal {
  text: string;
  source: 'typed' | 'chip';
  route: GoalRoute;
  ts: number;
}

const ROUTES: Record<Exclude<GoalRoute, 'general'>, string[]> = {
  money: ['economizar', 'poupar', 'gastos', 'dinheiro', 'assinatura', 'r$', 'divida', 'pix', 'boleto', 'orcamento', 'investir'],
  travel: ['viagem', 'viajar', 'feriado', 'feriadao', 'voo', 'hotel', 'passagem', 'ferias', 'floripa', 'praia', 'aviao'],
  mail: ['email', 'e-mail', 'caixa de entrada', 'inbox', 'mensagens', 'correio', 'newsletter'],
  fitness: ['correr', 'treino', 'academia', 'saude', 'dieta', 'peso', 'caminhar', 'corrida', 'exercicio', 'musculacao'],
  calendar: ['agenda', 'reuniao', 'compromisso', 'lembrar', 'consulta', 'horario', 'dentista', 'aniversario'],
  shop: ['comprar', 'preco', 'tenis', 'presente', 'oferta', 'black friday', 'desconto', 'loja', 'celular'],
};

// Lista básica de moderação local para não renderizar termos impróprios na bandeira 3D
const BLOCKLIST = ['porra', 'caralho', 'puta', 'merda', 'foda', 'desgraca', 'arrombado', 'viado', 'buceta', 'cuzao'];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function sanitizeGoal(raw: string): string {
  const cleaned = raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140);

  if (!cleaned) return '';
  const norm = normalize(cleaned);
  if (BLOCKLIST.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(norm))) {
    return 'Minha meta com o Muse';
  }
  return cleaned;
}

export function classifyGoal(raw: string): GoalRoute {
  const norm = normalize(raw);
  let best: GoalRoute = 'general';
  let bestScore = 0;

  (Object.keys(ROUTES) as Array<Exclude<GoalRoute, 'general'>>).forEach((route) => {
    let score = 0;
    for (const kw of ROUTES[route]) {
      if (norm.includes(kw)) score += kw.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = route;
    }
  });

  return best;
}

const STORAGE_KEY = 'muse.passo.goal';

export function saveGoal(goal: StoredGoal): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(goal));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export function loadGoal(): StoredGoal | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredGoal>;
    if (typeof parsed.text === 'string' && parsed.text.length > 0) {
      return {
        text: sanitizeGoal(parsed.text),
        source: parsed.source === 'chip' ? 'chip' : 'typed',
        route: parsed.route ?? classifyGoal(parsed.text),
        ts: typeof parsed.ts === 'number' ? parsed.ts : Date.now(),
      };
    }
    return null;
  } catch {
    return null;
  }
}
