import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SK</span>
              </div>
              <span className="font-poppins font-bold text-xl">SUNU KEUR</span>
            </div>
            <p className="text-primary-200 mb-6 max-w-md">
              Notre plateforme connecte les familles sénégalaises et la diaspora africaine à travers leurs racines communes et leurs liens spirituels.
            </p>
            <div className="flex items-center space-x-2 text-primary-200">
              <Heart className="w-4 h-4 text-gold-400" />
              <span className="text-sm">Fait avec amour pour la communauté</span>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-200 hover:text-white transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/explorer" className="text-primary-200 hover:text-white transition-colors">
                  {t('nav.explorer')}
                </Link>
              </li>
              <li>
                <Link to="/tree" className="text-primary-200 hover:text-white transition-colors">
                  {t('nav.tree')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-200 hover:text-white transition-colors">
                  {t('footer.about')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-400" />
                <span className="text-primary-200 text-sm">contact@sunu-keur.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-400" />
                <span className="text-primary-200 text-sm">+221 77 123 45 67</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span className="text-primary-200 text-sm">Dakar, Sénégal</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-primary-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-200 text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-primary-200 hover:text-white text-sm transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link to="/terms" className="text-primary-200 hover:text-white text-sm transition-colors">
                {t('footer.terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
