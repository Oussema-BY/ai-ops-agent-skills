import type { Step } from '@/lib/types';
import { StepItem } from './StepItem';

interface StepsPanelProps {
  steps: Step[];
  totalTokens: number | null;
  isLoading: boolean;
}

export function StepsPanel({ steps, totalTokens, isLoading }: StepsPanelProps) {
  return (
    <aside
      aria-label="Étapes de l'agent"
      className="flex h-full flex-col border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 lg:border-l lg:border-t-0"
    >
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Étapes de l&apos;agent
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Trace des appels d&apos;outils et récupération d&apos;erreurs
          </p>
        </div>
        {isLoading && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-600 dark:bg-blue-400" />
            En cours
          </span>
        )}
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {steps.length === 0 ? (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-800">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Aucune étape pour le moment
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Envoyez un message pour observer les appels d&apos;outils de l&apos;agent.
            </p>
          </div>
        ) : (
          steps.map((step) => <StepItem key={step.stepNumber} step={step} />)
        )}
      </div>

      <footer className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <span>
          Étapes totales :{' '}
          <strong className="font-semibold text-slate-900 dark:text-slate-100">
            {steps.length}
          </strong>
        </span>
        <span>
          Tokens consommés :{' '}
          <strong className="font-semibold text-slate-900 dark:text-slate-100">
            {totalTokens !== null ? totalTokens.toLocaleString('fr-FR') : '—'}
          </strong>
        </span>
      </footer>
    </aside>
  );
}
