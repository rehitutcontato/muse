'use client';

import { useSyncExternalStore } from 'react';
import { classifyGoal, loadGoal, sanitizeGoal, saveGoal, type GoalRoute } from '@/lib/goal/classify';
import { computeNightFactor, stationAt } from '@/lib/timeline/stations';

export type Tier = 'high' | 'mid' | 'low' | 'static';
export type GateDecision = 'pending' | 'approved' | 'declined' | 'auto';
export type AppId = 'mail' | 'calendar' | 'instagram';
export type ModalId =
  | null
  | 'passport'
  | 'onboarding'
  | 'door-tour'
  | 'door-blog'
  | 'door-business'
  | 'door-security'
  | 'prd';

export interface PermissionState {
  view: boolean;
  act: boolean;
}

export interface PassoUiState {
  goal: string;
  goalSource: 'typed' | 'chip' | 'none';
  goalRoute: GoalRoute;
  stationIndex: number;
  stationId: string;
  nightMode: boolean;
  gateDecision: GateDecision;
  vmTakeover: boolean;
  vmChoice: string | null;
  permissions: Record<AppId, PermissionState>;
  reducedMotion: boolean;
  soundEnabled: boolean;
  tier: Tier;
  webglReady: boolean;
  activeModal: ModalId;
  hoveredDoor: 'door-tour' | 'door-blog' | 'door-business' | null;
  submittedContact: string;
  debugMode: boolean;
  pausedVerbs: boolean;
}

/**
 * Estado mutável lido a 60fps pelo loop WebGL sem provocar re-renders React.
 */
export const frameState = {
  p: 0,
  pVis: 0,
  v: 0, // velocidade normalizada (p/s)
  night: 0, // 0..1
  cursorX: 0, // -1..1
  cursorY: 0, // -1..1
  lastCursorMoveTs: 0,
  lastScrollTs: 0,
  hoveringCta: false,
  ctaPointTriggerTs: 0,
  typingGoal: false,
  goalPlantedTs: 0,
  celebrateSmallTs: 0,
  celebrateBigTs: 0,
  fps: 60,
  drawCalls: 0,
  triangles: 0,
  /** Coordenadas 2D projetadas das mãos do Muse (usado para âncora do portão) */
  gateAnchorX: 0,
  gateAnchorY: 0,
  gateAnchorVisible: false,
  /** Override de debug (?freeze=0.45) */
  freezeP: null as number | null,
};

let uiState: PassoUiState = {
  goal: '',
  goalSource: 'none',
  goalRoute: 'general',
  stationIndex: 0,
  stationId: 'hero',
  nightMode: false,
  gateDecision: 'pending',
  vmTakeover: false,
  vmChoice: null,
  permissions: {
    mail: { view: true, act: false },
    calendar: { view: true, act: true },
    instagram: { view: false, act: false },
  },
  reducedMotion: false,
  soundEnabled: false,
  tier: 'high',
  webglReady: false,
  activeModal: null,
  hoveredDoor: null,
  submittedContact: '',
  debugMode: false,
  pausedVerbs: false,
};

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

function setUi(patch: Partial<PassoUiState>) {
  const next = { ...uiState, ...patch };
  let changed = false;
  for (const key of Object.keys(patch) as Array<keyof PassoUiState>) {
    if (uiState[key] !== next[key]) {
      changed = true;
      break;
    }
  }
  if (!changed) return;
  uiState = next;
  emit();
}

