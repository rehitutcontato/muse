'use client';

import { useEffect, useState } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import { GoalInput } from '@/components/ui/GoalInput';
import { AuthInlineForm } from '@/components/ui/AuthInlineForm';
import { IconPause, IconPlay, IconSparkle } from '@/components/ui/Icons';

export function Station01Hero() {
  const state = usePassoState();
  const [verbIdx, setVerbIdx] = useState(0);

  useEffect(() => {
    if (state.reducedMotion || state.pausedVerbs) return;
    const id = window.setInterval(() => {
      setVerbIdx((i) => (i + 1) % COPY_PT_BR.hero.verbs.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [state.reducedMotion, state.pausedVerbs]);

  return (
    <section id="inicio" className="station station-hero" aria-labelledby="hero-h1">
      <p className="sr-only">{COPY_PT_BR.hero.srDescription}</p>

      <div className="station-inner hero-grid">
        <div className="hero-headline-wrap">
          <div className="eyebrow">
            <IconSparkle size={14} />
            <span>{COPY_PT_BR.hero.eyebrow}</span>
          </div>

          <h1 id="hero-h1" className="display-xl">
            {COPY_PT_BR.hero.h1}
          </h1>

          <div className="verb-ribbon">
            <span>Ele</span>
            <span className="verb-pill" aria-live="off">
              {COPY_PT_BR.hero.verbs[verbIdx]}
            </span>
            <button
              type="button"
              className="verb-pause-btn"
              onClick={() => passoStore.setPausedVerbs(!state.pausedVerbs)}
              aria-label={state.pausedVerbs ? 'Retomar lista de ações' : 'Pausar lista de ações'}
            >
              {state.pausedVerbs ? <IconPlay size={13} /> : <IconPause size={13} />}
            </button>
          </div>

          <div className="hero-panels">
            <GoalInput />
            <AuthInlineForm id="hero-auth-form" ctaLocation="hero" />
          </div>

          <div className="scroll-cue">
            <span className="scroll-cue-arrow" aria-hidden="true">
              ↓
            </span>
            <span>{COPY_PT_BR.hero.scrollHint}</span>
          </div>
        </div>

        {/* Coluna direita respira para revelar o Muse 3D caminhando atrás do título e a bandeira */}
        <div aria-hidden="true" style={{ minHeight: 160 }} />
      </div>
    </section>
  );
}
