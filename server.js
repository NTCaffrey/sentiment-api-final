require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./db');
const SentimentResult = require('./models/SentimentResult');
const { analyzeSentimentWithLLM } = require('./azureClient');

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'sentiment-api' });
});

// POST /sentiment
app.post('/sentiment', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field' });
    }

    const result = await analyzeSentimentWithLLM(text);

    const saved = await SentimentResult.create({
      text,
      sentiment: result.sentiment,
      score: result.score,
      rawResponse: result.raw,
    });

    res.status(201).json({
      id: saved._id,
      text: saved.text,
      sentiment: saved.sentiment,
      score: saved.score,
      createdAt: saved.createdAt,
    });
  } catch (err) {
    console.error('Error in POST /sentiment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /sentiment history
app.get('/sentiment', async (req, res) => {
  try {
    const items = await SentimentResult.find().sort({ createdAt: -1 }).limit(50);
    res.json(items);
  } catch (err) {
    console.error('Error in GET /sentiment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const port = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
