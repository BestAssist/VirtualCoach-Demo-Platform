import { Router } from 'express';
import axios from 'axios';
import { config } from '../config';

export const feedbackRoutes = Router();

feedbackRoutes.post('/', async (req, res) => {
  try {
    const { transcript, metrics } = req.body;
    
    const response = await axios.post(`${config.aiFeedbackUrl}/feedback`, {
      transcript,
      metrics,
    });

    res.json(response.data);
  } catch (error: any) {
    console.error('Feedback service error:', error.message);
    res.status(500).json({ error: 'Failed to get feedback' });
  }
});

