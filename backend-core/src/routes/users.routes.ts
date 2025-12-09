import { Router } from 'express';

export const usersRoutes = Router();

usersRoutes.get('/', async (req, res) => {
  res.json({ message: 'Users endpoint - to be implemented' });
});

