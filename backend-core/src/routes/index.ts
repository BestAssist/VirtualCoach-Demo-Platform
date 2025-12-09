import { Express } from 'express';
import { sessionsRoutes } from './sessions.routes';
import { usersRoutes } from './users.routes';
import { metricsRoutes } from './metrics.routes';
import { feedbackRoutes } from './feedback.routes';

export function setupRoutes(app: Express): void {
  app.use('/api/sessions', sessionsRoutes);
  app.use('/api/users', usersRoutes);
  app.use('/api/metrics', metricsRoutes);
  app.use('/api/feedback', feedbackRoutes);

  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });
}

