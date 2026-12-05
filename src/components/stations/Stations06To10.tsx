'use client';

import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore, usePassoState, type AppId } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { AuthInlineForm } from '@/components/ui/AuthInlineForm';
import { IconDocument, IconPlug, IconSend, IconShield, IconWrench } from '@/components/ui/Icons';

export function Station06Trust() {
  return (
    <section id={COPY_PT_BR.trust.id} className="station station-trust" aria-labelledby="trust-h2">
      <p className="sr-only">{COPY_PT_BR.trust.srDescription}</p>

      <div className="station-inner">
        <div className="glass-card diag" style={{ maxWidth: 820, ['--diag-k' as string]: 0.5 }}>
          <div className="eyebrow">Estação 06 · As 5 Cascas · Modo Noite</div>
          <h2 id="trust-h2" className="display-l">
            {COPY_PT_BR.trust.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.trust.body}</p>

          <ol className="layers-list">
            {COPY_PT_BR.trust.layers.map((layer) => (
              <li key={layer.id} className="layer-item">
                <span className="layer-num" aria-hidden="true">
                  {layer.id}
                </span>
                <div>
                  <div style={{ fontWeight: 700 }}>{layer.title}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: 3 }}>
                    {layer.desc}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              soundEngine.playPop(500);
              passoStore.openModal('door-security');
            }}
          >
            {COPY_PT_BR.trust.ctaLink}
          </button>
        </div>
      </div>
    </section>
  );
}

