'use client';

import { useEffect } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { IconCheck, IconCursor, IconReturn } from '@/components/ui/Icons';

export function Station03Vm() {
  const state = usePassoState();

  // Permite devolver o controle com Esc (requisito 8.3)
  useEffect(() => {
    if (!state.vmTakeover) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') passoStore.setVmTakeover(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.vmTakeover]);

  return (
    <section id={COPY_PT_BR.vm.id} className="station station-vm" aria-labelledby="vm-h2">
      <p className="sr-only">{COPY_PT_BR.vm.srDescription}</p>

      <div className="station-inner vm-layout">
        <div className="glass-card diag" style={{ ['--diag-k' as string]: 0.5 }}>
          <div className="eyebrow">Estação 03 · VM Segura</div>
          <h2 id="vm-h2" className="display-l" style={{ fontSize: 'clamp(1.8rem, 3.3vw, 2.85rem)' }}>
            {COPY_PT_BR.vm.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.vm.body}</p>

          <div className="spec-pills">
            {COPY_PT_BR.vm.specs.map((spec) => (
              <span key={spec} className="spec-pill">
                {spec}
              </span>
            ))}
          </div>

          <button
            type="button"
            className={state.vmTakeover ? 'btn btn-secondary' : 'btn btn-primary'}
            onClick={() => {
              soundEngine.playPop(state.vmTakeover ? 420 : 600);
              passoStore.setVmTakeover(!state.vmTakeover);
            }}
          >
            {state.vmTakeover ? <IconReturn size={15} /> : <IconCursor size={15} />}
            <span>{state.vmTakeover ? COPY_PT_BR.vm.releaseBtn : COPY_PT_BR.vm.takeoverBtn}</span>
          </button>
        </div>

        <div className="vm-browser-mock diag" style={{ ['--diag-k' as string]: 0.65, ['--diag-dir' as string]: -1 }}>
          <div className="vm-browser-bar">
            <div className="vm-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span>{COPY_PT_BR.vm.browserTitle}</span>
            <span className="status-pill" data-status={state.vmTakeover ? 'aguardando você' : 'concluído'}>
              {state.vmTakeover ? 'Você no mouse' : 'Muse operando'}
            </span>
          </div>

          <div className="vm-browser-body">
            <p
              style={{
                margin: 0,
                padding: '10px 12px',
                borderRadius: 12,
                background: 'rgb(0 100 224 / 0.1)',
                fontSize: '0.88rem',
                fontWeight: 700,
              }}
              role="status"
              aria-live="polite"
            >
              {state.vmChoice
                ? `Muse: “${state.vmChoice} ${COPY_PT_BR.vm.museResume}”`
                : state.vmTakeover
                  ? `Muse: “${COPY_PT_BR.vm.museOffer}” (clique numa opção abaixo ou pressione Esc)`
                  : 'Clique em “Assumir o controle” para intervir no navegador da VM ao vivo.'}
            </p>

            {COPY_PT_BR.vm.hotspots.map((spot) => {
              const selected = state.vmChoice === spot.result;
              return (
                <button
                  key={spot.id}
                  type="button"
                  className="vm-hotspot"
                  data-selected={selected ? 'true' : 'false'}
                  onClick={() => {
                    if (!state.vmTakeover) passoStore.setVmTakeover(true);
                    soundEngine.playSoftChime(659.25);
                    passoStore.setVmChoice(spot.result);
                  }}
                >
                  <span>{spot.label}</span>
                  <span aria-hidden="true">{selected ? <IconCheck size={15} /> : '→'}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
