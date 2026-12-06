# QuizCraft AI — AI-powered Online Quiz Platform

A full-stack quiz application built with React, Node.js, Express, MongoDB and Google Gemini. Users can register, generate quizzes from a topic, attempt multiple-choice questions, receive scores and review answers.

## Features
- JWT authentication and hashed passwords
- AI quiz generation (3–15 MCQs) with Gemini API
- Quiz listing, attempts, instant scoring and answer explanations
- Attempt history/statistics API
- Responsive React interface, validation, rate limiting and API error handling

## Stack
React 18, Vite, React Router, Axios, Node.js, Express, MongoDB/Mongoose, JWT, bcrypt, Gemini API.

## Requirements
Node.js 20+, npm, MongoDB (local or Atlas), and a Gemini API key for AI generation.

## Run locally
1. Start MongoDB.
2. In `server`, copy `.env.example` to `.env`, set `MONGODB_URI`, a long random `JWT_SECRET`, `CLIENT_URL`, and `GEMINI_API_KEY`.
3. In `client`, copy `.env.example` to `.env` if you need a non-default API URL.
4. From the project root run `npm install`, `npm --prefix server install`, `npm --prefix client install`.
5. Run `npm run dev`. Client: http://localhost:5173, API: http://localhost:5000/api.

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user (Bearer token) |
| GET | `/api/quizzes` | List accessible quizzes |
| POST | `/api/quizzes/generate` | Generate quiz with AI |
| POST | `/api/quizzes` | Create manual quiz |
| GET | `/api/quizzes/:id` | Fetch quiz without answers |
| POST | `/api/quizzes/:id/submit` | Submit answers and score attempt |
| GET | `/api/quizzes/stats/mine` | Attempt history and summary |

All routes except health, register and login require `Authorization: Bearer <token>`. Never expose the Gemini key in the frontend.

## Deployment
- **Database:** Create a MongoDB Atlas cluster and set its connection string as `MONGODB_URI`. Allow your hosting provider IPs (or configure Atlas network access appropriately).
- **API:** Deploy `server` to Render/Railway/Fly.io. Build/install command: `npm install`; start command: `npm start`. Add `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `CLIENT_URL`, and `NODE_ENV=production`.
- **Frontend:** Deploy `client` to Vercel/Netlify. Build command: `npm run build`; output directory: `dist`; set `VITE_API_URL` to the deployed API base URL ending in `/api`.
- Set the backend `CLIENT_URL` to the exact deployed frontend origin.

## Important production notes
- Add HTTPS, a stricter CORS allowlist, monitoring and backups before public launch.
- The `admin` role field is reserved for future admin controls; public signup always creates a normal user.
- AI output is validated structurally, but generated factual content should still be reviewed.
- Add automated tests and email verification before treating this as a production service.

## GitHub
Create a new public repository named `ai-quiz-platform`, then from this folder run:
```bash
git init
git add .
git commit -m "Build AI-powered quiz platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-quiz-platform.git
git push -u origin main
```
