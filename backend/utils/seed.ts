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

  const pcbs = [
    { name: 'DZ60RGB', manufacturer: 'KBDFans', size: '60%', hotswap: true },
    { name: 'KBD67 Rev2', manufacturer: 'KBDFans', size: '65%', hotswap: false },
    { name: 'WT60-D', manufacturer: 'Wilba.tech', size: '60%', hotswap: false },
  ];

  for (const pcb of pcbs) {
    await prisma.pcb.upsert({
      where: { name: pcb.name },
      update: {},
      create: pcb,
    });
  }

  const plates = [
    { name: 'DZ60 Plate', manufacturer: 'KBDFans', material: 'Aluminum' },
    { name: 'KBD67 Lite Plate', manufacturer: 'KBDFans', material: 'Polycarbonate' },
  ];

  for (const plate of plates) {
    await prisma.plate.upsert({
      where: { name: plate.name },
      update: {},
      create: plate,
    });
  }

  const stabilizers = [
    { name: 'Durock V2', manufacturer: 'Durock', type: 'Screw-in' },
    { name: 'GMK', manufacturer: 'GMK', type: 'Screw-in' },
  ];

  for (const stabilizer of stabilizers) {
    await prisma.stabilizers.upsert({
      where: { name: stabilizer.name },
      update: {},
      create: stabilizer,
    });
  }

  const switches = [
    { name: 'Gateron Ink Black', manufacturer: 'Gateron', type: 'Linear' },
    { name: 'Holy Panda', manufacturer: 'Drop', type: 'Tactile' },
    { name: 'Kailh Box Jade', manufacturer: 'Kailh', type: 'Clicky' },
  ];

  for (const s of switches) {
    await prisma.switches.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }

  const keycaps = [
    { name: 'GMK Oblivion', manufacturer: 'GMK', profile: 'Cherry', material: 'ABS' },
    { name: 'ePBT Kuro Shiro', manufacturer: 'ePBT', profile: 'Cherry', material: 'PBT' },
  ];

  for (const keycap of keycaps) {
    await prisma.keycaps.upsert({
      where: { name: keycap.name },
      update: {},
      create: keycap,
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
