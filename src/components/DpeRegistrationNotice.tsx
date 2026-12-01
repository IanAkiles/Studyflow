import { useEffect, useState } from 'react';
import { CalendarDays, ExternalLink, GraduationCap, X } from 'lucide-react';

const SESSION_KEY = 'studyflow-dpeam-inscricoes-2026-dismissed';
const FCC_URL = 'https://www.concursosfcc.com.br/concursos/dpeam124/index.html';

function alreadyDismissed(): boolean {
  try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch { return false; }
}

/** Aviso de inscrição verificado em 01/12/2026. Não substitui o edital oficial. */
export function DpeRegistrationNotice() {
  const [open, setOpen] = useState(() => !alreadyDismissed());

  const dismiss = () => {
    setOpen(false);
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* navegação privada */ }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss(); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4 py-6"
      onMouseDown={(event) => { if (event.target === event.currentTarget) dismiss(); }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="dpe-registration-title" aria-describedby="dpe-registration-description"
        className="relative w-full max-w-lg max-h-full overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-2xl">
        <button type="button" aria-label="Fechar aviso de inscrição" onClick={dismiss}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600">
          <X size={21} />
        </button>
        <div className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold tracking-wide text-emerald-800">
          INSCRIÇÕES ABERTAS
        </div>
        <h2 id="dpe-registration-title" className="mt-4 pr-8 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
          Concurso DPE-AM 2026
        </h2>
        <p id="dpe-registration-description" className="mt-2 text-sm leading-relaxed text-slate-600">
          A Fundação Carlos Chagas iniciou as inscrições do concurso da Defensoria Pública do Estado do Amazonas.
          Veja as informações e inscreva-se diretamente na página oficial.
        </p>
        <div className="mt-5 grid gap-3 rounded-2xl bg-emerald-50 p-4 text-sm text-slate-800">
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 shrink-0 text-emerald-700" size={20} />
            <div><strong>Período de inscrição:</strong><p>30/11/2026 a 04/01/2027</p></div>
          </div>
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-0.5 shrink-0 text-emerald-700" size={20} />
            <div><strong>Cargo para acompanhar:</strong><p>Assistente Técnico Administrativo — ensino médio completo, cadastro de reserva conforme localidade.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 shrink-0 text-emerald-700" size={20} />
            <div><strong>Prova objetiva:</strong><p>07/03/2027</p></div>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Antes de pagar a taxa, confirme no edital oficial a especialidade, as vagas por polo, os requisitos e possíveis retificações.
        </p>
        <a href={FCC_URL} target="_blank" rel="noopener noreferrer" onClick={dismiss}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Realizar minha inscrição <ExternalLink size={18} />
        </a>
        <button type="button" onClick={dismiss} className="mt-3 w-full rounded-xl py-2 text-sm font-semibold text-slate-500 hover:bg-slate-100">
          Agora não
        </button>
      </section>
    </div>
  );
}
