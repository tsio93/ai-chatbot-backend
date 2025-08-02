const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Seeding started...");

  // Create a Client
  const client = await prisma.client.create({
    data: {
      name: 'Test Company',
      apiKey: 'abc123-test-api-key',
    },
  });

  // Create a User
  const user = await prisma.user.create({
    data: {
      email: 'testuser@example.com',
      name: 'Test User',
      clientId: client.id,
    },
  });

  // Create a Conversation
  await prisma.conversation.create({
    data: {
      clientId: client.id,
      userId: user.id,
      messages: [
        { role: 'user', content: 'Hello, what can you do?' },
        { role: 'assistant', content: 'I can help you with anything you need!' }
      ],
    },
  });

  console.log('✅ Sample data inserted');
}

main()
  .catch(e => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect();
  });
