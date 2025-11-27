const express = require('express');
const router = express.Router();
const Adoption = require('../models/Adoption');
const pets = require('../pets');  

router.get('/', async (req, res) => {
  try {
    const adoptions = await Adoption.find();
    res.status(200).json(adoptions);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching adoptions' });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id);
    if (!adoption) {
      return res.status(404).json({ message: 'Adoption application not found' });
    }
    res.status(200).json(adoption);
  } catch (err) {
    res.status(400).json({ message: 'Invalid adoption id' });
  }
});


router.post('/', async (req, res) => {
  const { petId, fullName, email, phone, message } = req.body;

  if (!petId || !fullName || !email || !phone) {
    return res.status(400).json({ message: 'Please fill out all required fields.' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  const pet = pets.find((p) => p._id === petId);
  if (!pet) {
    return res.status(404).json({ message: 'Pet not found in pets.js' });
  }

  try {
    const adoption = new Adoption({
      petId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message ? message.trim() : ''
    });

    const saved = await adoption.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error saving adoption.' });
  }
});

module.exports = router;
