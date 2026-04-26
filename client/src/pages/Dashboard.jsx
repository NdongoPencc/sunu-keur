import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, MapPin, Star, Users, GitBranch, LogOut, Heart, Trash2, Settings } from 'lucide-react';
import toast from 'react-hot-toast';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-2xl font-bold text-primary-800">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loadingFav, setLoadingFav] = useState(true);
  const [activeTab, setActiveTab] = useState('favoris');

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }

    // Charger stats globales
    axios.get('/api/persons/stats/overview')
      .then(r => setStats(r.data))
      .catch(() => {});

    // Charger favoris depuis le profil
    axios.get('/api/auth/profile')
      .then(r => setFavorites(r.data.favorites || []))
      .catch(() => {})
      .finally(() => setLoadingFav(false));
  }, [isAuthenticated, navigate]);

  const removeFavorite = async (personId) => {
    try {
      await axios.delete(`/api/auth/favorites/${personId}`);
      setFavorites(f => f.filter(p => p._id !== personId));
      toast.success('Retiré des favoris');
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Déconnecté avec succès');
  };

  if (!user) return null;

  const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* En-tête profil */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center shrink-0">
            <span className="text-white text-2xl font-bold">
              {(user.firstName?.[0] || user.username?.[0] || '?').toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-primary-800">{fullName}</h1>
              {user.isPremium && (
                <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" /> Premium
                </span>
              )}
              {user.isAdmin && (
                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Admin</span>
              )}
            </div>
            <p className="text-gray-500 text-sm mb-2">@{user.username}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{user.email}</span>
              {user.country && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{user.country}</span>}
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Déconnexion
            </button>
          </div>
        </div>
      </div>

      {/* Stats globales */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard icon={Users} label="Personnalités" value={stats.totalPersons} color="bg-green-100 text-green-700" />
          <StatCard icon={GitBranch} label="Relations" value={stats.totalRelationships} color="bg-blue-100 text-blue-700" />
          <StatCard icon={MapPin} label="Pays" value={stats.totalCountries} color="bg-amber-100 text-amber-700" />
          <StatCard icon={Heart} label="Mes favoris" value={favorites.length} color="bg-rose-100 text-rose-700" />
        </div>
      )}

      {/* Onglets */}
      <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg w-fit">
        {[['favoris', `Favoris (${favorites.length})`, Heart], ['explorer', 'Explorer', Users]].map(([key, label, Icon]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === key ? 'bg-white text-primary-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>

      {/* Onglet Favoris */}
      {activeTab === 'favoris' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {loadingFav ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse" />)}
            </div>
          ) : favorites.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">Aucun favori pour l'instant</p>
              <p className="text-sm mt-1">Explorez les personnalités et ajoutez-les à vos favoris.</p>
              <Link to="/explorer" className="inline-block mt-4 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors">
                Explorer
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {favorites.map(p => (
                <div key={p._id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                    {p.photo
                      ? <img src={p.photo} alt={p.fullName} className="w-10 h-10 rounded-full object-cover" />
                      : <User className="w-5 h-5 text-primary-600" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-primary-800 truncate">{p.fullName}</p>
                    {p.nickname && <p className="text-xs text-gray-400 italic truncate">"{p.nickname}"</p>}
                  </div>
                  <Link to={`/person/${p._id}`} className="text-xs text-primary-600 hover:underline shrink-0">Voir</Link>
                  <button onClick={() => removeFavorite(p._id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Onglet Explorer — accès rapide */}
      {activeTab === 'explorer' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { to: '/explorer', icon: Users, title: 'Explorer les personnalités', desc: 'Parcourir toutes les personnalités avec filtres', color: 'bg-green-50 border-green-200 text-green-700' },
              { to: '/tree', icon: GitBranch, title: 'Arbre généalogique', desc: 'Visualiser les liens familiaux interactifs', color: 'bg-blue-50 border-blue-200 text-blue-700' },
            ].map(({ to, icon: Icon, title, desc, color }) => (
              <Link key={to} to={to} className={`flex items-start gap-4 p-5 rounded-xl border-2 hover:shadow-md transition-shadow ${color}`}>
                <Icon className="w-8 h-8 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm opacity-75 mt-0.5">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
