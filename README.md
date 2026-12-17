# Omnexa.ai — Multi-Agent AI Assistant Platform

Omnexa.ai is a full-stack AI assistant, similar to ChatGPT, that can do much more than chat. It **picks the right AI agent for each request** automatically. It can answer questions, search the web, write complete websites, create PDFs and PowerPoint decks, generate images, and answer questions about PDFs or images you upload.

The project has a **React** frontend and a **Node.js microservice backend**. The backend uses **LangGraph** for multi-agent orchestration, **MongoDB**, **Redis**, the **Qdrant** vector database and **AWS S3**, with **Google sign-in** and **Razorpay** payments.

---

## ✨ Features

| Agent | What it does |
|---|---|
| 💬 **Chat** | General conversation and explanations, with memory of the conversation |
| 🌐 **Search** | Searches the web (Tavily) and answers from live results and images |
| 💻 **Coding** | Generates multi-file projects with a live preview, or reviews, explains and debugs code |
| 📄 **PDF** | Writes a structured PDF document on any topic for you to download |
| 📊 **PPT** | Creates a styled PowerPoint presentation (6 content slides) |
| 🎨 **Vision** | Generates images from a text description |
| 📑 **PDF Q&A (RAG)** | Answers questions using only the content of an uploaded PDF |
| 🖼️ **Image Analyzer** | Describes images, extracts text and explains charts or tables |

**Platform features**
- 🔐 Google sign-in (Firebase) with secure Redis-backed sessions (httpOnly cookie, 7 days)
- 🧠 **Auto routing**: an AI router picks the best agent, or the user picks one manually
- 💾 Persistent conversations and chat history
- 🪙 Credit system (each agent costs 1–10 credits) with **Free / Starter / Pro** plans
- 💳 Razorpay payments with server-side signature verification
- ⏱️ Per-user, per-agent rate limiting
- 🎙️ Voice input, file uploads, Markdown and code highlighting, and a code editor panel with live preview

---

## 🏗️ Architecture

```
                         ┌──────────────────────────────┐
                         │   React SPA (Vite, Redux)    │
                         │  Firebase Google sign-in     │
                         └──────────────┬───────────────┘
                                        │ HTTPS + session cookie
                         ┌──────────────▼───────────────┐
                         │   API Gateway (Express)      │  :8000
                         │  session check · x-user-id   │
                         └──┬─────────┬────────┬────────┬┘
               /api/auth    │ /api/chat│/api/agent│ /api/billing
            ┌───────────────▼┐ ┌───────▼──────┐ ┌▼─────────────┐ ┌▼──────────────┐
            │  Auth Service  │ │ Chat Service │ │Agent Service │ │Billing Service│
            │  :8001         │ │ :8002        │ │ :8003        │ │ :8004         │
            │ login·session  │ │conversations │ │ LangGraph    │ │ Razorpay      │
            │ credits        │ │ messages     │ │ 8 AI agents  │ │ orders/verify │
            └──┬─────────┬───┘ └──────┬───────┘ └──┬───────────┘ └──────┬────────┘
               │         │            │            │                    │
           MongoDB    Firebase     MongoDB     Redis · Qdrant · S3   MongoDB
           (users)     Admin     (chats/msgs)  Groq · Gemini ·      (payments)
                                               OpenRouter · Tavily
                     └─────────── Redis (sessions · memory · rate limits) ──────────┘
```

- The **gateway** is the only public entry point. It checks the session cookie against Redis and forwards the user's ID to services in an `x-user-id` header.
- Each **service owns its own data** (database-per-service). Services call each other over REST: for example, Agent → Chat to save messages, Agent → Auth to deduct credits, and Billing → Auth to upgrade a plan.
- The full architecture diagrams (component, sequence and data views) are in [`docs/architecture/CortexAI-Architecture.pdf`](docs/architecture/CortexAI-Architecture.pdf).

### How a message is processed

