# QuizCraft AI — AI-Powered Quiz Platform

A full-stack AI-powered quiz platform that allows users to generate quizzes on any topic using Google Gemini AI, attempt multiple-choice questions, track performance, and review their results.

## Live Demo

- **Frontend:** https://ai-quiz-platform-nu.vercel.app
- **Backend API:** https://ai-quiz-platform-wl6e.onrender.com
- **API Health:** https://ai-quiz-platform-wl6e.onrender.com/api/health
- **GitHub:** https://github.com/Mohdkasimkhan/ai-quiz-platform

## Features

- User registration and login with JWT authentication
- AI-powered quiz generation using Google Gemini
- Multiple-choice questions with four options
- Quiz submission and automatic score calculation
- Answer review and performance analysis
- Dashboard with quiz statistics and recent activity
- Quiz attempt history
- Responsive user interface
- Protected API routes and input validation
- API rate limiting and error handling

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | Google Gemini API |
| Authentication | JWT, bcrypt |
| API Communication | Axios |
| Deployment | Vercel, Render |
| Database Hosting | MongoDB Atlas |

## Project Structure

```text
ai-quiz-platform/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
├── package.json
└── README.md
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Mohdkasimkhan/ai-quiz-platform.git
cd ai-quiz-platform
```

### 2. Install dependencies

```bash
cd server
npm install
```

Open another terminal:

```bash
cd client
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Required variables:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=development
```

Inside the `client` directory, create `.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

Never commit your actual API keys, database credentials, or secrets to GitHub.

### 4. Start the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open:

```text
http://localhost:5173
```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/quizzes` | List quizzes |
| POST | `/api/quizzes/generate` | Generate an AI quiz |
| POST | `/api/quizzes` | Create a quiz |
| GET | `/api/quizzes/:id` | Get quiz details |
| POST | `/api/quizzes/:id/submit` | Submit quiz answers |
| GET | `/api/quizzes/stats/mine` | Get user quiz statistics |

Protected endpoints require a valid JWT bearer token.

## Deployment

- **Frontend:** Deployed on Vercel
- **Backend:** Deployed on Render
- **Database:** MongoDB Atlas

The frontend uses `VITE_API_URL` to communicate with the deployed backend. The backend uses `CLIENT_URL` for CORS configuration.

## Future Improvements

- Timed quiz challenges
- Leaderboard and rankings
- More detailed performance analytics
- Automated testing
- Email verification
- Additional AI-powered learning features

## Author

**Mohd Kasim Khan**

GitHub: https://github.com/Mohdkasimkhan

---

If you find this project useful, consider giving the repository a star!
## Application Screenshots


## Application Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Login Page
![Login Page](screenshots/login.png)

### Signup Page
![Signup Page](screenshots/signin.png)

### Dashboard
![Dashboard](screenshots/dashbord.png)

### Quiz History
![Quiz History](screenshots/history.ong.png)

### About Page
![About Page](screenshots/about.png)

### AI Quiz Generation
![Quiz Generation](screenshots/quiz%20generrartion.png)

### Quiz Result
![Quiz Result](screenshots/result.png)
