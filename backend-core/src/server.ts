import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { config } from './config';
import { setupRoutes } from './routes';
import { setupWebSocket } from './services/websocket.service';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
  path: '/socket.io',
});

app.use(cors());
app.use(express.json());

setupRoutes(app);
setupWebSocket(io);

httpServer.listen(config.port, () => {
  console.log(`🚀 Backend API running on port ${config.port}`);
  console.log(`🔌 WebSocket server running on port ${config.port}`);
});

