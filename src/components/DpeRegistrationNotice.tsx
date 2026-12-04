import { useEffect, useRef } from 'react';
import { CalendarDays, ExternalLink, GraduationCap, X } from 'lucide-react';

const SESSION_KEY = 'studyflow-dpeam-inscricoes-2026-dismissed';
const MINIMIZED_KEY = 'studyflow-dpeam-inscricoes-2026-minimized';
const FCC_URL = 'https://www.concursosfcc.com.br/concursos/dpeam124/index.html';

function wasMinimized(): boolean {
  try {
    return localStorage.getItem(MINIMIZED_KEY) === '1' || sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

/** Aviso de inscrição verificado em 01/12/2026. Não substitui o edital oficial. */
export function DpeRegistrationNotice({ disabled }: { disabled: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const chipRef = useRef<HTMLButtonElement>(null);

  const minimize = () => {
    dialogRef.current?.close();
    chipRef.current?.focus();
    try {
      localStorage.setItem(MINIMIZED_KEY, '1');
    } catch { /* O aviso continua utilizável se o armazenamento estiver bloqueado. */ }
  };

  useEffect(() => {
    if (!wasMinimized()) dialogRef.current?.showModal();
  }, []);

  return (
    <>
      <button
        ref={chipRef}
        type="button"
        aria-haspopup="dialog"
        aria-controls="dpe-registration-notice"
        disabled={disabled}
        onClick={() => dialogRef.current?.showModal()}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 text-sm font-semibold text-emerald-900 shadow-sm hover:bg-emerald-50"
      >
        <CalendarDays size={17} aria-hidden="true" />
        Inscrições DPE-AM
      </button>
      <dialog
        ref={dialogRef}
        id="dpe-registration-notice"
        aria-labelledby="dpe-registration-title"
        aria-describedby="dpe-registration-description"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-emerald-200 bg-white p-5 shadow-2xl backdrop:bg-slate-950/70 sm:p-8"
        onCancel={(event) => { event.preventDefault(); minimize(); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) minimize();
        }}
      >
        <button type="button" aria-label="Minimizar aviso de inscrição" onClick={minimize}
          className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600">
          <X size={21} aria-hidden="true" />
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
            <div><strong>Período de inscrição:</strong><p>30/11/2026 a 04/01/2027</p><p>Pagamento da taxa até 05/01/2027.</p></div>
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
        <a href={FCC_URL} target="_blank" rel="noopener noreferrer" onClick={minimize}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Realizar minha inscrição <ExternalLink size={18} />
        </a>
        <button type="button" onClick={minimize} className="mt-3 min-h-11 w-full rounded-xl py-2 text-sm font-semibold text-slate-500 hover:bg-slate-100">
          Agora não
        </button>
      </dialog>
    </>
  );
}
