'use client';

import { useEffect, useRef } from 'react';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import type { WorldEngine } from './WorldEngine';

/**
 * Camada L0 — Mundo 3D fixo com carregamento progressivo (code-split) após SSR
 * e fallback limpo para modo reduzido / dispositivos sem WebGL2.
 */
export function WorldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const state = usePassoState();

  useEffect(() => {
    passoStore.hydrateClient();
  }, []);

  useEffect(() => {
    // Em modo reduzido, ainda sincronizamos a variável --night / --scroll-p via listener leve
    if (state.reducedMotion || state.tier === 'static') {
      passoStore.setWebglReady(false);
      let raf = 0;
      const sync = () => {
        raf = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        passoStore.setScrollMetrics(Math.max(0, Math.min(1, window.scrollY / max)));
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(sync);
      };
      sync();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        if (raf) cancelAnimationFrame(raf);
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let engine: WorldEngine | null = null;
    let cancelled = false;

    const boot = async () => {
      try {
        const mod = await import('./WorldEngine');
        if (cancelled) return;
        engine = new mod.WorldEngine(canvas);
        engine.start();
      } catch {
        passoStore.setTier('static');
        passoStore.setWebglReady(false);
      }
    };

    // Inicia assim que a thread principal respirar após o primeiro paint (protege LCP)
    const idleId =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => void boot(), { timeout: 600 })
        : window.setTimeout(() => void boot(), 120);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      engine?.dispose();
    };
  }, [state.reducedMotion, state.tier]);

  return (
    <>
      {/* Poster SVG imediato (LCP ultra-rápido, crossfade suave quando o 3D carrega) */}
      <div
        className="hero-poster-backdrop"
        data-hidden={state.webglReady ? 'true' : 'false'}
        aria-hidden="true"
      >
        <svg width="360" height="380" viewBox="0 0 360 380" fill="none" style={{ opacity: 0.45 }}>
          <defs>
            <radialGradient id="musePosterFur" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F5EBDD" />
              <stop offset="70%" stopColor="#E6D3BC" />
              <stop offset="100%" stopColor="#C9B095" />
            </radialGradient>
          </defs>
          {/* Arco do fone */}
          <path d="M90 155 C90 52, 270 52, 270 155" stroke="#1E1E22" strokeWidth="22" strokeLinecap="round" />
          {/* Corpo em gota */}
          <path
            d="M180 76 C248 76, 274 148, 274 236 C274 316, 236 346, 180 346 C124 346, 86 316, 86 236 C86 148, 112 76, 180 76 Z"
            fill="url(#musePosterFur)"
          />
          {/* Fones laterais */}
          <rect x="64" y="136" width="32" height="72" rx="16" fill="#1E1E22" />
          <rect x="264" y="136" width="32" height="72" rx="16" fill="#1E1E22" />
          {/* Rosto pêssego */}
          <ellipse cx="180" cy="176" rx="68" ry="54" fill="#F7DCC6" />
          <circle cx="136" cy="188" r="16" fill="#F2A49B" opacity="0.45" />
          <circle cx="224" cy="188" r="16" fill="#F2A49B" opacity="0.45" />
          {/* Olhos e sorriso */}
          <circle cx="154" cy="172" r="8" fill="#141414" />
          <circle cx="157" cy="169" r="2.5" fill="#FFFFFF" />
          <circle cx="206" cy="172" r="8" fill="#141414" />
          <circle cx="209" cy="169" r="2.5" fill="#FFFFFF" />
          <path d="M168 188 Q180 200 192 188" stroke="#241B17" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      {/* Canvas WebGL2 */}
      <div
        className="world-canvas-wrap"
        data-ready={state.webglReady ? 'true' : 'false'}
        aria-hidden="true"
      >
        {!state.reducedMotion && state.tier !== 'static' && <canvas ref={canvasRef} />}
      </div>
    </>
  );
}
