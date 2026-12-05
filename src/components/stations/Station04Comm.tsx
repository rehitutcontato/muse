'use client';

import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { IconMessage, IconMic } from '@/components/ui/Icons';

export function Station04Comm() {
  return (
    <section id={COPY_PT_BR.communication.id} className="station station-comm" aria-labelledby="comm-h2">
      <p className="sr-only">{COPY_PT_BR.communication.srDescription}</p>

      <div className="station-inner">
        <div className="glass-card diag" style={{ maxWidth: 740, ['--diag-k' as string]: 0.55 }}>
          <div className="eyebrow">Estação 04 · Rio de balões</div>
          <h2 id="comm-h2" className="display-l">
            {COPY_PT_BR.communication.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.communication.body}</p>
          <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                soundEngine.playPop(580);
                passoStore.openModal('onboarding');
              }}
            >
              <IconMessage size={16} />
              <span>{COPY_PT_BR.communication.whatsappCta}</span>
            </button>
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
              {COPY_PT_BR.communication.qrCaption}
            </span>
          </div>
        </div>

        <div className="comm-grid">
          {COPY_PT_BR.communication.channels.map((ch, idx) => (
            <article
              key={ch.id}
              className="bubble-card diag"
              style={{
                ['--diag-k' as string]: 0.6,
                ['--diag-dir' as string]: idx % 2 === 0 ? 1 : -1,
              }}
            >
              <div className="bubble-channel">
                <span className="bubble-dot" style={{ background: ch.accent }} aria-hidden="true" />
                <span>{ch.name}</span>
              </div>
              <p className="bubble-user" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                {ch.id === 'voice' && <IconMic size={16} />}
                <span>{ch.message}</span>
              </p>
              <p className="bubble-reply">Muse: {ch.reply}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
