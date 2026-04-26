const mongoose = require('mongoose');
const Person = require('../models/Person');
const Relationship = require('../models/Relationship');
require('dotenv').config();

// ─── INDEX MAP (pour lisibilité) ───────────────────────────────────────────
// [0]  Aya Boye
// [1]  Diari Boye Aya
// [2]  Maboye Aya
// [3]  Mairama Boye Aya
// [4]  Ramata Boye Aya
// [5]  Aissata Boye Aya
// [6]  Bintou Boye Aya
// [7]  Oumy Diack Ramata Boye
// [8]  Saer Dienma
// [9]  Paté Dienma
// [10] Coura Dienma
// [11] Taxré Dienma
// [12] Penda Dienma
// [13] Fama Dienma
// [14] Lobe Dienma
// [15] Ameth Demba
// [16] Boubacar Ameth
// [17] Moussa Boubacar
// [18] Bakar Niang
// [19] Diadine Niang
// [20] Mactar Diadine
// [21] Wogue Diadine
// ── Branche paternelle de Moustapha Niang ──
// [22] Moudou Bocar NIANG
// [23] Awa NIANG
// [24] Serigne Issa NIANG (dit Issa Awa NIANG) — père de Moustapha
// ── Branche maternelle (Diop) ──
// [25] Tafsir Haby DIOP
// [26] Abdourahmane DIOP
// [27] Sokhna Fatou DIOP
// [28] Sokhna Aminta DIOP  — mère de Moustapha Niang
// [29] Serigne Babacar DIOP
// [30] Sokhna Woulimata DIOP
// [31] Sokhna Seynabou DIOP
// ── Moustapha Niang et sa famille ──
// [32] Moustapha NIANG
// [33] Fatou GAYE        (1ère femme)
// [34] Aida NIANG        (2ème femme)
// [35] Woulimata SALL    (3ème femme)
// [36] Néné NDIAYE       (4ème femme)
// ── Enfants de Fatou GAYE ──
// [37] El Hadji Seydou NIANG
// [38] Serigne Oumar NIANG
// [39] Sofi NIANG (jumelle)
// [40] Astou Kane NIANG (jumelle)
// [41] Cheikh Tidiane NIANG
// [42] Serigne Moustapha NIANG
// [43] Serigne Issa NIANG (fils)
// [44] Tafsir Haby NIANG
// ── Enfants de Aida NIANG ──
// [45] Babacar NIANG
// [46] Pape Malick NIANG
// [47] Abdourahmane NIANG
// [48] Mamadou Gaye NIANG dit Kao
// ── Enfants de Woulimata SALL ──
// [49] Oustaz Diaga NIANG
// [50] Mame Cheikh Ahmed Tidiane NIANG
// ── Autres enfants de Sokhna Aminta DIOP ──
// [51] Faty Aminta DIOP
// [52] Wouly Sall
// [53] Fatou NIANG
// [54] Cheikh Ahmed Tidiane NIANG (père : Issa Awa NIANG)
// ── Enfants de Wouly Sall [52] ──
// [55] Bana Sall
// [56] Adama NIANG
// [57] Amadou Sall
// [58] Makhtar Sall
// [59] Niane Baidy Sall
// [60] Ndeye Wouly Sall
// [61] Khady NIANG
// ── Enfants de Faty Aminta DIOP [51] ──
// [62] Dieynabou LY
// [63] Khady Niane
// [64] Serigne Niane
// [65] Abdourahmane Niane
// [66] Wouly Niane
// [67] Bocar Niane
// ── Enfants de Fatou NIANG [53] ──
// [68] Khalifa Oumar Gaye
// ── Enfants de Cheikh Ahmed Tidiane NIANG [54] ──
// [69] Rokhaya DIOP        (1ère femme)
// [70] Khady NIANG         (2ème femme, sans enfant)
// [71] Fat NDIAYE          (3ème femme)
// ── Enfants avec Rokhaya DIOP [69] ──
// [72] Issa NIANG
// [73] Asta NIANG
// [74] Ndeye NIANG
// [75] Woulimata NIANG
// [76] Fat NIANG
// [77] Abdourahmane NIANG
// [78] Khalifa NIANG
// [79] Mamadou NIANG
// ── Enfant avec Fat NDIAYE [71] ──
// [80] Rokhaya NIANG

