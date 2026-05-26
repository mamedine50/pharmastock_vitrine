import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const ACCESS_URL = 'https://app.pharmastock.sn/demander-acces';

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#fonctionnalites', label: 'Fonctionnalités' },
    { href: '#tarification', label: 'Tarification' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2" aria-label="PharmaStock - retour en haut">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-white font-bold text-sm">P</span>
          <span className="font-semibold text-slate-900 text-lg tracking-tight">PharmaStock</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <a
            href={ACCESS_URL}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors shadow-sm"
          >
            Demander un accès
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href={ACCESS_URL}
              className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600"
            >
              Demander un accès
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
