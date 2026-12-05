'use client';

import { useMemo } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { usePassoState } from '@/lib/scroll/store';
import { DomainIcon, IconCheck, IconClock, IconFlag } from '@/components/ui/Icons';

export function Station02Life() {
  const state = usePassoState();

  // Personalização pela meta (seção 8.2): move o domínio correspondente para a 1ª posição
  const orderedDomains = useMemo(() => {
    const list = [...COPY_PT_BR.life.domains];
    if (state.goal && state.goalRoute !== 'general') {
      const idx = list.findIndex((d) => d.id === state.goalRoute);
      if (idx > 0) {
        const [picked] = list.splice(idx, 1);
        list.unshift(picked);
      }
    }
    return list;
  }, [state.goal, state.goalRoute]);

  return (
    <section id={COPY_PT_BR.life.id} className="station station-life" aria-labelledby="life-h2">
      <p className="sr-only">{COPY_PT_BR.life.srDescription}</p>

      <div className="station-inner">
        <div className="life-header diag" style={{ ['--diag-k' as string]: 0.55 }}>
          <div className="eyebrow">Estação 02 · Ação real</div>
          <h2 id="life-h2" className="display-l">
            {COPY_PT_BR.life.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.life.lead}</p>
        </div>

        <div className="domains-track">
          {orderedDomains.map((domain, idx) => {
            const side = idx % 2 === 0 ? 'left' : 'right';
            const isMatched = Boolean(state.goal && state.goalRoute === domain.id);
            const toastText = isMatched
              ? `Comecei: “${state.goal}”. Primeiro passo pronto para sua revisão.`
              : domain.toast;
            const toastStatus = isMatched ? 'aguardando você' : domain.status;

            return (
              <div key={domain.id} className="domain-row" data-side={side}>
                <article
                  className="glass-card domain-card diag"
                  data-highlighted={isMatched ? 'true' : 'false'}
                  style={{
                    ['--diag-k' as string]: 0.72,
                    ['--diag-dir' as string]: side === 'left' ? 1 : -1,
                  }}
                >
                  <div className="domain-tag">
                    <DomainIcon id={domain.id} size={15} />
                    <span>{domain.objectLabel}</span>
                    {isMatched && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        · <IconFlag size={13} /> Sua meta
                      </span>
                    )}
                  </div>

                  <h3 className="heading-m">{domain.title}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.96rem' }}>
                    {domain.subtitle}
                  </p>

                  <div className="task-toast">
                    <div className="task-toast-top">
                      <span>Muse · agora</span>
                      <span className="status-pill" data-status={toastStatus}>
                        {toastStatus === 'aguardando você' ? <IconClock size={12} /> : <IconCheck size={12} />}
                        <span>{toastStatus}</span>
                      </span>
                    </div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: '0.92rem' }}>{toastText}</p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
