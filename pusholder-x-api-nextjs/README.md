# Pusholder X (Twitter) API Demo (Next.js + Vercel)

This project fetches latest tweets from a username via **X API v2** using a **Bearer Token**.
The token is kept on the server (Vercel API route) and never exposed to the client.

## 1) Install
```bash
npm i
```

## 2) Run locally
Create `.env.local`:
```bash
X_BEARER_TOKEN=YOUR_BEARER_TOKEN_HERE
X_USERNAME=pusholder
```

Then:
```bash
npm run dev
```

## 3) Deploy to Vercel
- Add Environment Variables in Vercel:
  - `X_BEARER_TOKEN`
  - `X_USERNAME` (optional)
- Redeploy

## Endpoints
- `GET /api/tweets` → JSON from X API