1. The frontend sends `POST /api/agent/chat` with the prompt, conversation ID, chosen agent and an optional file.
2. The gateway validates the session in Redis and forwards the request with `x-user-id`.
3. The Agent service saves the user message, then runs the **LangGraph** workflow:
   - The **router** uses the user's chosen agent, or the file type (PDF → `pdfRag`, image → `imageAnalyzer`), or an **LLM classifier**.
   - The chosen agent checks the rate limit and credits, calls the LLM and tools, then deducts credits.
4. The response is saved to Redis memory and the Chat service, then returned to the frontend.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS 4, Redux Toolkit, Monaco Editor, react-markdown, Framer Motion, Firebase JS SDK |
| **Backend** | Node.js (ES Modules), Express, express-http-proxy, Mongoose, ioredis, Multer |
| **AI / LLM** | LangGraph, LangChain, Groq (gpt-oss-120b), Google Gemini 2.5 Flash and embeddings, OpenRouter (DeepSeek), Tavily |
| **RAG** | pdf-parse, RecursiveCharacterTextSplitter, Gemini embeddings, Qdrant |
| **Documents** | pdfkit (PDF), pptxgenjs (PowerPoint) |
| **Data & Storage** | MongoDB, Redis, Qdrant, AWS S3 (presigned URLs) |
| **Auth & Payments** | Firebase Authentication and Admin SDK, Razorpay |
| **DevOps** | Docker (a Dockerfile per service), Docker Compose (Redis) |

---

## 📁 Project Structure

```
.
├── frontend/                  # React SPA
│   ├── src/
│   │   ├── components/        # SideBar, ChatArea, ChatInput, MessageBubble, Artifact, BillingDrawer...
│   │   ├── features/          # API calls (sendMessage, getConversations, createOrder...)
│   │   ├── redux/             # user, conversation, message slices
│   │   └── pages/Home.jsx
│   └── utils/                 # axios instance, Firebase config
│
├── backend/
│   ├── docker-compose.yml     # Redis
│   ├── shared/redis/          # shared Redis client
│   ├── gateway/               # API gateway (auth middleware + proxies)
│   └── services/
│       ├── auth/              # login, logout, sessions, credits
│       ├── chat/              # conversations & messages
│       ├── agent/             # LangGraph graph, router, agents, LLM config, S3, RAG
│       │   ├── graph/         # graph.js, router.js, state.js
│       │   ├── agents/        # chat, search, coding, pdf, ppt, vision, pdfRag, imageAnalyzer
│       │   ├── config/        # LLM models, Redis memory, rate limits, Qdrant, S3, Tavily
│       │   └── utils/         # PDF/PPT generators, S3 upload, credits
│       └── billing/           # Razorpay orders & verification
│
└── docs/architecture/         # architecture diagrams (HTML + PDF)
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 20+** and npm
- **Docker Desktop**, to run Redis
- A **MongoDB** database (local or MongoDB Atlas)
- A **Firebase** project with Google sign-in enabled
- API keys: **Groq**, **Google Gemini**, **OpenRouter**, **Tavily**, a **Qdrant** cluster, an **AWS S3** bucket and **Razorpay** (test mode)

### 1. Clone and install

```bash
git clone <your-repo-url> omnexa-ai && cd omnexa-ai

# backend (the shared Redis client lives in backend/)
cd backend && npm install
for d in gateway services/auth services/chat services/agent services/billing; do (cd $d && npm install); done

