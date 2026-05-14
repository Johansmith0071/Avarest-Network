import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Avarest Legal AI',
  description: 'Bangla-first AI legal document automation for Bangladesh Muhorri workflows.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
