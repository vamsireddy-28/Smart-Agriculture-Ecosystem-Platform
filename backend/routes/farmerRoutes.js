const express = require('express');
const router = express.Router();
const Farmer = require('../models/Farmer');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

// Get all farmers (Public)
router.get('/', async (req, res) => {
    try {
        const farmers = await Farmer.find();
        res.json(farmers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get a specific farmer by ID (Public)
router.get('/:id', async (req, res) => {
    try {
        const farmer = await Farmer.findById(req.params.id);
        if (!farmer) return res.status(404).json({ message: 'Farmer not found' });
        res.json(farmer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new farmer (Protected)
router.post('/', auth, async (req, res) => {
    try {
        const farmer = new Farmer(req.body);
        const savedFarmer = await farmer.save();
        res.status(201).json(savedFarmer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update a farmer (Protected, Admin only)
router.put('/:id', [auth, isAdmin], async (req, res) => {
    try {
        const farmer = await Farmer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!farmer) return res.status(404).json({ message: 'Farmer not found' });
        res.json(farmer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a farmer (Protected, Admin only)
router.delete('/:id', [auth, isAdmin], async (req, res) => {
    try {
        const farmer = await Farmer.findByIdAndDelete(req.params.id);
        if (!farmer) return res.status(404).json({ message: 'Farmer not found' });
        res.json({ message: 'Farmer deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
