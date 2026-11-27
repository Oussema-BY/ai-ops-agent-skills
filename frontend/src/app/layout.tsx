import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Assistant Service Client — Gestion des Commandes',
  description:
    'Interface de chat pour l’assistant autonome de gestion des commandes et de logistique.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
