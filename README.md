# Sentiment API

A simple Node.js REST API that uses Azure OpenAI (`gpt-4.1`) to perform sentiment analysis and stores the results in MongoDB Atlas.

## Tech Stack

- Node.js + Express
- MongoDB Atlas (via Mongoose)
- Azure AI Services (OpenAI-compatible endpoint, gpt-4.1)
- Postman for manual testing

## Project Structure

```text
.
├─ server.js               # Express server & routes
├─ azureClient.js          # Calls Azure OpenAI /chat/completions
├─ db.js                   # MongoDB connection helper
├─ models/
│  └─ SentimentResult.js   # Mongoose model for saved results
├─ .env.example            # Sample env vars (no secrets)
├─ .gitignore              # Ignore node_modules and .env
├─ package.json
└─ package-lock.json
```

## Endpoints

### GET /

Basic health check.

**Response:**

```json
{ "status": "ok", "service": "sentiment-api" }
