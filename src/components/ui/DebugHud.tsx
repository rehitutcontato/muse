'use client';

import { useEffect, useState } from 'react';
import { frameState, passoStore, usePassoState, type Tier } from '@/lib/scroll/store';

export function DebugHud() {
  const state = usePassoState();
  const [snap, setSnap] = useState({ p: 0, v: 0, fps: 60, calls: 0, tris: 0 });

  useEffect(() => {
    if (!state.debugMode) return;
    const id = window.setInterval(() => {
      setSnap({
        p: frameState.pVis,
        v: frameState.v,
        fps: frameState.fps,
        calls: frameState.drawCalls,
        tris: frameState.triangles,
      });
    }, 180);
    return () => window.clearInterval(id);
  }, [state.debugMode]);

  if (!state.debugMode) return null;

  return (
    <aside className="debug-hud" aria-label="Painel técnico de depuração">
      <div>
        <strong>PASSO DEBUG</strong> · tier: <code>{state.tier}</code>
      </div>
      <div>
        p: {snap.p.toFixed(3)} · v: {snap.v.toFixed(2)} · st: {state.stationId}
      </div>
      <div>
        FPS: {snap.fps} · calls: {snap.calls} · tris: {snap.tris}
      </div>
      <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
        {(['high', 'mid', 'low', 'static'] as Tier[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => passoStore.setTier(t)}
            style={{
              fontSize: '0.68rem',
              padding: '2px 6px',
              borderRadius: 4,
              border: '1px solid #475569',
              background: state.tier === t ? '#0064E0' : '#1E293B',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            {t}
          </button>
        ))}
      </div>
    </aside>
  );
}
