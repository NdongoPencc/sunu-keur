import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-warm-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Illustration 404 */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-100 to-gold-100 rounded-full flex items-center justify-center mb-6">
              <span className="text-6xl font-bold text-primary-600">404</span>
            </div>
          </div>

          <h1 className="font-poppins font-bold text-3xl text-primary-800 mb-4">
            Page non trouvée
          </h1>
          
          <p className="text-gray-600 mb-8">
            Désolé, la page que vous recherchez semble avoir été déplacée ou n'existe plus. 
            Peut-être qu'elle fait partie d'une branche familiale que nous n'avons pas encore explorée ?
          </p>

          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-medium w-full justify-center"
            >
              <Home className="w-5 h-5" />
              <span>Retour à l'accueil</span>
            </Link>
            
            <Link
              to="/explorer"
              className="inline-flex items-center space-x-2 border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors font-medium w-full justify-center"
            >
              <Search className="w-5 h-5" />
              <span>Explorer les familles</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
