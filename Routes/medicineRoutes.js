const express = require('express');
const router = express.Router();
const Medicine = require('../Models/Medicine');

// GET all medicines
router.get('/', async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
});

// POST new medicine
router.post('/add', async (req, res) => {
  try {
    const newMed = new Medicine(req.body);
    await newMed.save();
    res.json(newMed);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add medicine' });
  }
});

// DELETE medicine by ID
router.delete('/:id', async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: 'Medicine deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete medicine' });
  }
});

// PUT update medicine by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedMed = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedMed);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update medicine' });
  }
});

module.exports = router;