export const passoStore = {
  getState: () => uiState,

  subscribe: (fn: () => void) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  hydrateClient: () => {
    if (typeof window === 'undefined') return;
    const savedGoal = loadGoal();
    const prefReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.localStorage.getItem('muse.passo.reducedMotion') === '1';

    const params = new URLSearchParams(window.location.search);
    const debugMode = params.get('debug') === '1';
    const freezeParam = params.get('freeze');
    if (freezeParam !== null && !Number.isNaN(Number(freezeParam))) {
      frameState.freezeP = Math.max(0, Math.min(1, Number(freezeParam)));
    }
    const forcedTier = params.get('tier') as Tier | null;

    setUi({
      goal: savedGoal?.text ?? '',
      goalSource: savedGoal?.source ?? 'none',
      goalRoute: savedGoal?.route ?? 'general',
      reducedMotion: prefReduced,
      debugMode,
      tier: forcedTier && ['high', 'mid', 'low', 'static'].includes(forcedTier) ? forcedTier : prefReduced ? 'static' : uiState.tier,
    });

    if (prefReduced) {
      document.documentElement.dataset.reducedMotion = 'true';
    }
  },

  setGoal: (raw: string, source: 'typed' | 'chip') => {
    const text = sanitizeGoal(raw);
    if (!text) return;
    const route = classifyGoal(text);
    saveGoal({ text, source, route, ts: Date.now() });
    frameState.goalPlantedTs = performance.now();
    setUi({ goal: text, goalSource: source, goalRoute: route });
  },

  clearGoal: () => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem('muse.passo.goal');
      } catch {
        // ignore
      }
    }
    setUi({ goal: '', goalSource: 'none', goalRoute: 'general' });
  },

  setScrollMetrics: (p: number) => {
    const st = stationAt(p);
    const night = computeNightFactor(p);
    frameState.night = night;

    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--night', night.toFixed(3));
      document.documentElement.style.setProperty('--scroll-p', p.toFixed(4));
      document.documentElement.dataset.theme = night > 0.5 ? 'night' : 'day';
    }

    const nightMode = night > 0.5;
    if (st.index !== uiState.stationIndex || nightMode !== uiState.nightMode) {
      setUi({ stationIndex: st.index, stationId: st.id, nightMode });
    }
  },

  setGateDecision: (decision: GateDecision) => {
    if (decision === 'approved') {
      frameState.celebrateSmallTs = performance.now();
    }
    setUi({ gateDecision: decision });
  },

  setVmTakeover: (active: boolean) => {
    setUi({ vmTakeover: active });
  },

  setVmChoice: (choice: string) => {
    setUi({ vmChoice: choice });
  },

  togglePermission: (app: AppId, level: 'view' | 'act') => {
    const current = uiState.permissions[app];
    let nextApp: PermissionState;
    if (level === 'view') {
      const nextView = !current.view;
      // Regra de coerência do PRD (8.8): desligar "Ver" desliga "Fazer"
      nextApp = { view: nextView, act: nextView ? current.act : false };
    } else {
      const nextAct = !current.act;
      // Ligar "Fazer" liga "Ver" automaticamente
      nextApp = { view: nextAct ? true : current.view, act: nextAct };
    }
    setUi({
      permissions: {
        ...uiState.permissions,
        [app]: nextApp,
      },
    });
  },

  setReducedMotion: (reduced: boolean) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('muse.passo.reducedMotion', reduced ? '1' : '0');
      } catch {
        // ignore
      }
      document.documentElement.dataset.reducedMotion = reduced ? 'true' : 'false';
    }
    setUi({ reducedMotion: reduced, tier: reduced ? 'static' : 'high' });
  },

  setSoundEnabled: (enabled: boolean) => {
    setUi({ soundEnabled: enabled });
  },

  setTier: (tier: Tier) => {
    setUi({ tier });
  },

  setWebglReady: (ready: boolean) => {
    setUi({ webglReady: ready });
  },

  openModal: (modal: ModalId) => {
    setUi({ activeModal: modal });
  },

  setHoveredDoor: (door: 'door-tour' | 'door-blog' | 'door-business' | null) => {
    setUi({ hoveredDoor: door });
  },

  submitDemoSignup: (contact: string) => {
    frameState.celebrateBigTs = performance.now();
    setUi({ submittedContact: contact, activeModal: 'onboarding' });
  },

  setPausedVerbs: (paused: boolean) => {
    setUi({ pausedVerbs: paused });
  },
};

export function usePassoState(): PassoUiState {
  return useSyncExternalStore(passoStore.subscribe, passoStore.getState, passoStore.getState);
}
