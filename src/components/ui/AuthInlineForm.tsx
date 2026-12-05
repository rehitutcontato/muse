'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { frameState, passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { IconAlert, IconCheck } from './Icons';

function validateContact(value: string): string {
  const v = value.trim();
  if (!v) return 'Informe um celular com DDD ou um e-mail para testar a demonstração.';
  if (v.includes('@')) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    return ok ? '' : 'Confira o e-mail — parece estar incompleto (ex.: nome@email.com).';
  }
  const digits = v.replace(/\D/g, '');
  if (digits.length < 10) {
    return 'Confira o DDD e o número — faltam dígitos (ex.: (11) 99999-0000).';
  }
  return '';
}

function formatBrPhoneIfDigits(raw: string): string {
  if (/[a-zA-Z@]/.test(raw)) return raw;
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function AuthInlineForm({
  id,
  ctaLocation,
  compact = false,
}: {
  id?: string;
  ctaLocation: 'hero' | 'passport' | 'final';
  compact?: boolean;
}) {
  const inputId = useId();
  const errorId = useId();
  const helpId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const state = usePassoState();

  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const err = validateContact(contact);
    if (err) {
      setError(err);
      inputRef.current?.focus();
      return;
    }
    setError('');
    soundEngine.playCelebrate();
    passoStore.submitDemoSignup(contact.trim());
  };

  return (
    <div id={id} className="auth-card" data-cta-location={ctaLocation}>
      <form onSubmit={handleSubmit} noValidate aria-label="Iniciar simulação do Muse">
        <input type="hidden" name="goal_intent" value={state.goal} />
        <input type="hidden" name="goal_route" value={state.goalRoute} />

        <label htmlFor={inputId} className="goal-label">
          {COPY_PT_BR.hero.contactLabel}{' '}
          <span style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>
            {COPY_PT_BR.hero.contactRequired}
          </span>
        </label>

        <div className="auth-row">
          <input
            ref={inputRef}
            id={inputId}
            name="contact"
            type="text"
            className="text-input"
            autoComplete="username"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            required
            value={contact}
            placeholder={COPY_PT_BR.hero.contactPlaceholder}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={`${helpId}${error ? ` ${errorId}` : ''}`}
            onFocus={() => passoStore.setPausedVerbs(true)}
            onChange={(e) => {
              const formatted = formatBrPhoneIfDigits(e.target.value);
              setContact(formatted);
              if (error) {
                const nextErr = validateContact(formatted);
                if (!nextErr) setError('');
              }
            }}
            onBlur={() => {
              if (contact.trim().length > 0 || touched) {
                setTouched(true);
                setError(validateContact(contact));
              }
            }}
          />

          <button
            type="submit"
            className="btn btn-primary"
            onMouseEnter={() => {
              frameState.hoveringCta = true;
            }}
            onMouseLeave={() => {
              frameState.hoveringCta = false;
            }}
          >
            {COPY_PT_BR.hero.ctaPrimary} →
          </button>
        </div>

        {error && (
          <p id={errorId} className="field-error" role="alert" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <IconAlert size={15} />
            <span>{error}</span>
          </p>
        )}

        <div className="auth-meta-row">
          <button
            type="button"
            className="footer-link-btn"
            style={{ color: 'var(--blue-500)', fontWeight: 700 }}
            onClick={() => {
              soundEngine.playCelebrate();
              passoStore.submitDemoSignup('visitante@demo.passo');
            }}
          >
            {COPY_PT_BR.hero.ctaSecondary}
          </button>

          {!compact && (
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <IconCheck size={14} />
              <span>Você aprova tudo antes</span>
            </span>
          )}
        </div>

        <p id={helpId} className="auth-disclaimer">
          {COPY_PT_BR.hero.smsNotice}
        </p>
      </form>
    </div>
  );
}
