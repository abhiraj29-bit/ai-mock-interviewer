# AI Mock Interviewer

AI Mock Interviewer is a production-ready MERN application that lets users practice role-based interviews, generate AI questions through the Gemini API, submit answers, receive structured evaluation, and review historical reports.

## Tech Stack

- Frontend: React, React Router, Axios, Tailwind CSS, Vite
- Backend: Node.js, Express.js, JWT, bcrypt
- Database: MongoDB, Mongoose
- AI: Google Gemini API
- Deployment: Render-ready with `render.yaml`

## Project Structure

```text
AI Mock Interviewer/
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── public/
│   │   └── _redirects
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```

## Backend Modules

### `server/config`

- `env.js`: Loads and validates required environment variables.
- `db.js`: Connects the API to MongoDB using Mongoose.

### `server/models`

- `User.js`: Stores `name`, `email`, `password`, and `createdAt`.
- `Interview.js`: Stores user interview sessions, generated questions, submitted answers, evaluation results, score, and final feedback.

### `server/controllers`

- `authController.js`: Handles register and login logic.
- `interviewController.js`: Handles start, submit, history, and detailed report retrieval.

### `server/routes`

- `authRoutes.js`: Exposes `POST /api/auth/register` and `POST /api/auth/login`.
- `interviewRoutes.js`: Exposes protected interview APIs.

### `server/middleware`

- `authMiddleware.js`: Verifies JWT and protects interview routes.
- `errorMiddleware.js`: Handles not-found and operational errors in a consistent JSON format.

### `server/services`

- `geminiService.js`: Sends prompts to the Gemini API and parses structured JSON responses.
- `interviewService.js`: Generates questions, evaluates answers, and builds the final report payload.

### `server/utils`

- `AppError.js`: Centralized custom error class.
- `catchAsync.js`: Removes repetitive `try/catch` in async controllers.
- `jwt.js`: Signs JWTs.
- `prompts.js`: Keeps AI prompts reusable and isolated.
- `responseParser.js`: Extracts JSON from AI responses safely.

## Frontend Modules

### `client/src/components`

- `ProtectedRoute.jsx`: Protects authenticated views.
- `Navbar.jsx`: Main top navigation.
- `Layout.jsx`: Shared page shell.
- `AuthForm.jsx`: Reusable auth form for login/register.
- `QuestionCard.jsx`: Reusable interview answer card.
- `StatCard.jsx`: Reusable score and KPI display card.
- `LoadingSpinner.jsx`: Shared loading UI.
- `EmptyState.jsx`: Shared empty/error state surface.

### `client/src/context`

- `AuthContext.jsx`: Stores auth state in local storage and injects JWT into Axios requests.

### `client/src/services`

- `api.js`: Axios base client.
- `authService.js`: Register/login API wrappers.
- `interviewService.js`: Start, submit, history, and report API wrappers.

### `client/src/pages`

- `LoginPage.jsx`: User login UI.
- `RegisterPage.jsx`: User registration UI.
- `DashboardPage.jsx`: Entry dashboard after login.
- `StartInterviewPage.jsx`: Role + difficulty selection screen.
- `InterviewPage.jsx`: Question answering interface.
- `ReportPage.jsx`: Overall and question-wise evaluation report.
- `HistoryPage.jsx`: Previous interviews list.

### `client/src/routes`

- `AppRoutes.jsx`: Application routes using React Router.

## MongoDB Schemas

### User Schema

```js
{
  name: String,
  email: String,
  password: String,
  createdAt: Date
}
```

### Interview Schema

```js
{
  userId: ObjectId,
  role: String,
  difficulty: String,
  questions: [String],
  answers: [String],
  evaluations: [
    {
      question: String,
      answer: String,
      score: Number,
      strengths: [String],
      weaknesses: [String],
      suggestions: [String]
    }
  ],
  score: Number,
  feedback: {
    strengths: [String],
    weaknesses: [String],
    suggestions: [String],
    summary: String
  },
  createdAt: Date
}
```

## API Design

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`

### Interview

- `POST /api/interview/start`
- `POST /api/interview/submit`
- `GET /api/interview/history`
- `GET /api/interview/:id`

## Gemini Integration

The backend calls the Gemini API over HTTPS using a server-side API key.

Question generation prompt shape:

```text
Generate 5 interview questions for a MERN candidate. Difficulty: Medium.
Return only valid JSON using this exact shape:
{"questions":["question 1","question 2","question 3","question 4","question 5"]}
```

Evaluation prompt shape:

```text
Evaluate this interview answer. Role: MERN. Difficulty: Medium.
Question: Explain React reconciliation.
Answer: ...
Return only valid JSON using this exact shape:
{"score":0,"strengths":[],"weaknesses":[],"suggestions":[]}
```

## Environment Setup

### Server `.env`

Create `server/.env` from `server/.env.example`:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/ai-mock-interviewer
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=replace_with_your_gemini_api_key
GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta
GEMINI_MODEL=gemini-2.5-flash
```

### Client `.env`

Create `client/.env` from `client/.env.example`:

```env
VITE_API_URL=http://localhost:5001/api
```

## Local Run Instructions

1. Install dependencies:

```bash
npm run install:all
```

2. Start MongoDB locally or provide a MongoDB Atlas connection string.

3. Create a Gemini API key in Google AI Studio and add it to `server/.env`.

Official docs:
- [Gemini text generation](https://ai.google.dev/gemini-api/docs/text-generation)
- [Gemini structured outputs](https://ai.google.dev/gemini-api/docs/structured-output)

4. Start both apps:

```bash
npm run dev
```

5. Open:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5001/api/health`

## Render Deployment

- `client/public/_redirects` ensures React Router routes resolve correctly on direct refresh in Render static hosting.
- Deploy the backend web service from `server/`.
- Deploy the frontend as a static site from `client/`.
- Set environment variables from the examples above.
- Update `VITE_API_URL` in Render to point to your deployed backend URL plus `/api`.

## Notes

- The backend uses async/await throughout.
- JWT protects all interview routes.
- Errors are returned in a consistent JSON format.
- Interview history is tied to the authenticated user.
- AI responses are parsed defensively because LLM output can be noisy.
