'use client';

import { useEffect, useId, useState, type FormEvent } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { frameState, passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { IconCheck, IconFlag } from './Icons';

export function GoalInput() {
  const inputId = useId();
  const hintId = useId();
  const state = usePassoState();
  const [draft, setDraft] = useState('');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  useEffect(() => {
    if (state.goal && !draft) {
      setDraft(state.goal);
    }
  }, [state.goal, draft]);

  useEffect(() => {
    if (state.reducedMotion || state.pausedVerbs) return;
    const id = window.setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % COPY_PT_BR.hero.goalPlaceholders.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [state.reducedMotion, state.pausedVerbs]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    passoStore.setGoal(draft, 'typed');
    soundEngine.playSoftChime(587.33);
    frameState.typingGoal = false;
  };

  return (
    <div className="goal-box">
      <form onSubmit={handleSubmit} aria-label="Definir meta para o Muse">
        <label htmlFor={inputId} className="goal-label">
          {COPY_PT_BR.hero.goalLabel}
        </label>
        <div className="goal-input-row">
          <input
            id={inputId}
            name="goal"
            type="text"
            className="text-input"
            maxLength={140}
            value={draft}
            placeholder={COPY_PT_BR.hero.goalPlaceholders[placeholderIdx]}
            aria-describedby={hintId}
            enterKeyHint="done"
            onFocus={() => {
              frameState.typingGoal = true;
              passoStore.setPausedVerbs(true);
            }}
            onBlur={() => {
              frameState.typingGoal = false;
            }}
            onChange={(e) => {
              setDraft(e.target.value);
              frameState.typingGoal = e.target.value.length > 0;
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                e.preventDefault();
              }
            }}
          />
          <button type="submit" className="btn btn-secondary">
            <IconFlag size={15} />
            <span>{COPY_PT_BR.hero.goalSubmit}</span>
          </button>
        </div>
        <p id={hintId} className="auth-disclaimer" style={{ marginTop: 6 }}>
          {COPY_PT_BR.hero.goalHint}
        </p>
      </form>

      <div className="goal-chips" role="group" aria-label="Exemplos de metas">
        {COPY_PT_BR.hero.goalChips.map((chip) => {
          const active = state.goal === chip.label;
          return (
            <button
              key={chip.label}
              type="button"
              className="chip-btn"
              aria-pressed={active}
              onClick={() => {
                setDraft(chip.label);
                passoStore.setGoal(chip.label, 'chip');
                soundEngine.playPop(540);
              }}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {state.goal && (
        <div className="goal-active-banner" role="status" aria-live="polite">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <IconCheck size={15} />
            <span>Bandeira fincada: “{state.goal}”</span>
          </span>
          <button
            type="button"
            className="footer-link-btn"
            style={{ color: 'inherit', fontSize: '0.78rem' }}
            onClick={() => {
              setDraft('');
              passoStore.clearGoal();
            }}
          >
            Limpar
          </button>
        </div>
      )}
    </div>
  );
}
