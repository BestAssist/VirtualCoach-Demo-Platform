import axios from 'axios';
import { UsageStats, Session, FeedbackResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const api = {
  async getUsageStats(): Promise<UsageStats> {
    const { data } = await axios.get(`${API_URL}/api/metrics/stats`);
    return data;
  },

  async getSessions(): Promise<Session[]> {
    const { data } = await axios.get(`${API_URL}/api/sessions`);
    return data;
  },

  async getDailyMetrics(): Promise<any[]> {
    const { data } = await axios.get(`${API_URL}/api/metrics/daily`);
    return data;
  },

  async getFeedback(transcript: string, metrics: any): Promise<FeedbackResponse> {
    const { data } = await axios.post(`${API_URL}/api/feedback`, {
      transcript,
      metrics,
    });
    return data;
  },
};

