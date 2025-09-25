const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // ✅ Load environment variables

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Atlas Connection (secured via .env)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Atlas connected'))
  .catch(err => console.error('MongoDB connection error:', err.message));

// ✅ Medicine Schema
const medicineSchema = new mongoose.Schema({
  name: String,
  manufacturer: String,
  price: Number,
  expiryDate: Date
});

const Medicine = mongoose.model('Medicine', medicineSchema);

// ✅ GET: Fetch all medicines
app.get('/api/medicines', async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.status(200).json(medicines);
  } catch (err) {
    console.error('GET error:', err.message);
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
});

// ✅ POST: Add new medicine
app.post('/api/medicines', async (req, res) => {
  try {
    const newMed = new Medicine(req.body);
    await newMed.save();
    res.status(201).json(newMed);
  } catch (err) {
    console.error('POST error:', err.message);
    res.status(500).json({ error: 'Failed to add medicine' });
  }
});

// ✅ PUT: Update medicine by ID
app.put('/api/medicines/:id', async (req, res) => {
  try {
    const updatedMed = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedMed) return res.status(404).json({ error: 'Medicine not found' });
    res.status(200).json(updatedMed);
  } catch (err) {
    console.error('PUT error:', err.message);
    res.status(500).json({ error: 'Failed to update medicine' });
  }
});

// ✅ DELETE: Remove medicine by ID
app.delete('/api/medicines/:id', async (req, res) => {
  try {
    const deletedMed = await Medicine.findByIdAndDelete(req.params.id);
    if (!deletedMed) return res.status(404).json({ error: 'Medicine not found' });
    res.status(200).json({ message: 'Medicine deleted' });
  } catch (err) {
    console.error('DELETE error:', err.message);
    res.status(500).json({ error: 'Failed to delete medicine' });
  }
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});