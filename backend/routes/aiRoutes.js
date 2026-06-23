const express = require('express');
const router = express.Router();
const axios = require('axios');
const multer = require('multer');
const FormData = require('form-data');
const fs = require('fs');

const PYTHON_API_URL = 'http://127.0.0.1:8000';

// Configure multer for file uploads temporarily
const upload = multer({ dest: 'uploads/' });

// Crop Plan Prediction
router.post('/crop-plan', async (req, res) => {
    try {
        const response = await axios.post(`${PYTHON_API_URL}/predict/crop-plan`, req.body);
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: 'Failed to communicate with AI Server', details: err.message });
    }
});

// Disease Detection Prediction
router.post('/disease', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image uploaded' });
        }

        const formData = new FormData();
        formData.append('file', fs.createReadStream(req.file.path), req.file.originalname);

        const response = await axios.post(`${PYTHON_API_URL}/predict/disease`, formData, {
            headers: {
                ...formData.getHeaders(),
            },
        });

        // Cleanup temporary file
        fs.unlinkSync(req.file.path);

        res.json(response.data);
    } catch (err) {
        // Cleanup on error
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: 'Failed to communicate with AI Server', details: err.message });
    }
});

module.exports = router;
