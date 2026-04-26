const mongoose = require('mongoose');

const relationshipSchema = new mongoose.Schema({
  person1Id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Person',
    required: true
  },
  person2Id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Person',
    required: true
  },
  relationshipType: {
    type: String,
    enum: [
      'ami_spirituel',
      'frere',
      'soeur',
      'cousin',
      'cousine',
      'beau_frere',
      'belle_soeur',
      'disciple',
      'maitre',
      'allié',
      'mariage',
      'parent',
      'enfant',
      'grand_parent',
      'petit_enfant',
      'oncle',
      'tante',
      'neveu',
      'niece',
      'alliance_matrimoniale',
      'lien_familial'
    ],
    required: true
  },
  description: {
    fr: { type: String, default: '' },
    en: { type: String, default: '' },
    ar: { type: String, default: '' }
  },
  strength: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  startYear: {
    type: Number,
    min: 1000,
    max: new Date().getFullYear()
  },
  endYear: {
    type: Number,
    min: 1000,
    max: new Date().getFullYear()
  },
  country: {
    type: String,
    trim: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isApproved: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

relationshipSchema.index({ person1Id: 1, person2Id: 1 });
relationshipSchema.index({ relationshipType: 1 });
relationshipSchema.index({ startYear: 1, endYear: 1 });

module.exports = mongoose.model('Relationship', relationshipSchema);
