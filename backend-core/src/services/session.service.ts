import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const sessionService = {
  async createSession(userId: string) {
    return prisma.session.create({
      data: {
        userId,
        startTime: new Date(),
      },
    });
  },

  async getSessionById(id: string) {
    return prisma.session.findUnique({
      where: { id },
      include: { metrics: true },
    });
  },

  async getAllSessions(limit = 50) {
    return prisma.session.findMany({
      take: limit,
      orderBy: { startTime: 'desc' },
      include: { metrics: true },
    });
  },

  async endSession(id: string) {
    const session = await prisma.session.findUnique({ where: { id } });
    if (!session) throw new Error('Session not found');

    const endTime = new Date();
    const duration = Math.floor((endTime.getTime() - session.startTime.getTime()) / 1000);

    return prisma.session.update({
      where: { id },
      data: {
        endTime,
        duration,
      },
    });
  },

  async updateSessionMetrics(sessionId: string, metrics: any) {
    return prisma.sessionMetrics.upsert({
      where: { sessionId },
      create: {
        sessionId,
        ...metrics,
      },
      update: metrics,
    });
  },
};

