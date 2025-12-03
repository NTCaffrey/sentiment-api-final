# Sentiment API Architecture Diagram (Mermaid)

```mermaid
flowchart TD
    A[Client UI / Postman / VS Code REST Client] --> B[Express API - server.js]

    subgraph API Layer
        B --> C[MongoDB (Mongoose)]
        B --> D[Azure OpenAI GPT-4.1<br/>/chat/completions]
    end

    C --> B
    D --> B

    B --> E[JSON Sentiment Response]
