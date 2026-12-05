'use client';

import { useEffect, useState } from 'react';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { MuseMiniAvatar } from './MuseLogo';

/**
 * CTA persistente flutuante (seção 13.3):
 * Aparece apenas quando nem o Hero nem a Estação 10 (Chegada) estão visíveis.
 */
export function Passport() {
  const state = usePassoState();
  const [heroVisible, setHeroVisible] = useState(true);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('inicio');
    const finalEl = document.getElementById('comecar');
    if (!heroEl || !finalEl) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroEl) setHeroVisible(entry.intersectionRatio > 0.25);
          if (entry.target === finalEl) setFinalVisible(entry.intersectionRatio > 0.2);
        }
      },
      { threshold: [0, 0.2, 0.25, 0.5] }
    );

    io.observe(heroEl);
    io.observe(finalEl);
    return () => io.disconnect();
  }, []);

  const visible = !heroVisible && !finalVisible && state.activeModal === null;
  const label = state.goal
    ? `Continuar: ${state.goal.slice(0, 24)}${state.goal.length > 24 ? '…' : ''}`
    : 'Comece com sua meta';

  return (
    <button
      type="button"
      className="passport"
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        soundEngine.playPop(560);
        passoStore.openModal('passport');
      }}
    >
      <MuseMiniAvatar size={36} />
      <span>{label}</span>
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
          borderRadius: 999,
          background: 'var(--brand-gradient)',
          color: '#fff',
          fontSize: '0.85rem',
        }}
      >
        →
      </span>
    </button>
  );
}