const persons = [
  // ── FAMILLE AYA BOYE ──────────────────────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Aya Boye", nickname: "Ancêtre fondateur", country: "Sénégal", region: "Thiès", generation: 1, familyGroup: "Famille Aya Boye", isHistoricalFigure: true, status: "vérifié", bio: { fr: "Ancêtre fondateur de la famille Aya Boye", en: "Founding ancestor of Aya Boye family", ar: "" } },
  { _id: new mongoose.Types.ObjectId(), fullName: "Diari Boye Aya", country: "Sénégal", generation: 2, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Maboye Aya", country: "Sénégal", generation: 2, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Mairama Boye Aya", country: "Sénégal", generation: 2, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Ramata Boye Aya", country: "Sénégal", generation: 2, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Aissata Boye Aya", country: "Sénégal", generation: 2, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Bintou Boye Aya", country: "Sénégal", generation: 2, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Oumy Diack Ramata Boye", country: "Sénégal", generation: 3, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Saer Dienma", nickname: "Saer Diene", country: "Sénégal", generation: 4, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Paté Dienma", country: "Sénégal", generation: 5, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Coura Dienma", country: "Sénégal", generation: 6, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Taxré Dienma", country: "Sénégal", generation: 6, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Penda Dienma", country: "Sénégal", generation: 6, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Fama Dienma", nickname: "Fawade Dienma", country: "Sénégal", generation: 6, familyGroup: "Famille Aya Boye", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Lobe Dienma", country: "Sénégal", generation: 6, familyGroup: "Famille Aya Boye", status: "vérifié" },

  // ── FAMILLE AMETH DEMBA ───────────────────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Ameth Demba", nickname: "Ameth Deme", country: "Sénégal", generation: 1, familyGroup: "Famille Ameth Demba", isHistoricalFigure: true, status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Boubacar Ameth", country: "Sénégal", generation: 2, familyGroup: "Famille Ameth Demba", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Moussa Boubacar", country: "Sénégal", generation: 3, familyGroup: "Famille Ameth Demba", status: "vérifié" },

  // ── FAMILLE DIADINE NIANG ─────────────────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Bakar Niang", country: "Sénégal", generation: 1, familyGroup: "Famille Diadine Niang", isHistoricalFigure: true, status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Diadine Niang", country: "Sénégal", generation: 3, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Mactar Diadine", country: "Sénégal", generation: 4, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Wogue Diadine", country: "Sénégal", generation: 4, familyGroup: "Famille Diadine Niang", status: "vérifié" },

  // ── BRANCHE PATERNELLE DE MOUSTAPHA NIANG ────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Moudou Bocar NIANG", country: "Sénégal", generation: 6, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Awa NIANG", country: "Sénégal", generation: 6, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Serigne Issa NIANG", nickname: "Issa Awa NIANG", country: "Sénégal", generation: 7, familyGroup: "Famille Diadine Niang", status: "vérifié", bio: { fr: "Fils de Moudou Bocar NIANG et de Awa NIANG. Père de Moustapha NIANG.", en: "", ar: "" } },

  // ── BRANCHE MATERNELLE DE MOUSTAPHA NIANG (famille DIOP) ─────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Tafsir Haby DIOP", country: "Sénégal", generation: 5, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Abdourahmane DIOP", country: "Sénégal", generation: 6, familyGroup: "Famille Diop", status: "vérifié", bio: { fr: "Fils de Tafsir Haby DIOP. Père de Sokhna Aminta DIOP, mère de Moustapha NIANG.", en: "", ar: "" } },
  { _id: new mongoose.Types.ObjectId(), fullName: "Sokhna Fatou DIOP", country: "Sénégal", generation: 7, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Sokhna Aminta DIOP", country: "Sénégal", generation: 7, familyGroup: "Famille Diop", status: "vérifié", bio: { fr: "Fille d'Abdourahmane DIOP. Mère de Moustapha NIANG (avec Serigne Issa NIANG).", en: "", ar: "" } },
  { _id: new mongoose.Types.ObjectId(), fullName: "Serigne Babacar DIOP", country: "Sénégal", generation: 7, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Sokhna Woulimata DIOP", country: "Sénégal", generation: 7, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Sokhna Seynabou DIOP", country: "Sénégal", generation: 7, familyGroup: "Famille Diop", status: "vérifié" },

  // ── MOUSTAPHA NIANG ET SES FEMMES ─────────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Moustapha NIANG", country: "Sénégal", generation: 8, familyGroup: "Famille Diadine Niang", status: "vérifié", bio: { fr: "Fils de Serigne Issa NIANG (dit Issa Awa NIANG) et de Sokhna Aminta DIOP. Père de 14 enfants issus de quatre unions.", en: "", ar: "" } },
  { _id: new mongoose.Types.ObjectId(), fullName: "Fatou GAYE", nickname: "1ère dame", country: "Sénégal", generation: 8, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Aida NIANG", nickname: "2ème dame", country: "Sénégal", generation: 8, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Woulimata SALL", nickname: "3ème dame", country: "Sénégal", generation: 8, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Néné NDIAYE", nickname: "4ème dame", country: "Sénégal", generation: 8, familyGroup: "Famille Diadine Niang", status: "vérifié" },

  // ── ENFANTS DE FATOU GAYE (1ère dame) ────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "El Hadji Seydou NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Serigne Oumar NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Sofi NIANG", nickname: "Jumelle", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Astou Kane NIANG", nickname: "Jumelle", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Cheikh Tidiane NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Serigne Moustapha NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Serigne Issa NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Tafsir Haby NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },

  // ── ENFANTS DE AIDA NIANG (2ème dame) ────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Babacar NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Pape Malick NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Abdourahmane NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Mamadou Gaye NIANG", nickname: "Kao", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },

  // ── ENFANTS DE WOULIMATA SALL (3ème dame) ────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Oustaz Diaga NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Mame Cheikh Ahmed Tidiane NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diadine Niang", status: "vérifié" },

  // ── AUTRES ENFANTS DE SOKHNA AMINTA DIOP [28] ────────────────────────────
  // [51] Faty Aminta DIOP
  // [52] Wouly Sall
  // [53] Fatou NIANG
  // [54] Cheikh Ahmed Tidiane NIANG (fils de Issa Awa NIANG et Sokhna Aminta DIOP)
  { _id: new mongoose.Types.ObjectId(), fullName: "Faty Aminta DIOP", country: "Sénégal", generation: 8, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Wouly Sall", country: "Sénégal", generation: 8, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Fatou NIANG", country: "Sénégal", generation: 8, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Cheikh Ahmed Tidiane NIANG", country: "Sénégal", generation: 8, familyGroup: "Famille Diop", status: "vérifié", bio: { fr: "Fils de Serigne Issa NIANG (dit Issa Awa NIANG) et de Sokhna Aminta DIOP.", en: "", ar: "" } },

  // ── ENFANTS DE WOULY SALL [52] ───────────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Bana Sall", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Adama NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Amadou Sall", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Makhtar Sall", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Niane Baidy Sall", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Ndeye Wouly Sall", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Khady NIANG", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },

  // ── ENFANTS DE FATY AMINTA DIOP [51] ─────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Dieynabou LY", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Khady Niane", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Serigne Niane", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Abdourahmane Niane", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Wouly Niane", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Bocar Niane", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },

  // ── ENFANTS DE FATOU NIANG [53] ──────────────────────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Khalifa Oumar Gaye", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },

  // ── CHEIKH AHMED TIDIANE NIANG [54] ET SES FEMMES ────────────────────────
  { _id: new mongoose.Types.ObjectId(), fullName: "Rokhaya DIOP", nickname: "1ère dame", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Khady NIANG", nickname: "2ème dame", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Fat NDIAYE", nickname: "3ème dame", country: "Sénégal", generation: 9, familyGroup: "Famille Diop", status: "vérifié" },

  // ── ENFANTS DE ROKHAYA DIOP [69] avec Cheikh Ahmed Tidiane NIANG [54] ────
  { _id: new mongoose.Types.ObjectId(), fullName: "Issa NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Asta NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Ndeye NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Woulimata NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Fat NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Abdourahmane NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Khalifa NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
  { _id: new mongoose.Types.ObjectId(), fullName: "Mamadou NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },

  // ── ENFANT DE FAT NDIAYE [71] avec Cheikh Ahmed Tidiane NIANG [54] ───────
  { _id: new mongoose.Types.ObjectId(), fullName: "Rokhaya NIANG", country: "Sénégal", generation: 10, familyGroup: "Famille Diop", status: "vérifié" },
];

// Helper pour créer une relation parent→enfant avec indication de la mère
const parentRel = (parentIdx, childIdx, mere = null) => ({
  person1Id: persons[parentIdx]._id,
  person2Id: persons[childIdx]._id,
  relationshipType: "parent",
  strength: 10,
  ...(mere ? { description: { fr: `Mère : ${mere}`, en: "", ar: "" } } : {})
});

const mariageRel = (idx1, idx2, rang) => ({
  person1Id: persons[idx1]._id,
  person2Id: persons[idx2]._id,
  relationshipType: "mariage",
  strength: 10,
  description: { fr: rang, en: "", ar: "" }
});

const relationships = [
  // ── AYA BOYE → enfants ───────────────────────────────────────────────────
  parentRel(0, 1), parentRel(0, 2), parentRel(0, 3),
  parentRel(0, 4), parentRel(0, 5), parentRel(0, 6),
  // Branche Ramata
  parentRel(4, 7), parentRel(7, 8), parentRel(8, 9),
  parentRel(9, 10), parentRel(9, 11), parentRel(9, 12),
  parentRel(9, 13), parentRel(9, 14),

  // ── AMETH DEMBA ──────────────────────────────────────────────────────────
  parentRel(15, 16), parentRel(16, 17),

  // ── FAMILLE DIADINE NIANG ─────────────────────────────────────────────────
  { person1Id: persons[18]._id, person2Id: persons[19]._id, relationshipType: "grand_parent", strength: 9 },
  parentRel(19, 20), parentRel(19, 21),

  // ── BRANCHE PATERNELLE : Moudou Bocar + Awa → Issa NIANG ─────────────────
  // Mariage Moudou Bocar [22] × Awa NIANG [23]
  mariageRel(22, 23, "Union"),
  // Issa NIANG [24] est enfant des deux
  parentRel(22, 24, "Awa NIANG"),
  parentRel(23, 24),

  // ── BRANCHE MATERNELLE : Tafsir Haby DIOP → Abdourahmane → enfants ───────
  parentRel(25, 26), // Tafsir Haby DIOP → Abdourahmane DIOP
  parentRel(26, 27), // Abdourahmane → Sokhna Fatou DIOP
  parentRel(26, 28), // Abdourahmane → Sokhna Aminta DIOP
  parentRel(26, 29), // Abdourahmane → Serigne Babacar DIOP
  parentRel(26, 30), // Abdourahmane → Sokhna Woulimata DIOP
  parentRel(26, 31), // Abdourahmane → Sokhna Seynabou DIOP

  // ── MARIAGE Issa NIANG [24] × Sokhna Aminta DIOP [28] → Moustapha [32] ──
  mariageRel(24, 28, "Union"),
  parentRel(24, 32, "Sokhna Aminta DIOP"), // père
  parentRel(28, 32),                        // mère

  // ── MARIAGES DE MOUSTAPHA NIANG [32] ─────────────────────────────────────
  mariageRel(32, 33, "1ère union"),
  mariageRel(32, 34, "2ème union"),
  mariageRel(32, 35, "3ème union"),
  mariageRel(32, 36, "4ème union"),

  // ── ENFANTS DE FATOU GAYE [33] avec Moustapha [32] ───────────────────────
  parentRel(32, 37, "Fatou GAYE"), parentRel(33, 37),
  parentRel(32, 38, "Fatou GAYE"), parentRel(33, 38),
  parentRel(32, 39, "Fatou GAYE"), parentRel(33, 39),
  parentRel(32, 40, "Fatou GAYE"), parentRel(33, 40),
  parentRel(32, 41, "Fatou GAYE"), parentRel(33, 41),
  parentRel(32, 42, "Fatou GAYE"), parentRel(33, 42),
  parentRel(32, 43, "Fatou GAYE"), parentRel(33, 43),
  parentRel(32, 44, "Fatou GAYE"), parentRel(33, 44),
  // Jumelles
  { person1Id: persons[39]._id, person2Id: persons[40]._id, relationshipType: "soeur", strength: 10, description: { fr: "Jumelles", en: "Twins", ar: "" } },

  // ── ENFANTS DE AIDA NIANG [34] avec Moustapha [32] ───────────────────────
  parentRel(32, 45, "Aida NIANG"), parentRel(34, 45),
  parentRel(32, 46, "Aida NIANG"), parentRel(34, 46),
  parentRel(32, 47, "Aida NIANG"), parentRel(34, 47),
  parentRel(32, 48, "Aida NIANG"), parentRel(34, 48),

  // ── ENFANTS DE WOULIMATA SALL [35] avec Moustapha [32] ───────────────────
  parentRel(32, 49, "Woulimata SALL"), parentRel(35, 49),
  parentRel(32, 50, "Woulimata SALL"), parentRel(35, 50),

  // ── AUTRES ENFANTS DE SOKHNA AMINTA DIOP [28] ────────────────────────────
  // [51] Faty Aminta DIOP, [52] Wouly Sall, [53] Fatou NIANG, [54] Cheikh Ahmed Tidiane NIANG
  parentRel(28, 51),
  parentRel(28, 52),
  parentRel(28, 53),
  parentRel(28, 54),
  // Cheikh Ahmed Tidiane NIANG [54] a aussi comme père Issa Awa NIANG [24]
  parentRel(24, 54, "Sokhna Aminta DIOP"),

  // ── ENFANTS DE WOULY SALL [52] ───────────────────────────────────────────
  parentRel(52, 55), parentRel(52, 56), parentRel(52, 57),
  parentRel(52, 58), parentRel(52, 59), parentRel(52, 60),
  parentRel(52, 61),

  // ── ENFANTS DE FATY AMINTA DIOP [51] ─────────────────────────────────────
  parentRel(51, 62), parentRel(51, 63), parentRel(51, 64),
  parentRel(51, 65), parentRel(51, 66), parentRel(51, 67),

  // ── ENFANTS DE FATOU NIANG [53] ──────────────────────────────────────────
  parentRel(53, 68),

  // ── MARIAGES DE CHEIKH AHMED TIDIANE NIANG [54] ───────────────────────────
  mariageRel(54, 69, "1ère union"),
  mariageRel(54, 70, "2ème union"),
  mariageRel(54, 71, "3ème union"),

  // ── ENFANTS AVEC ROKHAYA DIOP [69] ───────────────────────────────────────
  parentRel(54, 72, "Rokhaya DIOP"), parentRel(69, 72),
  parentRel(54, 73, "Rokhaya DIOP"), parentRel(69, 73),
  parentRel(54, 74, "Rokhaya DIOP"), parentRel(69, 74),
  parentRel(54, 75, "Rokhaya DIOP"), parentRel(69, 75),
  parentRel(54, 76, "Rokhaya DIOP"), parentRel(69, 76),
  parentRel(54, 77, "Rokhaya DIOP"), parentRel(69, 77),
  parentRel(54, 78, "Rokhaya DIOP"), parentRel(69, 78),
  parentRel(54, 79, "Rokhaya DIOP"), parentRel(69, 79),

  // ── ENFANT AVEC FAT NDIAYE [71] ───────────────────────────────────────────
  parentRel(54, 80, "Fat NDIAYE"), parentRel(71, 80),
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sunu-keur');
    console.log('✅ Connexion MongoDB établie pour le seed');
  } catch (error) {
    console.error('❌ Erreur connexion MongoDB:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();
    await Person.deleteMany({});
    await Relationship.deleteMany({});
    console.log('🧹 Base de données nettoyée');

    await Person.insertMany(persons);
    console.log(`👥 ${persons.length} personnes insérées`);

    await Relationship.insertMany(relationships);
    console.log(`🔗 ${relationships.length} relations insérées`);

    const familyGroups = [...new Set(persons.map(p => p.familyGroup))];
    console.log(`\n📊 RÉSUMÉ DU SEED:`);
    console.log(`   • ${persons.length} personnes`);
    console.log(`   • ${relationships.length} relations`);
    console.log(`   • Familles: ${familyGroups.join(', ')}`);
    console.log(`   • ${Math.max(...persons.map(p => p.generation))} générations maximum`);
    console.log('\n🎉 Seed terminé avec succès !');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seed:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = { persons, relationships, seedDatabase };
