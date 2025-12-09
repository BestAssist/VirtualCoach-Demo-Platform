export interface Session {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  metrics: SessionMetrics;
}

export interface SessionMetrics {
  eyeContact: number;
  pace: 'slow' | 'normal' | 'fast';
  pauses: number;
  engagement: number;
  facialKeypoints: number[][];
}

export interface FeedbackResponse {
  summary: string;
  strengths: string[];
  areas_for_growth: string[];
  score: number;
}

export interface License {
  id: string;
  organizationId: string;
  userId: string;
  active: boolean;
  createdAt: Date;
}

export interface UsageStats {
  totalMinutes: number;
  totalSessions: number;
  activeLicenses: number;
  sessionsToday: number;
}

