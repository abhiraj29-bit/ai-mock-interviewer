# AI Mock Interviewer

AI Mock Interviewer is a full-stack MERN application that helps users practice technical and HR interviews with AI-generated questions, answer evaluation, scoring, feedback, and interview history.

The app uses a React frontend, an Express/MongoDB backend, JWT authentication, and the Google Gemini API for question generation and answer evaluation.

## Features

- User registration and login
- JWT-based protected routes
- Role-based interview generation
- Difficulty selection: Easy, Medium, Hard
- Supported roles: MERN, DSA, Java Backend, HR
- LeetCode-style DSA execution & judging engine powered by self-hosted Judge0 CE in Docker
- Objective pass/fail verdict (Accepted, Wrong Answer, TLE, MLE, Runtime Error, Compile Error) directly from unit test suites
- AI-separated evaluation: Gemini is strictly invoked AFTER verdict for qualitative commentary (approach, Big-O complexity, code quality)
- Monaco Editor with multi-language state caching across C++, Java, Python, and JavaScript
- Hidden test-case confidentiality: candidate receives only pass/fail counts and failure index, never hidden test data
- Sliding-window rate limiting on code run and submit endpoints
- AI-powered answer evaluation with score, strengths, weaknesses, and suggestions
- Overall report with question-wise feedback
- Interview history with score, role, difficulty, and date
- Resume parser for PDF, DOCX, and TXT uploads
- AI-extracted skills, experience, education, projects, suggested roles, and resume improvements
- Resume-based interviews that personalize questions from the user's parsed resume
- Render-ready deployment configuration

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, React Router, Axios, Tailwind CSS, Vite |
| Backend | Node.js, Express.js |
| Auth | JWT, bcrypt |
| Database | MongoDB, Mongoose |
| AI | Google Gemini API |
| DSA Code Review | Monaco Editor, Gemini API |
| Deployment | Render |

## Project Structure

```text
AI Mock Interviewer/
├── client/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   └── server.js
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```

## Pages

- `/login` - Login page
- `/register` - Register page
- `/dashboard` - User dashboard
- `/start-interview` - Role and difficulty selection
- `/interview/:id` - Interview answer page
- `/report/:id` - AI evaluation report
- `/history` - Previous interviews
- `/resume-parser` - Resume upload and parsing page

## Recommended User Flow

1. Register or log in.
2. Upload a resume on `/resume-parser`.
3. Review the extracted skills, projects, experience, and suggested roles.
4. Click `Start Resume-Based Interview`.
5. Select role and difficulty.
6. Keep `Use latest parsed resume` enabled.
7. Answer the personalized interview questions.
8. Review the AI-generated report.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### Interview

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/interview/start` | Generate a new interview |
| POST | `/api/interview/submit` | Submit answers for AI evaluation |
| GET | `/api/interview/history` | Get logged-in user's interview history |
| GET | `/api/interview/:id` | Get a specific interview/report |

### Code Review

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/execute` | Review C++, Java, or Python code with Gemini |

### Resume

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/resume/upload` | Upload and parse a PDF, DOCX, or TXT resume |
| GET | `/api/resume/latest` | Get the latest parsed resume |
| GET | `/api/resume/history` | Get parsed resume history |

## Database Models

### User

```js
{
  name: String,
  email: String,
  password: String,
  createdAt: Date
}
```

### Interview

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

### Resume

```js
{
  userId: ObjectId,
  fileName: String,
  fileType: String,
  rawText: String,
  parsedData: {
    name: String,
    email: String,
    phone: String,
    location: String,
    summary: String,
    skills: [String],
    experience: [
      {
        company: String,
        role: String,
        duration: String,
        highlights: [String]
      }
    ],
    education: [
      {
        institution: String,
        degree: String,
        year: String
      }
    ],
    projects: [
      {
        name: String,
        description: String,
        technologies: [String]
      }
    ],
    certifications: [String],
    improvements: [String],
    suggestedRoles: [String]
  },
  createdAt: Date
}
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB local instance or MongoDB Atlas database
- Gemini API key from Google AI Studio

Get a Gemini API key from:

