const express = require('express');
const Relationship = require('../models/Relationship');
const Person = require('../models/Person');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Obtenir toutes les relations
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 50,
      personId,
      relationshipType,
      country,
      startYear,
      endYear
    } = req.query;

    const query = {};

    if (personId) {
      query.$or = [{ person1Id: personId }, { person2Id: personId }];
    }
    if (relationshipType) query.relationshipType = relationshipType;
    if (country) query.country = country;
    if (startYear) query.startYear = { $gte: parseInt(startYear) };
    if (endYear) query.endYear = { $lte: parseInt(endYear) };

    const relationships = await Relationship.find(query)
      .populate('person1Id', 'fullName nickname photo tariqa')
      .populate('person2Id', 'fullName nickname photo tariqa')
      .limit(personId ? 0 : limit * 1)
      .skip(personId ? 0 : (page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Relationship.countDocuments(query);

    res.json({
      relationships,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Obtenir les données pour l'arbre généalogique
router.get('/tree', async (req, res) => {
  try {
    const { rootId, maxDepth = 3 } = req.query;

    let persons, relationships;

    if (rootId) {
      // Arbre centré sur une personne spécifique
      const visited = new Set();
      const queue = [{ id: rootId, depth: 0 }];
      const personIds = new Set([rootId]);

      while (queue.length > 0) {
        const { id, depth } = queue.shift();
        
        if (visited.has(id) || depth >= maxDepth) continue;
        visited.add(id);

        const relations = await Relationship.find({
          $or: [{ person1Id: id }, { person2Id: id }]
        });

        relations.forEach(rel => {
          const otherId = rel.person1Id.toString() === id ? rel.person2Id : rel.person1Id;
          if (!visited.has(otherId.toString()) && depth < maxDepth - 1) {
            queue.push({ id: otherId.toString(), depth: depth + 1 });
            personIds.add(otherId.toString());
          }
        });
      }

      persons = await Person.find({ _id: { $in: Array.from(personIds) } });
      relationships = await Relationship.find({
        person1Id: { $in: Array.from(personIds) },
        person2Id: { $in: Array.from(personIds) }
      });
    } else {
      // Arbre complet (limité pour les performances)
      persons = await Person.find().limit(500);
      relationships = await Relationship.find().limit(1000);
    }

    // Transformer les données pour D3.js
    const nodes = persons.map(person => ({
      id: person._id.toString(),
      name: person.fullName,
      nickname: person.nickname,
      photo: person.photo,
      tariqa: person.tariqa,
      birthYear: person.birthYear,
      deathYear: person.deathYear,
      country: person.country,
      generation: person.generation,
      familyGroup: person.familyGroup,
      isHistoricalFigure: person.isHistoricalFigure
    }));

    const links = relationships.map(rel => ({
      source: rel.person1Id.toString(),
      target: rel.person2Id.toString(),
      type: rel.relationshipType,
      strength: rel.strength,
      description: rel.description
    }));

    res.json({ nodes, links });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;
