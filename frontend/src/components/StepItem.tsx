import type { Step } from '@/lib/types';

interface StepItemProps {
  step: Step;
}

export function StepItem({ step }: StepItemProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          Étape {step.stepNumber}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {step.toolCalls.length} appel{step.toolCalls.length > 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-3">
        {step.toolCalls.map((call, index) => {
          const matchingResult = step.toolResults[index];
          const output = matchingResult?.output;
          const isError = output?.status === 'error';

          return (
            <div
              key={`${step.stepNumber}-${call.toolName}-${index}`}
              className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/70"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <code className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {call.toolName}
                </code>
                {output && (
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isError
                        ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {isError ? 'Erreur' : 'Succès'}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div>
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Arguments
                  </p>
                  <pre className="overflow-x-auto rounded-md bg-slate-900 p-2 text-[11px] text-slate-100 dark:bg-slate-950 dark:ring-1 dark:ring-slate-800">
                    {JSON.stringify(call.input ?? {}, null, 2)}
                  </pre>
                </div>

                {output && (
                  <div>
                    <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Résultat
                    </p>

                    {isError && (output.raison || output.actionCorrective) && (
                      <div className="mb-2 space-y-1 rounded-md border border-red-200 bg-red-50 p-2 text-xs text-red-900 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-200">
                        {output.raison && (
                          <p>
                            <span className="font-semibold">Raison :</span> {output.raison}
                          </p>
                        )}
                        {output.actionCorrective && (
                          <p>
                            <span className="font-semibold">Action corrective :</span>{' '}
                            {output.actionCorrective}
                          </p>
                        )}
                      </div>
                    )}

                    <pre className="overflow-x-auto rounded-md bg-slate-900 p-2 text-[11px] text-slate-100 dark:bg-slate-950 dark:ring-1 dark:ring-slate-800">
                      {JSON.stringify(output, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
