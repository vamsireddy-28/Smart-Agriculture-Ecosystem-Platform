const express = require('express');
const router = express.Router();

// Mock data for trending crops based on simulated news and social media
const trendingCrops = [
  {
    id: 1,
    name: 'Wheat',
    trendDirection: 'up',
    trendPercentage: 24,
    headline: 'Global Wheat Demand Surges Amidst Supply Chain Shifts',
    imageUrl: '/images/wheat_crop.png',
    description: 'Wheat futures are seeing a massive spike as international demand outpaces current reserves.'
  },
  {
    id: 2,
    name: 'Soybeans',
    trendDirection: 'up',
    trendPercentage: 18,
    headline: 'New Biofuel Policies Drive Soybean Prices Higher',
    imageUrl: '/images/soybean_crop.png',
    description: 'With a push towards renewable energy, soybeans are becoming the top choice for biofuel production.'
  },
  {
    id: 3,
    name: 'Cotton',
    trendDirection: 'down',
    trendPercentage: 5,
    headline: 'Textile Industry Slowdown Affects Cotton Demand',
    imageUrl: '/images/cotton_crop.png',
    description: 'A temporary dip in global textile manufacturing has led to a surplus in raw cotton inventory.'
  },
  {
    id: 4,
    name: 'Corn',
    trendDirection: 'up',
    trendPercentage: 32,
    headline: 'Record Heatwaves Spark Concerns Over Corn Yields',
    imageUrl: '/images/corn_crop.png',
    description: '#CornCrisis trending globally as extreme weather threatens the upcoming harvest season.'
  },
  {
    id: 5,
    name: 'Rice',
    trendDirection: 'up',
    trendPercentage: 15,
    headline: 'Monsoon Patterns Favor Bumper Rice Harvest',
    imageUrl: '/images/rice_crop.png',
    description: 'Favorable rainfall distributions in major growing regions have boosted rice production estimates.'
  },
  {
    id: 6,
    name: 'Sugarcane',
    trendDirection: 'down',
    trendPercentage: 8,
    headline: 'Sugar Prices Stabilize as Milling Season Concludes',
    imageUrl: '/images/sugarcane_crop.png',
    description: 'The late harvest of sugarcane has finally hit the markets, bringing a temporary relief to global sugar prices.'
  }
];

// GET /api/trends
router.get('/', (req, res) => {
  try {
    res.json(trendingCrops);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch trending crops' });
  }
});

module.exports = router;
