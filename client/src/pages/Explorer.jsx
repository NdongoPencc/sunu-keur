import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, User, MapPin, Calendar } from 'lucide-react';

const TARIQAS = ['Tijaniyya', 'Mouridiyya', 'Qadiriyya', 'Layene', 'Autre', 'Aucune'];

const PersonCard = ({ person }) => (
  <Link to={`/person/${person._id}`} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col gap-2 border border-warm-100">
    <div className="flex items-center gap-3">
      {person.photo ? (
        <img src={person.photo} alt={person.fullName} className="w-12 h-12 rounded-full object-cover" />
      ) : (
        <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
          <User className="w-6 h-6 text-primary-600" />
        </div>
      )}
      <div>
        <h3 className="font-semibold text-primary-800 text-sm leading-tight">{person.fullName}</h3>
        {person.nickname && <p className="text-xs text-gray-500 italic">"{person.nickname}"</p>}
      </div>
    </div>
    <div className="flex flex-wrap gap-1 text-xs text-gray-500">
      {person.country && (
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{person.country}</span>
      )}
      {(person.birthYear || person.deathYear) && (
        <span className="flex items-center gap-1 ml-auto">
          <Calendar className="w-3 h-3" />
          {person.birthYear || '?'} – {person.deathYear || (person.isHistoricalFigure ? '?' : 'vivant')}
        </span>
      )}
    </div>
    {person.tariqa && person.tariqa !== 'Aucune' && (
      <span className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full self-start">{person.tariqa}</span>
    )}
  </Link>
);

const Explorer = () => {
  const [searchParams] = useSearchParams();
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({ tariqa: '', country: '', familyGroup: searchParams.get('familyGroup') || '' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const fetchPersons = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 20, ...(search && { search }), ...(filters.tariqa && { tariqa: filters.tariqa }), ...(filters.country && { country: filters.country }), ...(filters.familyGroup && { familyGroup: filters.familyGroup }) };
      const { data } = await axios.get('/api/persons', { params });
      setPersons(data.persons);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch {
      setError('Impossible de charger les personnes. Vérifiez que le serveur est démarré.');
    } finally {
      setLoading(false);
    }
  }, [page, search, filters]);

  useEffect(() => { fetchPersons(); }, [fetchPersons]);

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleFilter = (key, value) => { setFilters(f => ({ ...f, [key]: value })); setPage(1); };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary-800 mb-1">Explorer</h1>
        <p className="text-gray-500">{total} personnalité{total !== 1 ? 's' : ''} répertoriée{total !== 1 ? 's' : ''}</p>
      </div>

      {/* Barre de recherche */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par nom..."
            value={search}
            onChange={handleSearch}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
          />
        </div>
        <button
          onClick={() => setShowFilters(f => !f)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${showFilters ? 'bg-primary-700 text-white border-primary-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
        >
          <Filter className="w-4 h-4" /> Filtres
        </button>
      </div>

      {/* Filtres */}
      {showFilters && (
        <div className="flex flex-wrap gap-3 mb-4 p-4 bg-gray-50 rounded-lg">
          <select
            value={filters.tariqa}
            onChange={e => handleFilter('tariqa', e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
          >
            <option value="">Toutes les tariqas</option>
            {TARIQAS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <input
            type="text"
            placeholder="Pays..."
            value={filters.country}
            onChange={e => handleFilter('country', e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
          />
          {(filters.tariqa || filters.country) && (
            <button onClick={() => { setFilters({ tariqa: '', country: '' }); setPage(1); }} className="text-sm text-red-500 hover:underline">
              Réinitialiser
            </button>
          )}
        </div>
      )}

      {/* Contenu */}
      {error ? (
        <div className="text-center py-16 text-red-500">{error}</div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-4 animate-pulse h-28 border border-warm-100" />
          ))}
        </div>
      ) : persons.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <User className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Aucune personne trouvée.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {persons.map(p => <PersonCard key={p._id} person={p} />)}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50">
                ← Précédent
              </button>
              <span className="text-sm text-gray-500">Page {page} / {totalPages}</span>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-4 py-2 rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50">
                Suivant →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Explorer;
