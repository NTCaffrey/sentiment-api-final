# Test Case: TC-01 – GET /

## Purpose

Verify the API is running and responding with basic service health information.

## Endpoint

`GET /`

## Preconditions

- Server is running (`npm run dev` or `node server.js`).

## Steps

1. Send a GET request to:  
   `http://localhost:3000/`
2. Check status code.
3. Review returned JSON body.

## Expected Result

- Status code: **200**
- Response body:

```json
{
  "status": "ok",
  "service": "sentiment-api"
}

