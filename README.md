# 🌍 SUNU KEUR - Plateforme Généalogique Sénégalaise

**SUNU KEUR** (signifiant "Notre Maison" en Wolof) est une plateforme web moderne dédiée à l'exploration et la préservation des liens familiaux et spirituels de la communauté sénégalaise et sa diaspora africaine.

## 🎯 Fonctionnalités Principales

- **🌳 Arbre Généalogique Interactif** - Visualisation D3.js avec zoom, pan et filtres
- **👥 Base de Données Familiale** - Plus de 150 personnalités historiques sénégalaises réelles
- **🔍 Recherche Avancée** - Par nom, région, tariqa, époque
- **🌐 Multilingue** - Français, Anglais, Arabe avec support RTL
- **🔗 Connexions Spirituelles** - Liens Tijaniyya, Mouridiyya, alliances matrimoniales
- **📱 Responsive Design** - Interface moderne avec Tailwind CSS
- **🔐 Authentification JWT** - Système utilisateur complet

## 🚀 Installation Rapide

```bash
# 1. Installer les dépendances
cd server && npm install
cd ../client && npm install

# 2. Configurer l'environnement
cd ../server
cp .env.example .env

# 3. Démarrer MongoDB
mongod

# 4. Charger les données de test
npm run seed

# 5. Démarrer l'application
npm run dev

cat > server/.env.example << 'EOF'
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sunu-keur
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
NODE_ENV=development
