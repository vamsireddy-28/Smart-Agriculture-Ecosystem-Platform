const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
})
    .then(() => console.log('MongoDB Connected successfully for Smart Farmer Platform'))
    .catch(err => console.error('MongoDB connection error:', err));

// Import Routes
const authRoutes = require('./routes/authRoutes');
const farmerRoutes = require('./routes/farmerRoutes');
const cropRoutes = require('./routes/cropRoutes');
const featuresRoutes = require('./routes/featuresRoutes');
const aiRoutes = require('./routes/aiRoutes');
const trendsRoutes = require('./routes/trendsRoutes');
const userRoutes = require('./routes/userRoutes');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/farmers', farmerRoutes);
app.use('/api/crops', cropRoutes);
app.use('/api/features', featuresRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/trends', trendsRoutes);
app.use('/api/users', userRoutes);


app.get("/", (req, res) => {
    try {
        res.send("Smart Farmer Ecosystem Backend is running successfully")
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
