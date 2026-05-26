import React from 'react';

const FooterLogo: React.FC = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="8" fill="#10B981" />
    <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6V7z" fill="white" />
  </svg>
);

const TwitterIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const LinkedinIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.339 18V9.872H5.667V18zM7.003 8.71a1.548 1.548 0 1 0 0-3.095 1.548 1.548 0 0 0 0 3.095zM18.339 18v-4.452c0-2.4-1.301-3.516-3.036-3.516-1.401 0-2.027.77-2.377 1.31V9.872h-2.671c.035.754 0 8.128 0 8.128h2.671v-4.539c0-.241.017-.481.088-.654.193-.481.633-.979 1.371-.979.967 0 1.354.738 1.354 1.82V18z" />
  </svg>
);
const WhatsappIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <FooterLogo />
              <span className="font-semibold text-white text-lg">PharmaStock</span>
            </div>
            <p className="text-sm text-white font-medium mb-2">
              Gestion intelligente de pharmacie
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              La plateforme SaaS pensée pour les pharmaciens d'Afrique de l'Ouest, de la gestion
              du stock à l'OCR factures.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Twitter" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-pharma-green-500 text-white transition-colors">
                <TwitterIcon />
              </a>
              <a href="#" aria-label="LinkedIn" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-pharma-green-500 text-white transition-colors">
                <LinkedinIcon />
              </a>
              <a href="#" aria-label="WhatsApp" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-pharma-green-500 text-white transition-colors">
                <WhatsappIcon />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Produit
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#fonctionnalites" className="hover:text-pharma-green-100 transition-colors">Fonctionnalités</a></li>
              <li><a href="#comment-ca-marche" className="hover:text-pharma-green-100 transition-colors">Comment ça marche</a></li>
              <li><a href="#programme-pilote" className="hover:text-pharma-green-100 transition-colors">Programme Pilote</a></li>
              <li><a href="#faq" className="hover:text-pharma-green-100 transition-colors">FAQ</a></li>
              <li><a href="https://app.pharmastock.sn" className="hover:text-pharma-green-100 transition-colors">Connexion</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:contact@pharmastock.sn" className="hover:text-pharma-green-100 transition-colors">
                  contact@pharmastock.sn
                </a>
              </li>
              <li>
                <a href="mailto:support@pharmastock.sn" className="hover:text-pharma-green-100 transition-colors">
                  support@pharmastock.sn
                </a>
              </li>
              <li>
                <a href="https://wa.me/221000000000" className="hover:text-pharma-green-100 transition-colors">
                  WhatsApp +221 …
                </a>
              </li>
              <li className="text-slate-400">Dakar, Sénégal</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Légal
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-pharma-green-100 transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-pharma-green-100 transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-pharma-green-100 transition-colors">CGU</a></li>
              <li><a href="#" className="hover:text-pharma-green-100 transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 text-center text-sm text-slate-400">
          © 2026 PharmaStock. Tous droits réservés. Fait avec ❤️ pour les pharmaciens d'Afrique de l'Ouest.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
