import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log(`Start seeding ...`);

  const cases = [
    { name: 'Tofu60', manufacturer: 'KBDFans' },
    { name: 'KBD67 Lite', manufacturer: 'KBDFans' },
    { name: 'Blade60', manufacturer: 'KBDfans' },
    { name: 'Think6.5 V2', manufacturer: 'Graystudio' },
    { name: 'Saturn-60', manufacturer: 'Ace Keyboard Co' },
  ];

  for (const c of cases) {
    await prisma.case.upsert({
      where: { name: c.name },
      update: {},
      create: c,
    });
  }

  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
