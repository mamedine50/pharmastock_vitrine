import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-white font-bold text-sm">P</span>
              <span className="font-semibold text-white text-lg">PharmaStock</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              La plateforme de gestion intelligente pour les pharmacies d'Afrique de l'Ouest.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Produit
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#fonctionnalites" className="hover:text-emerald-400 transition-colors">Fonctionnalités</a></li>
              <li><a href="#tarification" className="hover:text-emerald-400 transition-colors">Tarification</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:contact@pharmastock.sn" className="hover:text-emerald-400 transition-colors">
                  contact@pharmastock.sn
                </a>
              </li>
              <li>
                <a href="https://wa.me/221000000000" className="hover:text-emerald-400 transition-colors">
                  WhatsApp +221 …
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Légal
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">CGU</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
          © 2026 PharmaStock. Tous droits réservés. Fait avec ❤️ pour les pharmaciens d'Afrique de l'Ouest.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
