const express = require('express');
const router = express.Router();

const pets = require('../pets');  

router.get('/', (req, res) => {
  res.status(200).json(pets);
});

router.get('/species/:species', (req, res) => {
  const filtered = pets.filter(
    (p) => p.species.toLowerCase() === req.params.species.toLowerCase()
  );
  res.status(200).json(filtered);
});

router.get('/random/one', (req, res) => {
  const randomPet = pets[Math.floor(Math.random() * pets.length)];
  res.status(200).json(randomPet);
});

router.get('/:_id', (req, res) => {
  const pet = pets.find((p) => p.id === req.params.id);
  if (!pet) {
    return res.status(404).json({ message: "Pet not found" });
  }
  res.status(200).json(pet);
});

module.exports = router;