# frontend
cd ../frontend && npm install
```

> ⚠️ If you copied the project from Windows, delete `node_modules` and run `npm install` again on macOS or Linux. Otherwise you'll get `Permission denied` errors.

### 2. Start Redis

```bash
open -a Docker              # start Docker Desktop (macOS)
cd backend
docker compose up -d        # Redis on localhost:6379
docker ps                   # PORTS should show 0.0.0.0:6379->6379/tcp
```

### 3. Configure environment variables

Create a `.env` file in each folder. These files are git-ignored.

**`backend/gateway/.env`**
```env
PORT=8000
FRONTEND_URL=http://localhost:5173
AUTH_SERVICE=http://localhost:8001
CHAT_SERVICE=http://localhost:8002
AGENT_SERVICE=http://localhost:8003
BILLING_SERVICE=http://localhost:8004
REDIS_URL=redis://localhost:6379
```

**`backend/services/auth/.env`**
```env
PORT=8001
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/cortexai
REDIS_URL=redis://localhost:6379
```
Also place your Firebase service account file at `backend/services/auth/serviceAccountKey.json`. Get it from Firebase Console → Project settings → Service accounts → Generate new private key.

**`backend/services/chat/.env`**
```env
PORT=8002
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/cortexai
```

**`backend/services/agent/.env`**
```env
PORT=8003
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/cortexai
REDIS_URL=redis://localhost:6379
CHAT_SERVICE=http://localhost:8002
AUTH_SERVICE=http://localhost:8001
GROQ_API_KEY=
GOOGLE_API_KEY=
OPENROUTER_API_KEY=
TAVILY_API_KEY=
QDRANT_URL=
QDRANT_API_KEY=
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_KEY=
AWS_BUCKET_NAME=
```

**`backend/services/billing/.env`**
```env
PORT=8004
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/cortexai
AUTH_SERVICE=http://localhost:8001
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

**`frontend/.env`**
```env
VITE_SERVER_URL=http://localhost:8000
VITE_FIREBASE_API_KEY=
VITE_RAZORPAY_KEY_ID=
```
Also update the rest of the Firebase web config (`authDomain`, `projectId`, `appId`, …) in `frontend/utils/firebase.js` to match **your** Firebase project.

### 4. Run everything

Open a terminal for each part:

```bash
cd backend/gateway           && npm run dev   # :8000
cd backend/services/auth     && npm run dev   # :8001
cd backend/services/chat     && npm run dev   # :8002
cd backend/services/agent    && npm run dev   # :8003
cd backend/services/billing  && npm run dev   # :8004
cd frontend                  && npm run dev   # :5173
```

Open **http://localhost:5173** and sign in with Google.

---

## 🔌 API Reference (via gateway)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/login` | public | Exchange a Firebase ID token for a session cookie |
| GET | `/api/auth/logout` | cookie | End the session |
| GET | `/api/me` | session | Get the current user from the session |
| GET | `/api/chat/create-conversation` | session | Create a conversation |
| GET | `/api/chat/get-conversations` | session | List the user's conversations |
| POST | `/api/chat/update-conversation` | session | Rename a conversation |
| GET | `/api/chat/get-messages/:id` | session | Get a conversation's messages |
| POST | `/api/agent/chat` | session | Send a message (multipart: `prompt`, `conversationId`, `agent`, `file?`) |
| POST | `/api/billing/create` | session | Create a Razorpay order |
| POST | `/api/billing/verify` | session | Verify a payment and upgrade the plan |

Internal service-to-service endpoints: `/save-message` (Chat), `/check-credits`, `/deduct-credits` and `/update-plan` (Auth).

---

## 🪙 Credits, Plans & Limits

| Agent | Credits | Rate limit |
|---|---|---|
| Chat | 1 | 20 / min |
| Search | 5 | 5 / min |
| Coding · PDF · PPT · Vision · PDF Q&A · Image Analyzer | 10 | 5 / min |

| Plan | Price | Credits | Validity |
|---|---|---|---|
| Free | ₹0 | 100 (on sign-up) | — |
| Starter | ₹199 | 500 | 30 days |
| Pro | ₹499 | 1000 | 30 days |

---

## 🗺️ Roadmap / Known Limitations

- [ ] Restrict internal endpoints (`/update-plan`, `/deduct-credits`) to the private network or protect them with a service secret
- [ ] Load the Firebase service account from environment variables or a secret manager
- [ ] Add Razorpay webhooks for payments when the user closes the browser before verification
- [ ] Stream LLM responses (SSE or WebSockets)
- [ ] Reuse and clean up the Qdrant collection for each conversation in PDF Q&A
- [ ] Use a job queue (for example BullMQ) for slow PDF, PPT and image generation
- [ ] Run all services with Docker Compose, and add tests and CI/CD

---

## 📄 License

This project is for learning and portfolio purposes.
