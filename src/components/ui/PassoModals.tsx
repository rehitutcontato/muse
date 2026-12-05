'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { COPY_PT_BR } from '@/lib/i18n/pt-BR';
import { passoStore, usePassoState } from '@/lib/scroll/store';
import { soundEngine } from '@/lib/audio/soundEngine';
import { AuthInlineForm } from './AuthInlineForm';
import { MuseMiniAvatar } from './MuseLogo';
import { IconCheck, IconClose, IconFlag } from './Icons';

interface ChatItem {
  role: 'muse' | 'user';
  text: string;
}

function OnboardingSandbox() {
  const state = usePassoState();
  const initialGoal = state.goal || 'Economizar R$ 500 este mês';
  const [messages, setMessages] = useState<ChatItem[]>([
    {
      role: 'muse',
      text: `Oi! Bem-vindo ao sandbox experimental do Projeto PASSO. Recebi sua meta direto da bandeira na landing:`,
    },
    { role: 'user', text: initialGoal },
    {
      role: 'muse',
      text: `Já montei um plano em 3 passos na minha VM Segura. Antes de qualquer ação externa, vou sempre pedir sua aprovação. Quer simular o Passo 1 agora?`,
    },
  ]);
  const [replyDraft, setReplyDraft] = useState('');
  const [stepDone, setStepDone] = useState(false);

  const sendUserMsg = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    soundEngine.playPop(520);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      {
        role: 'muse',
        text: `Perfeito! Registrei “${clean}” no log de auditoria da demo. No produto real, eu executaria em segundo plano e voltaria com um card de aprovação antes de concluir.`,
      },
    ]);
    setReplyDraft('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          padding: '10px 14px',
          borderRadius: 12,
          background: 'rgb(0 100 224 / 0.1)',
          fontSize: '0.82rem',
          fontWeight: 600,
        }}
      >
        Simulação ativa para <strong>{state.submittedContact || 'visitante@demo.passo'}</strong> · Nenhum dado real foi enviado ou armazenado fora desta aba.
      </div>

      <div className="sandbox-chat" role="log" aria-live="polite" aria-label="Conversa simulada com o Muse">
        {messages.map((m, i) => (
          <div key={i} className="chat-msg" data-role={m.role}>
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button
          type="button"
          className="btn btn-primary"
          disabled={stepDone}
          onClick={() => {
            setStepDone(true);
            soundEngine.playCelebrate();
            setMessages((prev) => [
              ...prev,
              { role: 'user', text: 'Sim! Pode rodar o Passo 1.' },
              {
                role: 'muse',
                text: 'Passo 1 concluído na VM Segura. Criei a lista comparativa e deixei o resumo pronto para sua aprovação.',
              },
            ]);
          }}
        >
          {stepDone && <IconCheck size={15} />}
          <span>{stepDone ? 'Passo 1 simulado' : 'Aprovar e simular Passo 1'}</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => sendUserMsg('Mostre o registro de auditoria')}
        >
          Ver log de auditoria
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendUserMsg(replyDraft);
        }}
        style={{ display: 'flex', gap: 8 }}
      >
        <label htmlFor="sandbox-msg-input" className="visually-hidden">
          Enviar mensagem de teste para o Muse
        </label>
        <input
          id="sandbox-msg-input"
          name="sandbox_msg"
          type="text"
          className="text-input"
          value={replyDraft}
          placeholder="Escreva uma instrução de teste para o Muse..."
          onChange={(e) => setReplyDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.nativeEvent.isComposing) e.preventDefault();
          }}
        />
        <button type="submit" className="btn btn-primary">
          Enviar
        </button>
      </form>
    </div>
  );
}

/**
 * Modal nativo <dialog closedby="any"> com fallback de light-dismiss
 * seguindo o Modern Web Guidance (sem role="dialog" / aria-modal redundantes).
 */
