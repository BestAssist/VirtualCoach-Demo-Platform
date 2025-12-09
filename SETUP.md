# Quick Setup Guide

## Prerequisites
- Docker & Docker Compose installed
- Node.js 18+ (for local development)
- Python 3.10+ (for local development)
- OpenAI API key (optional, for AI feedback)

## Quick Start with Docker

1. **Clone and navigate to the project**
   ```bash
   cd lip-sync
   ```

2. **Set up environment variables**
   ```bash
   cp backend-core/env.example backend-core/.env
   cp ai-feedback/env.example ai-feedback/.env
   ```

3. **Add your OpenAI API key (optional)**
   ```bash
   # Edit ai-feedback/.env and add:
   OPENAI_API_KEY=your-actual-key-here
   ```

4. **Start all services**
   ```bash
   docker-compose up --build
   ```

5. **Initialize database (in another terminal)**
   ```bash
   # Wait for services to be healthy, then:
   docker-compose exec backend-core npx prisma generate
   docker-compose exec backend-core npx prisma migrate dev
   docker-compose exec backend-core npx prisma db seed
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001
   - AI Feedback Service: http://localhost:8000
   - Admin Portal: http://localhost:5173/admin

## Local Development (without Docker)

### Backend
```bash
cd backend-core
npm install
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### AI Feedback Service
```bash
cd ai-feedback
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Troubleshooting

- **Database connection errors**: Make sure PostgreSQL is running and accessible
- **MediaPipe not loading**: Check browser console for CORS or CDN issues
- **WebSocket connection failed**: Verify backend is running on port 3001
- **OpenAI API errors**: The service will use mock responses if API key is not set

## Next Steps

- Review the README.md for detailed architecture
- Check the Admin Portal for usage statistics
- Test the roleplay interface with your webcam
- Explore the Terraform files for AWS deployment

