import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, MapPin, Calendar, ArrowLeft, Heart, Users, BookOpen, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

// ─── Carte personne cliquable ─────────────────────────────────────────────────
const PersonCard = ({ person, badge }) => (
  <Link to={`/person/${person._id}`}
    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all group">
    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0 overflow-hidden">
      {person.photo
        ? <img src={person.photo} alt={person.fullName} className="w-10 h-10 object-cover rounded-full" />
        : <User className="w-5 h-5 text-primary-500" />}
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-sm text-primary-800 truncate">{person.fullName}</p>
      {person.nickname && <p className="text-xs text-gray-400 italic truncate">« {person.nickname} »</p>}
    </div>
    {badge && <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 shrink-0">{badge}</span>}
    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary-400 shrink-0" />
  </Link>
);

// ─── Section avec titre ───────────────────────────────────────────────────────
const Section = ({ title, color = 'green', count, children }) => {
  const colors = {
    green:  'border-green-400 bg-green-50 text-green-800',
    red:    'border-red-400 bg-red-50 text-red-800',
    blue:   'border-blue-400 bg-blue-50 text-blue-800',
    amber:  'border-amber-400 bg-amber-50 text-amber-800',
    purple: 'border-purple-400 bg-purple-50 text-purple-800',
    gray:   'border-gray-300 bg-gray-50 text-gray-700',
  };
  return (
    <div className="mb-6">
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border mb-3 ${colors[color]}`}>
        {title}
        {count !== undefined && <span className="opacity-60">({count})</span>}
      </div>
      <div className="space-y-2 pl-1">
        {children}
      </div>
    </div>
  );
};

// ─── Sous-section enfants par mère ────────────────────────────────────────────
const MotherGroup = ({ mere, children }) => (
  <div className="mb-4">
    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
      <span className="w-3 h-3 rounded-full bg-red-300 inline-block" />
      Avec {mere}
      <span className="text-gray-400 font-normal normal-case">({children.length} enfant{children.length > 1 ? 's' : ''})</span>
    </p>
    <div className="space-y-1.5 pl-4 border-l-2 border-red-100">
      {children}
    </div>
  </div>
);

// ─── Logique de catégorisation des relations ──────────────────────────────────
function categorize(relations, personId) {
  const parents = [];
  const epoux = [];
  const enfants = []; // { person, mere }
  const fratrie = [];
  const autres = [];

  relations.forEach(r => {
    const isSource = r.person1Id?._id === personId;
    const other = isSource ? r.person2Id : r.person1Id;
    if (!other) return;
    const type = r.relationshipType;

    if (type === 'mariage' || type === 'alliance_matrimoniale') {
      epoux.push({ person: other, type });
      return;
    }
    if (type === 'frere' || type === 'soeur') {
      fratrie.push({ person: other, type });
      return;
    }
    if (type === 'parent' || type === 'grand_parent') {
      if (isSource) {
        // Cette personne EST le parent → other est son enfant
        const mere = r.description?.fr?.replace('Mère : ', '') || null;
        enfants.push({ person: other, mere });
      } else {
        // Cette personne EST l'enfant → other est son parent
        parents.push({ person: other, type });
      }
      return;
    }
    if (type === 'enfant' || type === 'petit_enfant') {
      if (isSource) {
        enfants.push({ person: other, mere: null });
      } else {
        parents.push({ person: other, type });
      }
      return;
    }
    autres.push({ person: other, type });
  });

  // Grouper enfants par mère
  const enfantsParMere = {};
  const enfantsSansMere = [];
  enfants.forEach(e => {
    if (e.mere) {
      if (!enfantsParMere[e.mere]) enfantsParMere[e.mere] = [];
      enfantsParMere[e.mere].push(e.person);
    } else {
      enfantsSansMere.push(e.person);
    }
  });

  return { parents, epoux, enfants, enfantsParMere, enfantsSansMere, fratrie, autres };
}

const TYPE_LABELS = {
  grand_parent: 'Grand-parent', petit_enfant: 'Petit-enfant',
  disciple: 'Disciple', maitre: 'Maître',
  ami_spirituel: 'Ami spirituel', allié: 'Allié',
  oncle: 'Oncle', tante: 'Tante', neveu: 'Neveu', niece: 'Nièce',
  cousin: 'Cousin', cousine: 'Cousine',
  beau_frere: 'Beau-frère', belle_soeur: 'Belle-sœur',
  lien_familial: 'Lien familial',
};

// ─── Page principale ──────────────────────────────────────────────────────────
export default function PersonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [person, setPerson] = useState(null);
  const [relations, setRelations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('relations');
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setLoading(true); setError(null);
    Promise.all([
      axios.get(`/api/persons/${id}`),
      axios.get('/api/relationships', { params: { personId: id } }),
    ]).then(([pRes, rRes]) => {
      setPerson(pRes.data);
      setRelations(rRes.data.relationships);
    }).catch(() => setError('Impossible de charger le profil.'))
      .finally(() => setLoading(false));
  }, [id]);

  const toggleFav = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      if (isFav) { await axios.delete(`/api/auth/favorites/${id}`); toast.success('Retiré des favoris'); }
      else { await axios.post(`/api/auth/favorites/${id}`); toast.success('Ajouté aux favoris'); }
      setIsFav(f => !f);
    } catch { toast.error('Erreur'); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>;
  if (error) return <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-red-500"><p>{error}</p><button onClick={() => navigate(-1)} className="text-sm text-primary-600 hover:underline">← Retour</button></div>;
  if (!person) return null;

  const { parents, epoux, enfants, enfantsParMere, enfantsSansMere, fratrie, autres } = categorize(relations, id);
  const bio = person.bio?.fr || person.bio?.en || '';
  const totalRelations = relations.length;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">

      {/* Retour */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-primary-700 mb-5 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Retour
      </button>

      {/* ── Carte profil ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center shrink-0 overflow-hidden">
            {person.photo
              ? <img src={person.photo} alt={person.fullName} className="w-20 h-20 object-cover" />
              : <User className="w-10 h-10 text-primary-400" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-primary-800">{person.fullName}</h1>
              {person.isHistoricalFigure && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Figure historique</span>}
              <span className={`text-xs px-2 py-0.5 rounded-full ${person.status === 'vérifié' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{person.status}</span>
            </div>
            {person.nickname && <p className="text-gray-500 italic text-sm mb-2">« {person.nickname} »</p>}
            {person.arabicName && <p className="text-base text-gray-600 mb-2" dir="rtl">{person.arabicName}</p>}
            <div className="flex flex-wrap gap-3 text-sm text-gray-500">
              {person.country && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{person.country}{person.region ? `, ${person.region}` : ''}</span>}
              {(person.birthYear || person.deathYear) && <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{person.birthYear || '?'} – {person.deathYear || 'vivant'}</span>}
              {person.tariqa && person.tariqa !== 'Aucune' && <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{person.tariqa}</span>}
              {person.familyGroup && <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{person.familyGroup}</span>}
            </div>
          </div>
          <button onClick={toggleFav}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors shrink-0 self-start ${isFav ? 'bg-rose-50 border-rose-300 text-rose-600' : 'border-gray-200 text-gray-400 hover:bg-gray-50'}`}>
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
            {isFav ? 'Favori' : 'Ajouter'}
          </button>
        </div>
      </div>

      {/* ── Onglets ── */}
      <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-xl w-fit">
        {[['relations', `Relations (${totalRelations})`, Users], ['bio', 'Biographie', BookOpen]].map(([key, label, Icon]) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === key ? 'bg-white text-primary-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>

      {/* ── Onglet Relations ── */}
      {activeTab === 'relations' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {totalRelations === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <Users className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p>Aucune relation enregistrée.</p>
            </div>
          ) : (
            <>
              {/* Parents */}
              {parents.length > 0 && (
                <Section title="👨‍👩‍👧 Parents" color="green" count={parents.length}>
                  {parents.map((p, i) => <PersonCard key={i} person={p.person} badge={p.type === 'grand_parent' ? 'Grand-parent' : 'Parent'} />)}
                </Section>
              )}

              {/* Époux / Épouses */}
              {epoux.length > 0 && (
                <Section title="💍 Époux / Épouses" color="red" count={epoux.length}>
                  {epoux.map((e, i) => <PersonCard key={i} person={e.person} badge={i === 0 ? '1ère union' : i === 1 ? '2ème union' : i === 2 ? '3ème union' : `${i + 1}ème union`} />)}
                </Section>
              )}

              {/* Enfants */}
              {enfants.length > 0 && (
                <Section title="👶 Enfants" color="amber" count={enfants.length}>
                  {/* Enfants groupés par mère */}
                  {Object.entries(enfantsParMere).map(([mere, children]) => (
                    <MotherGroup key={mere} mere={mere} children={children}>
                      {children.map((p, i) => <PersonCard key={i} person={p} />)}
                    </MotherGroup>
                  ))}
                  {/* Enfants sans mère précisée */}
                  {enfantsSansMere.map((p, i) => <PersonCard key={i} person={p} />)}
                </Section>
              )}

              {/* Fratrie */}
              {fratrie.length > 0 && (
                <Section title="👫 Frères & Sœurs" color="blue" count={fratrie.length}>
                  {fratrie.map((f, i) => <PersonCard key={i} person={f.person} badge={f.type === 'soeur' ? 'Sœur' : 'Frère'} />)}
                </Section>
              )}

              {/* Autres relations */}
              {autres.length > 0 && (
                <Section title="🔗 Autres liens" color="gray" count={autres.length}>
                  {autres.map((a, i) => <PersonCard key={i} person={a.person} badge={TYPE_LABELS[a.type] || a.type?.replace(/_/g, ' ')} />)}
                </Section>
              )}
            </>
          )}
        </div>
      )}

      {/* ── Onglet Biographie ── */}
      {activeTab === 'bio' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {bio ? (
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{bio}</p>
          ) : (
            <div className="text-center py-10 text-gray-400">
              <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p>Aucune biographie disponible.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
