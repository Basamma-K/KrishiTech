# KrishiTech — Smart Farming Assistant

A full-stack starter project with a React/Vite frontend and Node/Express backend.
It includes a responsive landing page and farmer dashboard with working local-demo
flows for authentication, marketplace cart/orders, profit calculation, crop advice,
weather, schemes, equipment rental, voice navigation, and a farming chatbot.

## Requirements
- Node.js 20+
- npm
- (Optional) MongoDB if you want persistent database storage

## Run locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
The API runs at http://localhost:5000.

### 2. Frontend (new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173.

The backend uses a local JSON data store by default, so the project runs without
MongoDB. To use MongoDB, set `MONGODB_URI` in `backend/.env`; the server will
connect and use MongoDB for user/order storage where implemented.

## Demo account
Register through the UI. For a quick demo, any valid email and password (8+
characters) can be used.

## Configure real services
- Weather: uses the free Open-Meteo forecast API. Browser geolocation is optional;
  otherwise it uses a default location (Shivamogga, Karnataka).
- Plant disease diagnosis: image upload UI and API route are included. Set
  `PLANT_DIAGNOSIS_API_URL` and `PLANT_DIAGNOSIS_API_KEY` in backend `.env` for a
  real plant-diagnosis provider. Without credentials, the API clearly reports
  that diagnosis is not configured rather than inventing an AI result.
- Market prices and government scheme content are sample/reference entries.
  Verify current prices, eligibility, deadlines and official application links
  with the relevant government/market authority before acting.
- Chat assistant provides basic built-in guidance; connect an LLM provider by
  implementing the marked service in `backend/src/routes/assistant.js`.

## Important
This is an academic project starter, not a certified agronomy or plant pathology
system. Crop suggestions are general rule-based guidance and should be validated
against local soil, season, water availability and agricultural extension advice.
