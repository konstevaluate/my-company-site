import './globals.css';
import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata = {
  title: 'Техническая эксплуатация коммерческой недвижимости',
  description: 'Презентационный сайт компании по управлению и эксплуатации недвижимости',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <SiteHeader />
        <main className="flex-1 pb-[env(safe-area-inset-bottom)]">{children}</main>
        <footer className="border-t border-slate-200 bg-white pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6">
            <span>
              © {new Date().getFullYear()} ООО «Р7 Групп». Все права защищены.
            </span>
            <span className="sm:text-right">Политика конфиденциальности</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
