import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import './globals.scss';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

export const metadata = { title: 'Pocket Ledger – student expense & budget analyzer', description: 'Track spending against your monthly budget.' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
