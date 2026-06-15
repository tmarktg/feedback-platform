import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const team = await prisma.team.create({ data: { name: 'Core ML' } });

  const user = await prisma.user.create({
    data: { email: 'alice@example.com', teamId: team.id },
  });

  const feature = await prisma.feature.create({ data: { name: 'chatbot' } });

  await prisma.feedback.create({
    data: {
      content: 'The chatbot keeps timing out on long conversations.',
      submittedById: user.id,
      assignedTeamId: team.id,
      priority: 'HIGH',
      flagged: true,
      features: { create: [{ featureId: feature.id }] },
    },
  });

  console.log('Seed complete.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
