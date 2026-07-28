# AI Study Assistant

> A full-stack AI-powered study tool that generates interactive flashcards and quizzes from any topic. Built as a placement assignment for **Flam**.

![Tech Stack](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tech Stack](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![Tech Stack](https://img.shields.io/badge/Express-4-000?logo=express)
![Tech Stack](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss)
![Tech Stack](https://img.shields.io/badge/Groq_API-LLaMA_3.3-F55036)

---

## Project Overview

AI Study Assistant lets users enter any study topic (e.g., *"Operating Systems"*, *"DBMS Normalization"*, *"Java Collections"*) and instantly generates:

- **Flashcards** — Interactive flip cards with questions and answers
- **MCQ Quiz** — Multiple-choice questions with scoring and review

The AI returns **strict structured JSON** (never markdown or free text), which the frontend parses into rich interactive UI components.

---

## Features

| Feature | Description |
|---|---|
| **Topic Input** | Enter any study topic with a character limit |
| **Difficulty Selector** | Easy / Medium / Hard — controls question complexity |
| **Card Count** | Choose 5, 10, 15, or 20 flashcards and quiz questions |
| **3D Flip Cards** | CSS 3D animated flashcards with question/answer sides |
| **MCQ Quiz** | Step-through quiz with option selection and navigation |
| **Quiz Results** | Score, percentage, correct/wrong breakdown |
| **Retry Wrong Answers** | Re-attempt only the questions you got wrong |
| **Loading States** | Animated spinner during generation |
| **Comprehensive Error Handling** | Invalid JSON, empty response, API failure, timeout, offline detection |
| **Request Cancellation** | Rapid clicks cancel previous requests — latest always wins |
| **Dark Mode** | Modern dark UI with gradient accents |
| **Responsive** | Mobile-first design that works on all screen sizes |

---

## Architecture

```
┌─────────────────┐         POST /api/generate        ┌─────────────────┐
│                 │  ─────────────────────────────►   │                 │
│   React Client  │         { topic, difficulty,       │  Express Server │
│   (Vite)        │           cards }                  │                 │
│                 │  ◄─────────────────────────────   │                 │
│   - Flashcards  │         { flashcards, quiz }       │  - Groq API     │
│   - Quiz        │         (strict JSON)              │  - JSON Validate│
│   - Results     │                                    │  - Error Handle │
└─────────────────┘                                    └─────────────────┘
     Vercel                                                 Render
```

**Key design decisions:**
- API key is **never exposed** to the frontend — all Groq calls happen server-side
- Groq's `response_format: { type: "json_object" }` enforces structured output
- Backend validates the JSON schema before sending to the client
- Frontend uses `AbortController` to cancel stale requests and prevent race conditions

---

## Folder Structure

```
study-assistant/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Flashcard.jsx        # Single flip card (3D animation)
│   │   │   ├── Flashcards.jsx       # Flashcard carousel + navigation
│   │   │   ├── Quiz.jsx             # Quiz flow + option selection
│   │   │   ├── QuizResult.jsx       # Score display + retry
│   │   │   ├── Navbar.jsx           # App header
│   │   │   ├── Loader.jsx           # Loading spinner
│   │   │   ├── ErrorMessage.jsx     # Error display + retry
│   │   │   └── TopicForm.jsx        # Input form
│   │   ├── pages/
│   │   │   └── Home.jsx             # Main page orchestrator
│   │   ├── services/
│   │   │   └── api.js               # Axios HTTP client
│   │   ├── hooks/
│   │   │   └── useStudyMaterial.js   # Custom generation hook
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                          # Express Backend
│   ├── routes/
│   │   └── generateRoutes.js
│   ├── controllers/
│   │   └── generateController.js
│   ├── services/
│   │   └── groqService.js
│   ├── prompts/
│   │   └── studyPrompt.js
│   ├── utils/
│   │   └── validateSchema.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- A [Groq API key](https://console.groq.com/)

### 1. Clone the repository

```bash
git clone <repository-url>
cd study-assistant
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Install frontend dependencies

```bash
cd ../client
npm install
```

---

## Environment Variables

### Backend (`server/.env`)

Create a `.env` file in the `server/` directory:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`client/.env`)

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000
```

---

## Running Locally

### Start the backend

```bash
cd server
npm run dev
```

The server will start at `http://localhost:5000`.

### Start the frontend (in a new terminal)

```bash
cd client
npm run dev
```

The app will open at `http://localhost:5173`.

---

## Deployment

### Frontend → Vercel

1. Push the `client/` directory to a Git repository
2. Connect to [Vercel](https://vercel.com)
3. Set the root directory to `client`
4. Set the environment variable:
   - `VITE_API_URL` = your Render backend URL (e.g., `https://your-app.onrender.com`)
5. Deploy

### Backend → Render

1. Push the `server/` directory to a Git repository
2. Create a new Web Service on [Render](https://render.com)
3. Set the root directory to `server`
4. Build command: `npm install`
5. Start command: `node index.js`
6. Set environment variables:
   - `GROQ_API_KEY` = your Groq API key
   - `CORS_ORIGIN` = your Vercel frontend URL (e.g., `https://your-app.vercel.app`)
7. Deploy

---

## Known Limitations

- **Rate limiting**: Groq API has rate limits; high traffic may cause 429 errors
- **Model output**: While `response_format: json_object` is enforced, very niche topics may produce lower-quality content
- **No persistence**: Study material is not saved — refreshing the page clears everything
- **Single session**: No user accounts or history

---

## Future Improvements

- [ ] Add user authentication and study history
- [ ] Save/bookmark generated study sets
- [ ] Export flashcards as PDF
- [ ] Add spaced-repetition tracking
- [ ] Support image-based questions
- [ ] Add a timer mode for quizzes
- [ ] Implement share links for study sets
- [ ] Add more AI models as fallback options

---

## License

This project is built as a placement assignment for Flam.