export function Station07Proactive() {
  const state = usePassoState();

  return (
    <section id={COPY_PT_BR.proactive.id} className="station station-proactive" aria-labelledby="proactive-h2">
      <p className="sr-only">{COPY_PT_BR.proactive.srDescription}</p>

      <div className="station-inner">
        <div className="glass-card diag" style={{ maxWidth: 740, ['--diag-k' as string]: 0.55 }}>
          <div className="eyebrow">Estação 07 · O Pássaro de Origami</div>
          <h2 id="proactive-h2" className="display-l">
            {COPY_PT_BR.proactive.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.proactive.body}</p>
        </div>

        <div className="ideas-grid">
          {COPY_PT_BR.proactive.ideas.map((idea, idx) => {
            const isCustom = idx === 2 && Boolean(state.goal);
            return (
              <aside
                key={idea.title}
                className="idea-note diag"
                aria-label="Ideia do Muse"
                style={{ ['--diag-k' as string]: 0.5, ['--diag-dir' as string]: idx % 2 === 0 ? 1 : -1 }}
              >
                <span className="idea-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <IconSend size={13} />
                  <span>{isCustom ? 'Sua meta · Origami' : idea.tag}</span>
                </span>
                <h3 className="heading-m" style={{ fontSize: '1.18rem' }}>
                  {isCustom ? `Sobre “${state.goal}”` : idea.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                  {isCustom
                    ? 'Encontrei um atalho prático para você avançar ainda esta semana. Quer que eu prepare o passo 1?'
                    : idea.body}
                </p>
              </aside>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Station08Workshop() {
  const state = usePassoState();

  const toggle = (app: AppId, level: 'view' | 'act') => {
    soundEngine.playPop(level === 'act' ? 620 : 480);
    passoStore.togglePermission(app, level);
  };

  return (
    <section id={COPY_PT_BR.workshop.id} className="station station-workshop" aria-labelledby="workshop-h2">
      <p className="sr-only">{COPY_PT_BR.workshop.srDescription}</p>

      <div className="station-inner">
        <div className="glass-card diag" style={{ maxWidth: 760, ['--diag-k' as string]: 0.48 }}>
          <div className="eyebrow">Estação 08 · A Oficina</div>
          <h2 id="workshop-h2" className="display-l">
            {COPY_PT_BR.workshop.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.workshop.body}</p>
        </div>

        <div className="workshop-grid">
          <div className="glass-card">
            <p style={{ margin: '0 0 8px', fontSize: '0.84rem', fontWeight: 700, color: 'var(--blue-400)', display: 'flex', alignItems: 'center', gap: 7 }}>
              <IconPlug size={15} />
              <span>{COPY_PT_BR.workshop.demoNotice}</span>
            </p>

            {COPY_PT_BR.workshop.apps.map((app) => {
              const p = state.permissions[app.id];
              return (
                <div key={app.id} className="perm-row">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{app.name}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{app.desc}</div>
                  </div>
                  <div className="perm-switches">
                    <button
                      type="button"
                      role="switch"
                      className="switch-btn"
                      aria-checked={p.view}
                      aria-label={`Permitir que o Muse veja seu ${app.name}`}
                      onClick={() => toggle(app.id, 'view')}
                    >
                      <span>Ver</span>
                      <span className="switch-track" aria-hidden="true">
                        <span className="switch-thumb" />
                      </span>
                    </button>

                    <button
                      type="button"
                      role="switch"
                      className="switch-btn"
                      aria-checked={p.act}
                      aria-label={`Permitir que o Muse aja no seu ${app.name}`}
                      onClick={() => toggle(app.id, 'act')}
                    >
                      <span>Fazer</span>
                      <span className="switch-track" aria-hidden="true">
                        <span className="switch-thumb" />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="glass-card" style={{ borderColor: 'var(--orange-origami)' }}>
            <span className="idea-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <IconWrench size={13} />
              <span>{COPY_PT_BR.workshop.createdTool.badge}</span>
            </span>
            <h3 className="heading-m">{COPY_PT_BR.workshop.createdTool.title}</h3>
            <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
              {COPY_PT_BR.workshop.createdTool.desc}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Station09More() {
  return (
    <section id={COPY_PT_BR.more.id} className="station station-more" aria-labelledby="more-h2">
      <p className="sr-only">{COPY_PT_BR.more.srDescription}</p>

      <div className="station-inner">
        <div className="glass-card diag" style={{ maxWidth: 700, ['--diag-k' as string]: 0.45 }}>
          <div className="eyebrow">Estação 09 · A Bifurcação</div>
          <h2 id="more-h2" className="display-l">
            {COPY_PT_BR.more.h2}
          </h2>
          <p className="body-l">{COPY_PT_BR.more.sub}</p>
        </div>

        <div className="doors-grid">
          {COPY_PT_BR.more.doors.map((door) => (
            <button
              key={door.id}
              type="button"
              className="door-card"
              onMouseEnter={() => passoStore.setHoveredDoor(door.id)}
              onMouseLeave={() => passoStore.setHoveredDoor(null)}
              onFocus={() => passoStore.setHoveredDoor(door.id)}
              onBlur={() => passoStore.setHoveredDoor(null)}
              onClick={() => {
                soundEngine.playSoftChime(523.25);
                passoStore.openModal(door.id);
              }}
            >
              <div>
                <div className="domain-tag">{door.eyebrow}</div>
                <h3 className="heading-m">{door.title}</h3>
                <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>{door.desc}</p>
              </div>
              <span style={{ fontWeight: 800, color: 'var(--blue-400)' }}>{door.cta} →</span>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => passoStore.openModal('door-security')}
          >
            <IconShield size={15} />
            <span>{COPY_PT_BR.more.securityLink}</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => passoStore.openModal('prd')}
          >
            <IconDocument size={15} />
            <span>{COPY_PT_BR.more.prdLink}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function Station10Arrival() {
  const state = usePassoState();

  return (
    <section id={COPY_PT_BR.arrival.id} className="station station-arrival" aria-labelledby="arrival-h2">
      <p className="sr-only">{COPY_PT_BR.arrival.srDescription}</p>

      <div className="station-inner">
        <div className="glass-card arrival-card diag" style={{ ['--diag-k' as string]: 0.35 }}>
          <div className="eyebrow">Estação 10 · Novo Amanhecer</div>
          <h2 id="arrival-h2" className="display-l">
            {state.goal ? COPY_PT_BR.arrival.h2WithGoal : COPY_PT_BR.arrival.h2Default}
          </h2>
          <p className="body-l" style={{ marginBottom: 22 }}>
            {state.goal ? `“${state.goal}” — ${COPY_PT_BR.arrival.subWithGoal}` : COPY_PT_BR.arrival.subDefault}
          </p>

          <AuthInlineForm ctaLocation="final" />

          <div className="store-badges" aria-label="Plataformas previstas no ecossistema Muse">
            {COPY_PT_BR.arrival.badges.map((badge) => (
              <span key={badge} className="store-pill">
                {badge}
              </span>
            ))}
          </div>
          <p className="auth-disclaimer" style={{ marginTop: 12 }}>
            {COPY_PT_BR.arrival.microcopy}
          </p>
        </div>
      </div>
    </section>
  );
}

export function FooterGround() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p style={{ margin: 0, fontWeight: 700, fontSize: '0.92rem' }}>{COPY_PT_BR.footer.copyright}</p>
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
          {COPY_PT_BR.brand.disclaimerFull}
        </p>
        <div className="footer-links">
          {COPY_PT_BR.footer.links.map((item) => (
            <button
              key={item.label}
              type="button"
              className="footer-link-btn"
              onClick={() => passoStore.openModal(item.modal)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-muted)', fontStyle: 'italic' }}>
          {COPY_PT_BR.footer.easterEggHint}
        </p>
      </div>
    </footer>
  );
}
