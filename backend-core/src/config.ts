import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  databaseUrl: process.env.DATABASE_URL || 'postgresql://virtualcoach:virtualcoach123@localhost:5432/virtualcoach',
  aiFeedbackUrl: process.env.AI_FEEDBACK_URL || 'http://localhost:8000',
  nodeEnv: process.env.NODE_ENV || 'development',
};

