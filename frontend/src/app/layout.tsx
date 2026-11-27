import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Service Client — Assistant IA',
  description: 'Assistant autonome de gestion des commandes.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-sky-50 to-white antialiased">
        {children}
      </body>
    </html>
  );
}
