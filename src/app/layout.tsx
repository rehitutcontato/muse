import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muse — Projeto PASSO · Experiência 3D com Scroll Diagonal (Conceito)',
  description:
    'Dê uma meta ao Muse e acompanhe o agente 3D caminhar na diagonal resolvendo tarefas, pedindo aprovação e registrando cada passo. Conceito experimental independente.',
  openGraph: {
    title: 'Projeto PASSO · Nova landing 3D experimental para o Muse',
    description: 'Você dá a meta. O Muse dá os passos. Experiência 3D com scroll diagonal, VM interativa, portão de aprovação e trilha de auditoria.',
    type: 'website',
    locale: 'pt_BR',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfc' },
    { media: '(prefers-color-scheme: dark)', color: '#17171a' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`} data-theme="day">
      <body>{children}</body>
    </html>
  );
}
