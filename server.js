import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import connectDB from './db.js';
import SentimentResult from './models/SentimentResult.js';
import { analyzeSentimentWithLLM } from './azureClient.js';

const app = express();
app.use(cors());
app.use(express.json());

// Root health check (existing behavior)
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'sentiment-api' });
});

// Explicit /health endpoint (for clarity in docs & testing)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'sentiment-api', timestamp: new Date().toISOString() });
});

// POST /sentiment – analyze sentiment via Azure OpenAI and persist result
app.post('/sentiment', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field' });
    }

    // Call Azure LLM
    const result = await analyzeSentimentWithLLM(text);

    // Persist to MongoDB
    const saved = await SentimentResult.create({
      text,
      sentiment: result.sentiment,
      score: result.score,
      rawResponse: result.raw,
    });

    // Return clean summary payload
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

// GET /sentiment – list recent sentiment results
app.get('/sentiment', async (req, res) => {
  try {
    const items = await SentimentResult.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(items);
  } catch (err) {
    console.error('Error in GET /sentiment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const port = process.env.PORT || 3000;

try {
  await connectDB();
  app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });
} catch (err) {
  console.error('Failed to connect to MongoDB:', err.message);
  process.exit(1);
}
// server.js