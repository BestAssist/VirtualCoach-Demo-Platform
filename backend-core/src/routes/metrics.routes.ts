import { Router } from 'express';
import { metricsService } from '../services/metrics.service';

export const metricsRoutes = Router();

metricsRoutes.get('/stats', async (req, res) => {
  try {
    const stats = await metricsService.getUsageStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

metricsRoutes.get('/daily', async (req, res) => {
  try {
    const daily = await metricsService.getDailyMetrics();
    res.json(daily);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch daily metrics' });
  }
});

