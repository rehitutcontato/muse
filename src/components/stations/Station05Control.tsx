'use client';

import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { IconCheck, IconLock } from '@/components/ui/Icons';

export function Station05Control() {
  const state = usePassoState();

  const handleDecision = (decision: 'approved' | 'declined') => {
    passoStore.setGateDecision(decision);
    if (decision === 'approved') {
      soundEngine.playCelebrate();
    } else {
      soundEngine.playPop(380);
    }
  };

  return (
    <section id={COPY_PT_BR.control.id} className="station station-control" aria-labelledby="control-h2">
      <p className="sr-only">{COPY_PT_BR.control.srDescription}</p>

      <div className="station-inner control-grid">
        <div>
          <div className="glass-card diag" style={{ ['--diag-k' as string]: 0.45 }}>
            <div className="eyebrow">Estação 05 · O Portão & Auditoria</div>
            <h2 id="control-h2" className="display-l" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)' }}>
              {COPY_PT_BR.control.h2}
            </h2>
            <p className="body-l">{COPY_PT_BR.control.body}</p>
          </div>

          {/* Card de aprovação — abre o portão 3D em tempo real */}
          <div
            className="approval-card"
            style={{ marginTop: 22 }}
            role="region"
            aria-labelledby="approval-card-title"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="status-pill" data-status={state.gateDecision === 'approved' ? 'aprovado por você' : 'aguardando você'}>
                {state.gateDecision === 'approved' ? (
                  <>
                    <IconCheck size={12} />
                    <span>Aprovado · Portão aberto</span>
                  </>
                ) : state.gateDecision === 'declined' ? (
                  <>
                    <IconCheck size={12} />
                    <span>Recusado · Respeitado</span>
                  </>
                ) : (
                  <>
                    <IconLock size={12} />
                    <span>{COPY_PT_BR.control.card.badge}</span>
                  </>
                )}
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                Estação interativa
              </span>
            </div>

            <h3 id="approval-card-title" className="heading-m" style={{ marginTop: 12 }}>
              {COPY_PT_BR.control.card.title}
            </h3>

            <div className="approval-item">
              <div>
                <div style={{ fontWeight: 700 }}>{COPY_PT_BR.control.card.item}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  {COPY_PT_BR.control.card.detail}
                </div>
              </div>
              <div className="approval-price">{COPY_PT_BR.control.card.price}</div>
            </div>

            <div className="approval-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleDecision('approved')}
              >
                <IconCheck size={15} />
                <span>{COPY_PT_BR.control.card.approveBtn}</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleDecision('declined')}
              >
                {COPY_PT_BR.control.card.declineBtn}
              </button>
            </div>

            <div role="status" aria-live="polite" style={{ marginTop: 14 }}>
              {state.gateDecision === 'approved' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <p style={{ margin: 0, fontWeight: 700, color: 'var(--success)' }}>
                    {COPY_PT_BR.control.card.approvedMsg}
                  </p>
                  <button
                    type="button"
                    className="footer-link-btn"
                    style={{ textAlign: 'left', color: 'var(--blue-500)', fontWeight: 700 }}
                    onClick={() => passoStore.openModal('passport')}
                  >
                    {COPY_PT_BR.control.card.ctaAfter}
                  </button>
                </div>
              )}
              {state.gateDecision === 'declined' && (
                <p style={{ margin: 0, fontWeight: 700, color: 'var(--ink)' }}>
                  {COPY_PT_BR.control.card.declinedMsg}
                </p>
              )}
              {state.gateDecision === 'auto' && (
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--ink-muted)' }}>
                  {COPY_PT_BR.control.card.autoMsg}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Trilha de Auditoria = pegadas acesas no caminho */}
        <div className="glass-card diag" style={{ ['--diag-k' as string]: 0.55, ['--diag-dir' as string]: -1 }}>
          <h3 className="heading-m">{COPY_PT_BR.control.auditTitle}</h3>
          <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
            {COPY_PT_BR.control.auditSubtitle}
          </p>

          <ol className="audit-log">
            {COPY_PT_BR.control.auditEntries.map((entry) => {
              const isSneaker = entry.time === '09:03';
              const dynamicStatus =
                isSneaker && state.gateDecision === 'approved'
                  ? 'aprovado por você'
                  : isSneaker && state.gateDecision === 'declined'
                    ? 'concluído'
                    : entry.status;
              const dynamicAction =
                isSneaker && state.gateDecision === 'declined'
                  ? 'Compra cancelada a seu pedido'
                  : entry.action;

              return (
                <li key={entry.time} className="audit-row">
                  <time dateTime={entry.time} style={{ fontWeight: 700, color: 'var(--blue-500)' }}>
                    {entry.time}
                  </time>
                  <span>{dynamicAction}</span>
                  <span className="status-pill" data-status={dynamicStatus}>
                    {dynamicStatus}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
