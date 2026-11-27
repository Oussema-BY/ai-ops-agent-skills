'use client';

const EXAMPLE_PROMPTS = [
  {
    label: 'Annuler des commandes',
    text: 'Bonjour, je suis Sophie Martin. Je veux annuler toutes mes commandes en cours parce que je déménage.',
  },
  {
    label: 'Statut des commandes',
    text: 'Bonjour, je suis Lucas Bernard. Pouvez-vous me donner le statut de mes commandes récentes ?',
  },
];

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void;
  disabled: boolean;
}

export function ExamplePrompts({ onSelect, disabled }: ExamplePromptsProps) {
  return (
    <div className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-2">
      {EXAMPLE_PROMPTS.map((p) => (
        <button
          key={p.label}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(p.text)}
          className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm text-sky-700 shadow-sm transition hover:border-sky-400 hover:bg-sky-50 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg className="h-3.5 w-3.5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
          {p.label}
        </button>
      ))}
    </div>
  );
}
