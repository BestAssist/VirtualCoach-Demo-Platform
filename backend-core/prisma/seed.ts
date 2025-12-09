import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { email: 'user1@example.com' },
    update: {},
    create: {
      email: 'user1@example.com',
      name: 'John Doe',
      licenses: {
        create: {
          organizationId: 'org-1',
          active: true,
        },
      },
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'user2@example.com' },
    update: {},
    create: {
      email: 'user2@example.com',
      name: 'Jane Smith',
      licenses: {
        create: {
          organizationId: 'org-1',
          active: true,
        },
      },
    },
  });

  // Create sample sessions
  const now = new Date();
  const sessions = [];
  for (let i = 0; i < 30; i++) {
    const startTime = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const duration = Math.floor(Math.random() * 1800) + 300; // 5-35 minutes

    const session = await prisma.session.create({
      data: {
        userId: i % 2 === 0 ? user1.id : user2.id,
        startTime,
        endTime: new Date(startTime.getTime() + duration * 1000),
        duration,
        metrics: {
          create: {
            eyeContact: 0.7 + Math.random() * 0.2,
            pace: ['slow', 'normal', 'fast'][Math.floor(Math.random() * 3)],
            pauses: Math.floor(Math.random() * 10),
            engagement: 0.6 + Math.random() * 0.3,
            facialKeypoints: Array(468).fill(0).map(() => [
              Math.random(),
              Math.random(),
              Math.random() * 0.1,
            ]),
          },
        },
      },
    });

    // Record usage metrics
    await prisma.usageMetrics.create({
      data: {
        userId: session.userId,
        sessionId: session.id,
        minutes: Math.floor(duration / 60),
        feature: 'roleplay',
      },
    });
  }

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

