import type { Metadata } from 'next';
import { Sora, Manrope, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './styles/globals.css';
import AuroraBackground from './components/AuroraBackground';
import ChatWidget from './components/chat/ChatWidget';
import { validatedData } from './lib/data';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

const { name, urls } = validatedData;
export const metadata: Metadata = {
  title: `${name}'s Portfolio`,
  description: `${name}'s Portfolio Website`,
  icons: {
    icon: urls.profilePic,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body
        className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} font-body antialiased`}
      >
        <AuroraBackground />
        {children}
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
