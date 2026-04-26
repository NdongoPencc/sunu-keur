#!/bin/bash

echo "🧪 Test de l'installation SUNU KEUR"
echo "===================================="

# Vérifier Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js: $NODE_VERSION"
else
    echo "❌ Node.js non installé"
    exit 1
fi

# Vérifier npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm: $NPM_VERSION"
else
    echo "❌ npm non installé"
    exit 1
fi

# Vérifier MongoDB
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB installé"
else
    echo "⚠️  MongoDB non trouvé dans PATH"
fi

# Vérifier les dépendances backend
echo ""
echo "📦 Vérification des dépendances backend..."
cd server
if [ -f "package.json" ]; then
    echo "✅ package.json backend trouvé"
    if [ -d "node_modules" ]; then
        echo "✅ node_modules backend présent"
    else
        echo "📥 Installation des dépendances backend..."
        npm install
    fi
else
    echo "❌ package.json backend manquant"
    exit 1
fi

# Vérifier les dépendances frontend
echo ""
echo "🎨 Vérification des dépendances frontend..."
cd ../client
if [ -f "package.json" ]; then
    echo "✅ package.json frontend trouvé"
    if [ -d "node_modules" ]; then
        echo "✅ node_modules frontend présent"
    else
        echo "📥 Installation des dépendances frontend..."
        npm install
    fi
else
    echo "❌ package.json frontend manquant"
    exit 1
fi

echo ""
echo "🎉 Installation vérifiée avec succès !"
echo ""
echo "Pour démarrer l'application:"
echo "  ./start.sh"
echo ""
echo "Ou manuellement:"
echo "  1. Démarrer MongoDB: mongod"
echo "  2. Backend: cd server && npm run dev"
echo "  3. Frontend: cd client && npm run dev"
