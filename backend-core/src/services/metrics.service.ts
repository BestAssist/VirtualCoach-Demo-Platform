import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const metricsService = {
  async getUsageStats() {
    const [totalMinutes, totalSessions, activeLicenses, sessionsToday] = await Promise.all([
      prisma.usageMetrics.aggregate({
        _sum: { minutes: true },
      }),
      prisma.session.count(),
      prisma.license.count({ where: { active: true } }),
      prisma.session.count({
        where: {
          startTime: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      }),
    ]);

    return {
      totalMinutes: totalMinutes._sum.minutes || 0,
      totalSessions,
      activeLicenses,
      sessionsToday,
    };
  },

  async getDailyMetrics(days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const sessions = await prisma.session.findMany({
      where: {
        startTime: { gte: startDate },
      },
      select: {
        startTime: true,
        duration: true,
      },
    });

    const dailyMap = new Map<string, { minutes: number; sessions: number }>();

    sessions.forEach((session) => {
      const date = session.startTime.toISOString().split('T')[0];
      const minutes = Math.floor(session.duration / 60);
      
      const existing = dailyMap.get(date) || { minutes: 0, sessions: 0 };
      dailyMap.set(date, {
        minutes: existing.minutes + minutes,
        sessions: existing.sessions + 1,
      });
    });

    return Array.from(dailyMap.entries())
      .map(([date, data]) => ({ date, ...data }))
      .sort((a, b) => a.date.localeCompare(b.date));
  },

  async recordUsage(userId: string, sessionId: string | null, minutes: number, feature: string) {
    return prisma.usageMetrics.create({
      data: {
        userId,
        sessionId,
        minutes,
        feature,
      },
    });
  },
};

