import { Great_Vibes } from 'next/font/google';
import './globals.css';

const greatVibes = Great_Vibes({ subsets: ['latin'], weight: '400' });

export const metadata = {
  title: 'Signature ?lectronique - Ouabas Hakima',
  description: "G?n?rer une signature ?lectronique au nom d'Ouabas Hakima",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={greatVibes.className}>{children}</body>
    </html>
  );
}
