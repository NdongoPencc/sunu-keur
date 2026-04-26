const express = require('express');
const Person = require('../models/Person');
const Relationship = require('../models/Relationship');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Obtenir toutes les personnes avec pagination et filtres
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      search,
      country,
      tariqa,
      religion,
      generation,
      familyGroup,
      isHistoricalFigure,
      sortBy = 'fullName',
      sortOrder = 'asc'
    } = req.query;

    const query = {};
    
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { nickname: { $regex: search, $options: 'i' } },
      ];
    }
    if (country) query.country = country;
    if (tariqa) query.tariqa = tariqa;
    if (religion) query.religion = religion;
    if (generation) query.generation = parseInt(generation);
    if (familyGroup) query.familyGroup = familyGroup;
    if (isHistoricalFigure !== undefined) {
      query.isHistoricalFigure = isHistoricalFigure === 'true';
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const persons = await Person.find(query)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('createdBy', 'username');

    const total = await Person.countDocuments(query);

    res.json({
      persons,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Obtenir une personne par ID
router.get('/:id', async (req, res) => {
  try {
    const person = await Person.findById(req.params.id)
      .populate('createdBy', 'username');
    
    if (!person) {
      return res.status(404).json({ message: 'Personne non trouvée' });
    }

    res.json(person);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Obtenir les statistiques
router.get('/stats/overview', async (req, res) => {
  try {
    const totalPersons = await Person.countDocuments();
    const totalRelationships = await Relationship.countDocuments();
    
    const countries = await Person.distinct('country');
    const generations = await Person.distinct('generation');
    
    const tariqaStats = await Person.aggregate([
      { $group: { _id: '$tariqa', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      totalPersons,
      totalRelationships,
      totalCountries: countries.length,
      totalGenerations: generations.length,
      tariqaStats
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;
