'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';

const navLinks = [
  { href: '/', label: 'Главная' },
  { href: '/about', label: 'О компании' },
  { href: '/services', label: 'Услуги' },
  { href: '/contacts', label: 'Контакты' },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="min-h-11 min-w-0 shrink font-semibold text-base sm:text-lg leading-tight"
        >
          УК «Р7 Групп»
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm md:flex"
          aria-label="Основная навигация"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-1 py-2 text-slate-700 hover:text-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-0 text-right text-sm md:block">
          <a
            href="tel:+74959884777"
            className="block font-semibold text-slate-900 hover:text-blue-600"
          >
            +7 (495) 988-47-77
          </a>
          <p className="mt-0.5 text-xs text-slate-500">
            Москва, ул. Тестовская, д. 10
          </p>
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-800 shadow-sm md:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <span className="text-xl leading-none" aria-hidden>
              ×
            </span>
          ) : (
            <span className="flex w-5 flex-col gap-1.5" aria-hidden>
              <span className="h-0.5 w-full rounded bg-current" />
              <span className="h-0.5 w-full rounded bg-current" />
              <span className="h-0.5 w-full rounded bg-current" />
            </span>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id={menuId}
          className="border-t border-slate-100 bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 shadow-lg md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
        >
          <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-12 items-center rounded-md px-3 text-base text-slate-800 hover:bg-slate-50 active:bg-slate-100"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <a
              href="tel:+74959884777"
              className="inline-flex min-h-12 w-full items-center rounded-md px-3 text-base font-semibold text-blue-600"
            >
              +7 (495) 988-47-77
            </a>
            <p className="px-3 pb-1 text-sm text-slate-500">
              Москва, ул. Тестовская, д. 10
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
