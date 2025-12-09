# VirtualCoach Demo Platform

A production-quality full-stack AI roleplay coaching platform demonstrating real-time computer vision, WebSocket streaming, LLM-powered feedback, and comprehensive admin analytics.

## 🎯 Features

- **Real-Time Roleplay Interface**: Webcam capture with on-device MediaPipe FaceMesh processing
- **AI Avatar with Lip-Sync**: Client-side animated avatar synchronized with audio/text
- **WebSocket Streaming**: Real-time metrics streaming to backend
- **LLM Coaching Feedback**: OpenAI-powered structured feedback analysis
- **Admin Portal**: License usage, session metrics, and real-time analytics
- **Production-Ready Infrastructure**: Docker, Terraform, microservices architecture

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + MediaPipe
- **Backend**: Node.js + TypeScript + Express + WebSockets
- **AI Service**: Python + FastAPI + OpenAI SDK
- **Database**: PostgreSQL + Prisma ORM
- **Infrastructure**: Docker + Terraform (AWS Fargate + RDS)

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 18+ (for local dev)
- Python 3.10+ (for local dev)
- OpenAI API key (optional, for AI feedback)

### Running with Docker Compose

```bash
# Set up environment variables
cp backend-core/.env.example backend-core/.env
cp ai-feedback/.env.example ai-feedback/.env

# Add your OpenAI API key to ai-feedback/.env
echo "OPENAI_API_KEY=your-key-here" >> ai-feedback/.env

# Start all services
docker-compose up --build

# Run database migrations (in another terminal)
docker-compose exec backend-core npx prisma migrate dev
docker-compose exec backend-core npx prisma db seed

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:3001
# WebSocket: http://localhost:3001 (Socket.IO)
# AI Feedback: http://localhost:8000
# Admin Portal: http://localhost:5173/admin
```

### Local Development

```bash
# Backend
cd backend-core
npm install
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run dev

# AI Feedback Service
cd ai-feedback
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000

# Frontend
cd frontend
npm install
npm run dev
```

## 📁 Project Structure

```
virtualcoach-demo/
├── frontend/          # React + TypeScript frontend
├── backend-core/      # Node.js REST + WebSocket server
├── ai-feedback/       # Python FastAPI LLM service
└── infra/            # Terraform infrastructure
```

## 🏗️ Architecture

```
┌─────────────┐
│   Browser   │
│  (React)    │
└──────┬──────┘
       │ WebSocket + REST
       │
┌──────▼──────────┐
│  Backend Core   │
│  (Node.js)      │
└──────┬──────┬───┘
       │      │
       │      └───► AI Feedback (Python)
       │
       └───► PostgreSQL
```

## 🧪 Testing

```bash
# Backend tests
cd backend-core
npm test

# Frontend tests
cd frontend
npm test
```

## 📊 Admin Portal

Access the admin dashboard at `http://localhost:5173/admin` to view:
- License usage statistics
- Session metrics
- Training minutes
- Real-time active users

## 🔐 Environment Variables

See `.env.example` files in each service directory for required configuration.

## 📝 License

MIT

