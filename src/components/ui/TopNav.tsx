'use client';

import { useEffect, useState } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { MuseMark } from './MuseLogo';
import { IconPause, IconSparkle, IconVolumeOff, IconVolumeOn } from './Icons';

export function TopNav() {
  const state = usePassoState();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMotion = () => {
    passoStore.setReducedMotion(!state.reducedMotion);
  };

  const toggleSound = () => {
    const next = !state.soundEnabled;
    passoStore.setSoundEnabled(next);
    soundEngine.setEnabled(next);
  };

  return (
    <>
      <a className="skip-link" href="#hero-auth-form">
        {COPY_PT_BR.nav.skipToSignup}
      </a>
      <div className="scroll-progress-bar" aria-hidden="true" />

      <header className="top-nav" data-scrolled={scrolled ? 'true' : 'false'}>
        <nav className="top-nav-inner" aria-label="Navegação principal">
          <a href="#inicio" className="brand-lockup">
            <MuseMark size={34} />
            <span>{COPY_PT_BR.brand.name}</span>
            <span className="brand-badge-exp">PASSO · Demo</span>
          </a>

          <ul className="nav-links">
            {COPY_PT_BR.nav.links.map((link) => {
              const targetId = link.href.replace('#', '');
              const isCurrent =
                (targetId === 'vida' && state.stationId === 'life') ||
                (targetId === 'vm-segura' && state.stationId === 'vm') ||
                (targetId === 'controle' && state.stationId === 'control') ||
                (targetId === 'confianca' && state.stationId === 'trust') ||
                (targetId === 'saiba-mais' && state.stationId === 'more');
              return (
                <li key={link.href}>
                  <a href={link.href} aria-current={isCurrent ? 'true' : undefined}>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-ghost"
              aria-pressed={state.reducedMotion}
              onClick={toggleMotion}
              title="Alternar modo 3D / versão editorial estática"
            >
              {state.reducedMotion ? <IconSparkle size={14} /> : <IconPause size={14} />}
              <span>{state.reducedMotion ? COPY_PT_BR.nav.motionFull : COPY_PT_BR.nav.motionReduce}</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              aria-pressed={state.soundEnabled}
              onClick={toggleSound}
              title="Ativar ou silenciar paisagem sonora procedural"
            >
              {state.soundEnabled ? <IconVolumeOn size={15} /> : <IconVolumeOff size={15} />}
              <span>{state.soundEnabled ? COPY_PT_BR.nav.soundOn : COPY_PT_BR.nav.soundOff}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                soundEngine.playPop(520);
                passoStore.openModal('passport');
              }}
            >
              {COPY_PT_BR.nav.start}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
