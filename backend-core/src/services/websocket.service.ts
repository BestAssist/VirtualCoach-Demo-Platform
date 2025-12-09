import { Server, Socket } from 'socket.io';
import { sessionService } from './session.service';
import { metricsService } from './metrics.service';
import axios from 'axios';
import { config } from '../config';

export function setupWebSocket(io: Server): void {
  io.on('connection', (socket: Socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join-session', async (sessionId: string) => {
      socket.join(sessionId);
      console.log(`Socket ${socket.id} joined session ${sessionId}`);
    });

    socket.on('metrics', async (data: { sessionId: string; metrics: any; timestamp: number }) => {
      const { sessionId, metrics } = data;

      // Update session metrics in database
      await sessionService.updateSessionMetrics(sessionId, {
        eyeContact: metrics.eyeContact,
        pace: metrics.pace,
        pauses: metrics.pauses,
        engagement: metrics.engagement,
        facialKeypoints: metrics.facialKeypoints,
      });

      // Record usage (every 60 seconds of activity = 1 minute)
      const now = Date.now();
      if (!socket.data.lastUsageRecord || now - socket.data.lastUsageRecord > 60000) {
        await metricsService.recordUsage(
          metrics.userId || 'unknown',
          sessionId,
          1,
          'roleplay'
        );
        socket.data.lastUsageRecord = now;
      }

      // Optionally get feedback from AI service
      if (metrics.transcript) {
        try {
          const feedback = await axios.post(`${config.aiFeedbackUrl}/feedback`, {
            transcript: metrics.transcript,
            metrics: {
              eyeContact: metrics.eyeContact,
              pace: metrics.pace,
              pauses: metrics.pauses,
            },
          });

          socket.emit('feedback', feedback.data);
        } catch (error) {
          console.error('Failed to get feedback:', error);
        }
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
}

