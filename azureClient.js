// azureClient.js
const axios = require('axios');

async function analyzeSentimentWithLLM(text) {
  const baseUrl = process.env.AZURE_OPENAI_ENDPOINT;   // e.g. https://capella-ai-caffrey-2.openai.azure.com/openai/v1
  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const model = process.env.AZURE_OPENAI_DEPLOYMENT;   // e.g. gpt-4.1

  if (!baseUrl || !apiKey || !model) {
    throw new Error('Missing Azure OpenAI environment variables');
  }

  // New-style endpoint: /chat/completions
  const url = `${baseUrl.replace(/\/+$/, '')}/chat/completions`;

  const systemPrompt = `
You are a sentiment analysis assistant.
Given some text, respond ONLY with JSON in this format:
{
  "sentiment": "positive" | "neutral" | "negative",
  "score": number // between -1 (very negative) and 1 (very positive)
}
No extra text.
  `.trim();

  const body = {
    model,  // deployment name
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: text },
    ],
    temperature: 0,
    response_format: { type: 'json_object' },
  };

  const response = await axios.post(url, body, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
  });

  const content = response.data.choices[0].message.content;
  const parsed = JSON.parse(content);

  return {
    sentiment: parsed.sentiment,
    score: parsed.score,
    raw: response.data,
  };
}

module.exports = { analyzeSentimentWithLLM };

