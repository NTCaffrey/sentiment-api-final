// models/SentimentResult.js
const mongoose = require('mongoose');

const SentimentResultSchema = new mongoose.Schema(
{
    text: {
    type: String,
    required: [true, 'Input text is required'],
    trim: true,
    minlength: [1, 'Text cannot be empty'],
    maxlength: [5000, 'Text is too long (max 5000 chars)']
    },

    sentiment: {
    type: String,
    enum: ['positive', 'neutral', 'negative'],
    required: [true, 'Sentiment label is required']
    },

    score: {
    type: Number,
    required: [true, 'Sentiment score is required'],
    min: [-1, 'Score must be >= -1'],
    max: [1, 'Score must be <= 1']
    },

    rawResponse: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
    }
},
{
    timestamps: true,            // createdAt / updatedAt
    collection: 'sentiment_results'
}
);

// Helpful indexes
SentimentResultSchema.index({ sentiment: 1, createdAt: -1 });
SentimentResultSchema.index({ text: 'text' });

module.exports = mongoose.model('SentimentResult', SentimentResultSchema);
