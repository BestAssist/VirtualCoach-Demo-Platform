import { Router } from 'express';
import { sessionService } from '../services/session.service';

export const sessionsRoutes = Router();

sessionsRoutes.get('/', async (req, res) => {
  try {
    const sessions = await sessionService.getAllSessions();
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

sessionsRoutes.get('/:id', async (req, res) => {
  try {
    const session = await sessionService.getSessionById(req.params.id);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch session' });
  }
});

sessionsRoutes.post('/', async (req, res) => {
  try {
    const { userId } = req.body;
    const session = await sessionService.createSession(userId);
    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create session' });
  }
});

sessionsRoutes.patch('/:id/end', async (req, res) => {
  try {
    const session = await sessionService.endSession(req.params.id);
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: 'Failed to end session' });
  }
});

