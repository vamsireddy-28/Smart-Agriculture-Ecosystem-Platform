const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');
const authMiddleware = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

// Get all crops (Public)
router.get('/', async (req, res) => {
    try {
        const filter = req.query.farmerId ? { farmerId: req.query.farmerId } : {};
        const crops = await Crop.find(filter).populate('farmerId', 'name location');
        res.json(crops);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get a specific crop by ID (Public)
router.get('/:id', async (req, res) => {
    try {
        const crop = await Crop.findById(req.params.id).populate('farmerId', 'name location');
        if (!crop) return res.status(404).json({ message: 'Crop not found' });
        res.json(crop);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create Crop (Admin Only)
router.post('/', authMiddleware, isAdmin, async (req, res) => {
    try {
        const crop = new Crop(req.body);
        const savedCrop = await crop.save();
        res.status(201).json(savedCrop);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update Crop (Admin Only)
router.put('/:id', authMiddleware, isAdmin, async (req, res) => {
    try {
        const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!crop) return res.status(404).json({ message: 'Crop not found' });
        res.json(crop);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete Crop (Admin Only)
router.delete('/:id', authMiddleware, isAdmin, async (req, res) => {
    try {
        const crop = await Crop.findByIdAndDelete(req.params.id);
        if (!crop) return res.status(404).json({ message: 'Crop not found' });
        res.json({ message: 'Crop deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
