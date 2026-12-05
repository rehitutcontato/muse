export type LightPhase =
  | 'dawn'
  | 'morning'
  | 'noon'
  | 'afternoon'
  | 'late_afternoon'
  | 'night'
  | 'predawn'
  | 'sunrise';

export interface StationDef {
  index: number;
  id: string;
  anchor: string;
  name: string;
  pStart: number;
  pEnd: number;
  light: LightPhase;
  cameraFov: number;
  cameraOffset: [number, number, number];
  extraTiltDeg?: number;
}

export const STATIONS: StationDef[] = [
  {
    index: 0,
    id: 'hero',
    anchor: 'inicio',
    name: 'Hero · Dê uma meta',
    pStart: 0.0,
    pEnd: 0.085,
    light: 'dawn',
    cameraFov: 28,
    cameraOffset: [-2.4, 2.2, 6.2],
  },
  {
    index: 1,
    id: 'life',
    anchor: 'vida',
    name: 'Vida inteira · 6 domínios',
    pStart: 0.085,
    pEnd: 0.295,
    light: 'morning',
    cameraFov: 26,
    cameraOffset: [-3.4, 3.0, 6.6],
  },
  {
    index: 2,
    id: 'vm',
    anchor: 'vm-segura',
    name: 'O quarto do Muse · VM Segura',
    pStart: 0.295,
    pEnd: 0.395,
    light: 'noon',
    cameraFov: 31,
    cameraOffset: [-2.0, 2.0, 4.9],
  },
  {
    index: 3,
    id: 'communication',
    anchor: 'comunicacao',
    name: 'Rio de balões · Comunicação',
    pStart: 0.395,
    pEnd: 0.49,
    light: 'afternoon',
    cameraFov: 27,
    cameraOffset: [-3.0, 2.7, 6.4],
    extraTiltDeg: 4,
  },
  {
    index: 4,
    id: 'control',
    anchor: 'controle',
    name: 'O portão · Controle e auditoria',
    pStart: 0.49,
    pEnd: 0.595,
    light: 'late_afternoon',
    cameraFov: 29,
    cameraOffset: [-2.3, 2.4, 5.6],
  },
  {
    index: 5,
    id: 'trust',
    anchor: 'confianca',
    name: 'As cascas · Confiança',
    pStart: 0.595,
    pEnd: 0.68,
    light: 'night',
    cameraFov: 26,
    cameraOffset: [-3.2, 3.3, 6.8],
  },
  {
    index: 6,
    id: 'proactive',
    anchor: 'proatividade',
    name: 'O pássaro · Proatividade',
    pStart: 0.68,
    pEnd: 0.765,
    light: 'night',
    cameraFov: 27,
    cameraOffset: [-2.8, 2.5, 6.0],
  },
  {
    index: 7,
    id: 'workshop',
    anchor: 'apps',
    name: 'A oficina · Apps e ferramentas',
    pStart: 0.765,
    pEnd: 0.855,
    light: 'predawn',
    cameraFov: 28,
    cameraOffset: [-2.5, 2.3, 5.5],
  },
  {
    index: 8,
    id: 'more',
    anchor: 'saiba-mais',
    name: 'A bifurcação · Saiba mais',
    pStart: 0.855,
    pEnd: 0.93,
    light: 'predawn',
    cameraFov: 27,
    cameraOffset: [-3.0, 2.6, 6.3],
  },
  {
    index: 9,
    id: 'arrival',
    anchor: 'comecar',
    name: 'Chegada · Quer testar o Muse?',
    pStart: 0.93,
    pEnd: 1.0,
    light: 'sunrise',
    cameraFov: 28,
    cameraOffset: [-2.2, 2.1, 5.4],
  },
];

export function stationAt(p: number): StationDef {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = STATIONS.length - 1; i >= 0; i--) {
    if (clamped >= STATIONS[i].pStart) return STATIONS[i];
  }
  return STATIONS[0];
}

/**
 * Calcula o fator noturno (0 = dia claro #FCFCFC, 1 = noite #17171A)
 * conforme especificado na seção 10.5 do PRD.
 */
export function computeNightFactor(p: number): number {
  const c = Math.max(0, Math.min(1, p));
  // Rampa de entrada na noite: p = 0.56 -> 0.64
  if (c <= 0.56) return 0;
  if (c < 0.64) return smoothstep(0.56, 0.64, c);
  // Permanece noite nas estações 6, 7, 8 e início da 9
  if (c <= 0.91) return 1;
  // Amanhecer na chegada: p = 0.91 -> 0.955
  if (c < 0.955) return 1 - smoothstep(0.91, 0.955, c);
  return 0;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