[https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/ai-mock-interviewer.git
cd ai-mock-interviewer
```

Install dependencies:

```bash
npm run install:all
```

## Environment Variables

Create `server/.env`:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/ai-mock-interviewer
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=replace_with_your_gemini_api_key
GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta
GEMINI_MODEL=gemini-2.5-flash-lite
GEMINI_FALLBACK_MODELS=gemini-2.5-flash-lite,gemini-3.5-flash
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

## Run Locally

Start MongoDB locally or use MongoDB Atlas.

Run the full app:

```bash
npm run dev
```

Open the app:

```text
Frontend: http://localhost:5173
Backend health check: http://localhost:5001/api/health
```

## Gemini Integration

The backend sends prompts to Gemini using a server-side API key. The frontend never receives the Gemini key.

The AI services are implemented in:

```text
server/services/geminiService.js
server/services/interviewService.js
server/services/resumeParserService.js
```

Question generation returns:

```json
{
  "questions": [
    "question 1",
    "question 2",
    "question 3",
    "question 4",
    "question 5"
  ]
}
```

Answer evaluation returns:

```json
{
  "score": 8,
  "strengths": ["Clear approach"],
  "weaknesses": ["Missed edge cases"],
  "suggestions": ["Discuss time and space complexity"]
}
```

Resume parsing returns structured contact details, skills, experience, education, projects, certifications, improvement suggestions, and suggested interview roles.

## DSA Code Review

The DSA interview page includes a Monaco editor for C++, Java, and Python. The frontend posts code only to the Express backend for AI review:

```json
{
  "language": "cpp",
  "question": "Two Sum problem statement...",
  "code": "#include <iostream>\nint main(){ std::cout << \"Hello\"; }"
}
```

The backend sends the question and code to Gemini and returns a review with correctness, complexity, edge cases, issues, suggestions, and a score.

This avoids paid public code execution APIs while still giving useful DSA interview feedback.

## MERN Interview Recording

MERN interviews include an optional webcam and microphone recorder using browser APIs. The recording is kept only in browser memory as a temporary blob URL.

The app does not upload or store interview video. Reloading or closing the page erases the recording.

## Deployment On Render

This repository includes `render.yaml` for Render deployment.

### Backend Service

Use these settings:

```text
Root Directory: server
Build Command: npm install
Start Command: npm start
```

Set these environment variables in Render:

```env
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-frontend-url.onrender.com
GEMINI_API_KEY=your_gemini_api_key
GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta
GEMINI_MODEL=gemini-2.5-flash-lite
GEMINI_FALLBACK_MODELS=gemini-2.5-flash-lite,gemini-3.5-flash
```

### Frontend Static Site

Use these settings:

```text
Root Directory: client
Build Command: npm install && npm run build
Publish Directory: dist
```

Set this environment variable:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

The file `client/public/_redirects` is included so React Router works on page refresh after deployment.

## Push To GitHub

Initialize git if needed:

```bash
git init
```

Add and commit files:

```bash
git add .
git commit -m "Initial commit"
```

Create a GitHub repository, then connect it:

```bash
git remote add origin https://github.com/YOUR_USERNAME/ai-mock-interviewer.git
git branch -M main
git push -u origin main
```

Important: do not commit real `.env` files. This project already ignores `.env` files through `.gitignore`.

## Scripts

Root scripts:

```bash
npm run install:all
npm run dev
npm run build
npm start
```

Server scripts:

```bash
npm run dev --prefix server
npm start --prefix server
```

Client scripts:

```bash
npm run dev --prefix client
npm run build --prefix client
npm run preview --prefix client
```

## DSA Judging Engine Architecture

The DSA assessment flow uses a self-hosted **Judge0 Community Edition (CE)** execution engine running isolated in Docker.

```text
[ Browser / Monaco Editor ]
            │  (HTTPS/JSON)
            ▼
[ Express Backend (JWT Protected) ]
      │             │
      │ (Judge0)    │ (Post-Verdict Only)
      ▼             ▼
[ Judge0 Sandbox ] [ Gemini API ]
  (Redis + Worker)  (Qualitative Commentary)
```

### 1. Separation of Responsibilities
- **Objective Correctness:** Handled exclusively by Judge0 CE. User code is compiled and executed against pre-configured test suites. The verdict (`Accepted`, `Wrong Answer`, `Time Limit Exceeded`, `Memory Limit Exceeded`, `Runtime Error`, `Compilation Error`) and score (`passedCount / totalCount`) are computed strictly from real test execution.
- **AI Commentary:** Gemini is **never** used to decide correctness. It is invoked strictly **after** the verdict is finalized to provide qualitative advice: algorithm approach analysis (e.g., hash table vs. nested loops), Big-O time and space complexity, and idiomatic clean-code suggestions.

### 2. Execution Engine Abstraction
The backend wraps code execution behind an `executor` service interface (`server/services/executor/`):
- `judgeSubmission({ sourceCode, language, testCases, checkerType, timeLimitMs, memoryLimitKb })`
- `executeBatch(sourceCode, language, testCases, limits)`
- `outputComparator`: normalizes CRLF and whitespace, supporting `trimmed`, `exact`, and `float-tolerance` checkers.
- `verdictMapper`: translates Judge0 status IDs (1-14) into standard competitive programming verdicts.

### 3. Batch Submissions & Polling Strategy
- **Why Batch Polling over Callbacks:**
  1. Callbacks require the Docker container to make an inbound HTTP connection back to the Express host (which creates networking/firewall complications across Mac/Linux/Windows and CI/CD).
  2. Batch submission (`POST /submissions/batch?base64_encoded=true`) sends all test cases at once.
  3. A single batch poll (`GET /submissions/batch?tokens=t1,t2,...`) retrieves all results in one round-trip, keeping the backend in control of timeouts, retries, and cleanup.

### 4. Running Judge0 CE Locally

1. Start the Judge0 CE Docker containers (Server, Worker, Redis, Postgres):
```bash
docker compose -f docker-compose.judge0.yml up -d
```
2. Verify Judge0 is healthy:
```bash
curl http://localhost:2358/health
```
3. Seed the sample DSA problems (Two Sum, Valid Parentheses, Longest Substring Without Repeating Characters):
```bash
cd server
npm run seed:problems
```
4. Run the backend unit tests:
```bash
npm test
```

### 5. Security Decisions
- **Network Isolation:** Network access is disabled inside the execution sandbox (`ENABLE_NETWORK=false` in `judge0.conf` and `docker-compose.judge0.yml`). Sandboxed code cannot make outbound network requests or access internal services.
- **No Node Process Execution:** User code is **never** executed inside the Node.js process, nor with `eval`, `Function`, or `child_process`.
- **Language Whitelist:** Only whitelisted language IDs are accepted (`python`, `javascript`, `cpp`, `java`).
- **Code Size Limit:** Submissions exceeding 64KB are rejected before reaching the compiler.
- **Resource Limits:** Enforced via Linux cgroups through Judge0: CPU time limit (2.0s), Wall-clock timeout (5.0s), and Memory limit (128MB).
- **Hidden Test Case Confidentiality:** The `Problem` model marks `hiddenTestCases` with `select: false`. Neither the API nor database logs ever expose hidden inputs or expected outputs to the client; on failure, only the 1-based test case index is returned.
- **Rate Limiting:** Sliding-window per-user rate limiters protect the `/api/problems/:slug/run` (20 req/min) and `/api/problems/:slug/submit` (10 req/min) endpoints.

### 6. Known Limitations
- **Standard I/O Formatting:** Submissions read from `stdin` and print to `stdout`. Candidates must format their output according to the problem statement (e.g. `0 1` for Two Sum).
- **Docker Host Requirement:** Judge0 CE requires a Linux kernel with cgroups v1 or v2 (or Docker Desktop on macOS/Windows with virtualization enabled).
- **VM Startup Overhead:** Java (JVM) and Python runtime startup adds a baseline memory footprint (~25-35MB) compared to native C++.

## Security Notes

- Passwords are hashed with bcrypt.
- Protected routes require JWT authentication.
- Gemini API key is stored only on the backend.
- `.env` files are excluded from git.
- CORS is configured using `CLIENT_URL`.

## Future Improvements

- Add a dedicated code editor for DSA answers
- Add language selection for coding interviews
- Add unit and integration tests
- Add password reset flow
- Add pagination for interview history
- Add richer analytics for score progress

## License

This project is open source and available for learning, portfolio, and extension.
