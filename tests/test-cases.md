# Manual Test Suite – Sentiment API

This folder contains manual QA test cases for the **FreeFuse Sentiment API**.  
Prepared for:

- ITEC5905 (Capella University)
- Client: Wendy Chen & Mike Liu
- Testing Role: **Meles Anneaud**

All tests validate the core functionality required by the project:

- API health check
- Sentiment analysis via Azure OpenAI
- MongoDB document creation
- History retrieval
- Input validation

---

## 📘 Test Case Index

| ID | Name | File |
|----|------|------|
| **TC-01** | Root Health Check | `manual/TC-01-health-root.md` |
| **TC-02** | Sentiment – Valid Input | `manual/TC-02-sentiment-valid.md` |
| **TC-03** | Sentiment – Invalid Input | `manual/TC-03-sentiment-invalid.md` |
| **TC-04** | Retrieve Sentiment History | `manual/TC-04-get-history.md` |

---

## 📁 Folder Structure

test/
└── manual/
  ├── TC-01-health-root.md
  ├── TC-02-sentiment-valid.md
  ├── TC-03-sentiment-invalid.md
  └── TC-04-get-history.md
└── test-cases.md
