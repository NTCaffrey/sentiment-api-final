// scripts/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const SentimentResult = require('../models/SentimentResult');

async function run() {
const uri = process.env.MONGODB_URI;
if (!uri) {
    console.error('❌ MONGODB_URI is not set in .env');
    process.exit(1);
}

try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(uri);

    console.log('🧹 Clearing existing sentiment_results collection...');
    await SentimentResult.deleteMany({});

    console.log('📥 Inserting sample sentiment results...');
    const docs = await SentimentResult.insertMany([
    {
        text: 'I absolutely love this movie!',
        sentiment: 'positive',
        score: 0.9,
        rawResponse: { source: 'seed', note: 'sample positive sentiment' }
    },
    {
        text: 'The movie was okay, nothing special.',
        sentiment: 'neutral',
        score: 0.0,
        rawResponse: { source: 'seed', note: 'sample neutral sentiment' }
    },
    {
        text: 'I really dislike this movie.',
        sentiment: 'negative',
        score: -0.7,
        rawResponse: { source: 'seed', note: 'sample negative sentiment' }
    }
    ]);

    console.log(`✅ Inserted ${docs.length} sample documents.`);
} catch (err) {
    console.error('❌ Error seeding database:', err);
} finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB.');
    process.exit(0);
}
}

run();
