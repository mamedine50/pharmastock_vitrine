import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const links = [
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#comment-ca-marche', label: 'Comment ça marche' },
  { href: '#programme-pilote', label: 'Programme Pilote' },
  { href: '#faq', label: 'FAQ' },
];

const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={className}
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="8" fill="#10B981" />
    <path
      d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6V7z"
      fill="white"
    />
  </svg>
);

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full bg-paper/80 backdrop-blur-md border-b border-edge">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group" aria-label="PharmaStock - retour en haut">
          <Logo className="transition-transform group-hover:scale-105" />
          <span className="font-semibold text-ink text-lg tracking-tight">PharmaStock</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 hover:text-pharma-green-700 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center">
          <a
            href={ACCESS_URL}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-pharma-green-500 text-white text-sm font-semibold hover:bg-pharma-green-700 transition-colors shadow-sm hover:shadow-md"
          >
            Demander un accès
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink hover:bg-edge/50 transition-colors"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-paper animate-fade-up">
          <div className="px-6 py-8 flex flex-col gap-2 h-full">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-4 rounded-xl text-lg font-medium text-ink hover:bg-sand transition-colors border-b border-edge"
              >
                {l.label}
              </a>
            ))}
            <a
              href={ACCESS_URL}
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center px-5 py-4 rounded-xl bg-pharma-green-500 text-white text-base font-semibold hover:bg-pharma-green-700 shadow-md"
            >
              Demander un accès
            </a>
            <p className="text-xs text-slate-500 mt-4 text-center px-4">
              Programme Pilote 2026 · Accès sur invitation
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
