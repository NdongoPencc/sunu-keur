#!/bin/bash

echo "🚀 Démarrage de SUNU KEUR"
echo "=========================="

echo "✅ Utilisation de MongoDB Atlas (cloud)"

# Démarrer le backend
echo "🔧 Démarrage du backend..."
cd server

if [ ! -f ".env" ]; then
    echo "📝 Création du fichier .env..."
    cp .env.example .env
fi

echo "📊 Chargement des données de test..."
npm run seed &
SEED_PID=$!
wait $SEED_PID

echo "🚀 Démarrage du serveur backend..."
npm run dev &
BACKEND_PID=$!

# Attendre que le backend démarre
sleep 5

# Démarrer le frontend
echo "🎨 Démarrage du frontend..."
cd ../client
npm run dev &
FRONTEND_PID=$!

echo ""
echo "🎉 SUNU KEUR est maintenant en cours d'exécution !"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "Appuyez sur Ctrl+C pour arrêter les serveurs"

# Fonction de nettoyage
cleanup() {
    echo ""
    echo "🛑 Arrêt des serveurs..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT

# Attendre indéfiniment
wait