export function PassoModals() {
  const state = usePassoState();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (state.activeModal) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [state.activeModal]);

  // Fallback obrigatório de light-dismiss para navegadores sem suporte a closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = '';
      passoStore.openModal(null);
    };
    dialog.addEventListener('close', onClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', onClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', onClose);
    };
  }, []);

  const titleMap: Record<NonNullable<typeof state.activeModal>, string> = {
    passport: 'Comece com a sua meta',
    onboarding: 'Onboarding simulado · Muse PASSO',
    'door-tour': 'Tour guiado: da primeira meta à conclusão',
    'door-blog': 'Como criamos o conceito PASSO para o Muse',
    'door-business': 'Muse para pequenas empresas',
    'door-security': 'Segurança, privacidade e aviso experimental',
    prd: 'PRD Completo — Projeto PASSO (74 páginas)',
  };

  const title = state.activeModal ? titleMap[state.activeModal] : '';

  return (
    <dialog
      ref={dialogRef}
      className="passo-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {state.activeModal && (
        <>
          <div className="dialog-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <MuseMiniAvatar size={34} />
              <h1 id={titleId} style={{ fontSize: '1.15rem', margin: 0 }}>
                {title}
              </h1>
            </div>
            <form method="dialog">
              <button type="submit" className="btn btn-ghost" aria-label="Fechar janela">
                <IconClose size={15} />
                <span>Fechar</span>
              </button>
            </form>
          </div>

          <div className="dialog-body">
            {state.activeModal === 'passport' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {state.goal && (
                  <p style={{ margin: 0, fontWeight: 700, color: 'var(--blue-500)', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                    <IconFlag size={15} />
                    <span>Meta carregada: “{state.goal}”</span>
                  </p>
                )}
                <AuthInlineForm ctaLocation="passport" compact />
              </div>
            )}

            {state.activeModal === 'onboarding' && <OnboardingSandbox />}

            {state.activeModal === 'door-tour' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <p className="body-l">
                  Veja o ciclo completo que o Muse percorre em uma tarefa real:
                </p>
                <ol style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <li>
                    <strong>1. Você envia a meta em linguagem natural</strong> — no app, no Mac ou direto no WhatsApp.
                  </li>
                  <li>
                    <strong>2. O Muse planeja na própria VM Segura</strong> — abre o navegador isolado, compara opções e prepara o rascunho.
                  </li>
                  <li>
                    <strong>3. Você aprova no portão</strong> — nenhum pagamento ou envio acontece sem seu clique explícito.
                  </li>
                  <li>
                    <strong>4. Tudo fica no registro de auditoria</strong> — cada passo com horário, status e possibilidade de intervenção.
                  </li>
                </ol>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => passoStore.openModal('onboarding')}
                >
                  Testar o tour no sandbox agora →
                </button>
              </div>
            )}

            {state.activeModal === 'door-blog' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p className="body-l">
                  Em vez de descrever um agente de IA em blocos estáticos, o <strong>Projeto PASSO</strong> transforma a própria página no agente em ação.
                </p>
                <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                  • <strong>Scroll diagonal nativo:</strong> preserva barra de rolagem, âncoras, SEO e leitores de tela, projetando o progresso numa curva 3D que remete ao gesto do monograma M.
                </p>
                <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                  • <strong>Metáforas literais:</strong> as pegadas do Muse são a trilha de auditoria; o cubo de vidro é a VM Segura; o portão é a aprovação obrigatória; o pássaro de origami é a proatividade.
                </p>
                <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                  • <strong>Conversão primeiro:</strong> formulário SSR acima da dobra, Passaporte flutuante e handoff da meta para o onboarding.
                </p>
              </div>
            )}

            {state.activeModal === 'door-business' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p className="body-l">
                  O agente de IA que mantém as rotinas da sua pequena empresa andando entre as suas decisões.
                </p>
                <ul style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <li>Acompanha cotações com fornecedores e compara prazos.</li>
                  <li>Organiza mensagens comerciais, agenda de clientes e lembretes de cobrança.</li>
                  <li>Pede aprovação antes de emitir pedidos ou responder propostas críticas.</li>
                </ul>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    passoStore.setGoal('Automatizar atendimento e fornecedores da minha loja', 'chip');
                    passoStore.openModal('onboarding');
                  }}
                >
                  Simular meta para minha empresa →
                </button>
              </div>
            )}

            {state.activeModal === 'door-security' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p style={{ margin: 0, fontWeight: 700 }}>{COPY_PT_BR.brand.disclaimerFull}</p>
                <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                  <strong>Arquitetura de confiança encenada neste conceito:</strong> VM Linux dedicada e isolada, permissões separadas de “Ver” e “Fazer”, confirmação explícita antes de compras ou envios e trilha de auditoria completa.
                </p>
                <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                  <strong>Privacidade desta demo:</strong> sua meta fica apenas no <code>sessionStorage</code> do navegador e é apagada ao fechar a aba. Nenhum formulário envia dados para servidores externos.
                </p>
              </div>
            )}

            {state.activeModal === 'prd' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p className="body-l">
                  Este site implementa o PRD completo do <strong>Projeto PASSO</strong> (25 capítulos, 55 tabelas, 74 páginas A4 em <code>PRD_Projeto_PASSO_Muse.pdf</code> na raiz do repositório).
                </p>
                <ul style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.92rem' }}>
                  <li><strong>Muse 3D procedural:</strong> silhueta 1.0u, pelúcia com shell texturing em 3 tiers, locomoção sem foot sliding, moonwalk ao rolar pra cima, segurar fone na corrida e dormir no rodapé.</li>
                  <li><strong>11 estações completas:</strong> Hero com meta → 6 domínios gigantes → Cubo VM interativo → Rio de balões (+4° inclinação) → Portão & Auditoria → 5 Cascas (Noite) → Pássaro Origami → Oficina com fios néon → 3 Portas → Chegada com confete.</li>
                  <li><strong>Acessibilidade e Performance:</strong> WCAG 2.2 AA, modo estático/reduced-motion, DPR adaptativo e zero bloqueio de scroll.</li>
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
