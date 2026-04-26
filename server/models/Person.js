const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  arabicName: {
    type: String,
    trim: true
  },
  nickname: {
    type: String,
    trim: true
  },
  birthYear: {
    type: Number,
    min: 1000,
    max: new Date().getFullYear()
  },
  deathYear: {
    type: Number,
    min: 1000,
    max: new Date().getFullYear()
  },
  birthPlace: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  region: {
    type: String,
    trim: true
  },
  religion: {
    type: String,
    enum: ['Islam', 'Christianisme', 'Animisme', 'Autre'],
    default: 'Islam'
  },
  tariqa: {
    type: String,
    enum: ['Tijaniyya', 'Mouridiyya', 'Qadiriyya', 'Layene', 'Autre', 'Aucune'],
    default: 'Aucune'
  },
  role: [{
    type: String,
    trim: true
  }],
  bio: {
    fr: { type: String, default: '' },
    en: { type: String, default: '' },
    ar: { type: String, default: '' }
  },
  photo: {
    type: String,
    default: ''
  },
  isHistoricalFigure: {
    type: Boolean,
    default: false
  },
  generation: {
    type: Number,
    min: 1,
    default: 1
  },
  familyGroup: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['vérifié', 'en_verification', 'brouillon'],
    default: 'vérifié'
  },
  tags: [{
    type: String,
    trim: true
  }],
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

personSchema.index({ fullName: 'text', nickname: 'text', arabicName: 'text' });
personSchema.index({ country: 1, region: 1 });
personSchema.index({ tariqa: 1 });
personSchema.index({ birthYear: 1, deathYear: 1 });

module.exports = mongoose.model('Person', personSchema);
