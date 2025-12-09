import { io, Socket } from 'socket.io-client';
import { SessionMetrics } from '../types';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:3001';

class WebSocketService {
  private socket: Socket | null = null;
  private sessionId: string | null = null;

  connect(sessionId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.sessionId = sessionId;
      this.socket = io(WS_URL, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
      });

      this.socket.on('connect', () => {
        this.socket?.emit('join-session', sessionId);
        resolve();
      });

      this.socket.on('connect_error', (error) => {
        reject(error);
      });
    });
  }

  sendMetrics(metrics: SessionMetrics): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit('metrics', {
        sessionId: this.sessionId,
        metrics,
        timestamp: Date.now(),
      });
    }
  }

  onFeedback(callback: (feedback: any) => void): void {
    this.socket?.on('feedback', callback);
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const wsService = new WebSocketService();

