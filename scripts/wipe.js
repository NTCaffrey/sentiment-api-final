// scripts/wipe.js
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
    console.log('🗑 Connecting to MongoDB...');
    await mongoose.connect(uri);

    const result = await SentimentResult.deleteMany({});
    console.log(`🧼 Deleted ${result.deletedCount} documents from sentiment_results.`);
} catch (err) {
    console.error('❌ Error wiping collection:', err);
} finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB.');
    process.exit(0);
}
}

run();
