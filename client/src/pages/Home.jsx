import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Globe, TreePine, Search, Heart, Star, User, Quote } from 'lucide-react';
import axios from 'axios';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const FAMILIES = [
  { name: 'Famille Aya Boye',      color: 'bg-emerald-50 border-emerald-200 text-emerald-800',  dot: 'bg-emerald-400' },
  { name: 'Famille Ameth Demba',   color: 'bg-blue-50 border-blue-200 text-blue-800',            dot: 'bg-blue-400' },
  { name: 'Famille Diadine Niang', color: 'bg-amber-50 border-amber-200 text-amber-800',         dot: 'bg-amber-400' },
  { name: 'Famille Diop',          color: 'bg-rose-50 border-rose-200 text-rose-800',            dot: 'bg-rose-400' },
];

const QUOTES = [
  { text: 'Ku xam sa bopp, xam na fu jëm.', translation: 'Celui qui se connaît sait où il va.', lang: 'Wolof' },
  { text: 'Kër gi mooy dëkk bi.', translation: 'La maison, c\'est le village.', lang: 'Wolof' },
  { text: 'Nit nit ay garabam.', translation: 'L\'homme est le remède de l\'homme.', lang: 'Wolof' },
];

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalPersons: 0, totalRelationships: 0, totalCountries: 0, totalGenerations: 0 });
  const [recentPersons, setRecentPersons] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [quoteIdx] = useState(() => Math.floor(Math.random() * QUOTES.length));

  useEffect(() => {
    Promise.all([
      axios.get('/api/persons/stats/overview'),
      axios.get('/api/persons?limit=6&sortBy=createdAt&sortOrder=desc'),
    ]).then(([statsRes, personsRes]) => {
      setStats(statsRes.data);
      setRecentPersons(personsRes.data.persons);
    }).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/explorer?search=${encodeURIComponent(searchQuery.trim())}`);
    else navigate('/explorer');
  };

  const quote = QUOTES[quoteIdx];

  return (
    <div className="min-h-screen">

      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 african-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <h1 className="font-poppins font-bold text-4xl md:text-6xl lg:text-7xl mb-6">{t('hero.title')}</h1>
            <p className="font-inter text-lg md:text-xl text-primary-100 mb-8 max-w-3xl mx-auto">{t('hero.subtitle')}</p>

            {/* Barre de recherche rapide */}
            <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher une personne..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-gold-400 text-sm"
                />
              </div>
              <button type="submit" className="bg-gold-400 text-primary-800 px-5 py-3 rounded-lg font-semibold hover:bg-gold-300 transition-colors flex items-center gap-2 text-sm">
                <Search className="w-4 h-4" /> Chercher
              </button>
            </form>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tree" className="bg-gold-400 text-primary-800 px-8 py-4 rounded-lg font-semibold hover:bg-gold-300 transition-colors flex items-center justify-center gap-2">
                <TreePine className="w-5 h-5" /><span>{t('hero.cta_explore')}</span><ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/register" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-800 transition-colors flex items-center justify-center gap-2">
                <Users className="w-5 h-5" /><span>{t('hero.cta_register')}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Statistiques ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users,    value: stats.totalPersons,       label: t('stats.persons') },
              { icon: Heart,    value: stats.totalRelationships, label: t('stats.relationships') },
              { icon: Globe,    value: stats.totalCountries,     label: t('stats.countries') },
              { icon: TreePine, value: stats.totalGenerations,   label: t('stats.generations') },
            ].map((stat, i) => (
              <motion.div key={i} variants={itemVariants} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-primary-800 mb-2">{stat.value.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Citation culturelle ── */}
      <section className="py-14 bg-primary-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Quote className="w-10 h-10 text-gold-400 mx-auto mb-4 opacity-80" />
            <p className="text-2xl md:text-3xl font-semibold italic mb-3">« {quote.text} »</p>
            <p className="text-primary-200 text-lg mb-1">{quote.translation}</p>
            <span className="text-xs text-primary-300 uppercase tracking-widest">{quote.lang}</span>
          </motion.div>
        </div>
      </section>

      {/* ── Familles ── */}
      <section className="py-20 bg-warm-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-primary-800 mb-3">Les familles</h2>
            <p className="text-gray-500 text-lg">Explorez chaque branche de l'arbre généalogique</p>
          </motion.div>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FAMILIES.map((fam, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Link to={`/explorer?familyGroup=${encodeURIComponent(fam.name)}`}
                  className={`flex items-center gap-3 p-5 rounded-xl border-2 ${fam.color} hover:shadow-md transition-all group`}>
                  <span className={`w-4 h-4 rounded-full shrink-0 ${fam.dot}`} />
                  <span className="font-semibold text-sm flex-1">{fam.name}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Dernières personnes ajoutées ── */}
      {recentPersons.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-end justify-between mb-10">
              <div>
                <h2 className="font-poppins font-bold text-3xl md:text-4xl text-primary-800 mb-2">Derniers ajouts</h2>
                <p className="text-gray-500">Les profils récemment enregistrés</p>
              </div>
              <Link to="/explorer" className="text-primary-600 hover:underline text-sm font-medium flex items-center gap-1">
                Voir tout <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {recentPersons.map((person, i) => (
                <motion.div key={person._id} variants={itemVariants}>
                  <Link to={`/person/${person._id}`}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-sm transition-all group">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center shrink-0 overflow-hidden">
                      {person.photo
                        ? <img src={person.photo} alt={person.fullName} className="w-12 h-12 object-cover rounded-full" />
                        : <User className="w-6 h-6 text-primary-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-primary-800 truncate">{person.fullName}</p>
                      {person.nickname && <p className="text-xs text-gray-400 italic truncate">« {person.nickname} »</p>}
                      <p className="text-xs text-gray-400 mt-0.5">{person.familyGroup}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary-400 shrink-0" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Comment ça marche ── */}
      <section className="py-20 bg-warm-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-primary-800 mb-4">{t('features.title')}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Découvrez vos racines en trois étapes simples</p>
          </motion.div>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Search, title: t('features.step1_title'), description: t('features.step1_desc'), color: 'bg-blue-100 text-blue-600' },
              { icon: Heart,  title: t('features.step2_title'), description: t('features.step2_desc'), color: 'bg-red-100 text-red-600' },
              { icon: Star,   title: t('features.step3_title'), description: t('features.step3_desc'), color: 'bg-amber-100 text-amber-600' },
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVariants}
                className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.color} rounded-full mb-6`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-xl text-primary-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Final ── */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-poppins font-bold text-3xl md:text-4xl mb-6">Rejoignez notre communauté</h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Contribuez à préserver et enrichir l'héritage généalogique sénégalais pour les générations futures.
            </p>
            <Link to="/register"
              className="inline-flex items-center gap-2 bg-gold-400 text-primary-800 px-8 py-4 rounded-lg hover:bg-gold-300 transition-colors font-semibold text-lg">
              <Users className="w-6 h-6" /><span>Commencer maintenant</span><ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
