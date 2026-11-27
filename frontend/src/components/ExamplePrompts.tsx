'use client';

const EXAMPLE_PROMPTS = [
  'Bonjour, je suis Sophie Martin. Je veux annuler toutes mes commandes en cours parce que je déménage.',
  'Bonjour, je suis Lucas Bernard. Pouvez-vous me donner le statut de mes commandes récentes ?',
];

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void;
  disabled: boolean;
}

export function ExamplePrompts({ onSelect, disabled }: ExamplePromptsProps) {
  return (
    <div className="mt-4 flex flex-col gap-2">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Exemples de requêtes
      </p>
      <div className="flex flex-col gap-2">
        {EXAMPLE_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(prompt)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:bg-slate-800/80"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
