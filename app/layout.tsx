import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Vishwakarma AI - Intelligent AI Assistant',
  description: 'Advanced AI assistant powered by multiple state-of-the-art models through OpenRouter API',
  keywords: 'AI, artificial intelligence, chatbot, assistant, OpenRouter, Llama, Microsoft',
  authors: [{ name: 'Vishwakarma AI Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#8B5CF6',
  icons: {
    icon: '/favicon.ico',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}