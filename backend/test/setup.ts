import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async () => {
  // Clear the database
  await prisma.$transaction([
    prisma.build.deleteMany(),
    prisma.case.deleteMany(),
    prisma.pcb.deleteMany(),
    prisma.plate.deleteMany(),
    prisma.stabilizers.deleteMany(),
    prisma.switches.deleteMany(),
    prisma.keycaps.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  // Seed the database
  await prisma.case.createMany({
    data: [
      { name: 'Tofu60', manufacturer: 'KBDFans' },
      { name: 'Bakeneko60', manufacturer: 'CannonKeys' },
      { name: 'Blade65', manufacturer: 'KBDfans' },
    ],
  });

  await prisma.pcb.createMany({
    data: [
      { name: 'DZ60RGB', manufacturer: 'KBDFans', size: '60%', hotswap: true },
      { name: 'KBD67 Rev2', manufacturer: 'KBDFans', size: '65%', hotswap: false },
      { name: 'Discipline65', manufacturer: 'CFTKB', size: '65%', hotswap: false },
    ],
  });

  await prisma.plate.createMany({
    data: [
      { name: 'DZ60 Plate', manufacturer: 'KBDFans', material: 'Aluminum' },
      { name: 'KBD67 Lite Plate', manufacturer: 'KBDFans', material: 'Polycarbonate' },
      { name: 'Tofu60 Plate', manufacturer: 'KBDFans', material: 'Brass' },
    ],
  });

  await prisma.stabilizers.createMany({
    data: [
      { name: 'Durock V2', manufacturer: 'Durock', type: 'Screw-in' },
      { name: 'GMK', manufacturer: 'GMK', type: 'Screw-in' },
      { name: 'C3 Equalz', manufacturer: 'C3 Equalz', type: 'Screw-in' },
    ],
  });

  await prisma.switches.createMany({
    data: [
      { name: 'Gateron Ink Black', manufacturer: 'Gateron', type: 'Linear' },
      { name: 'Holy Panda', manufacturer: 'Drop', type: 'Tactile' },
      { name: 'Kailh Box Jade', manufacturer: 'Kailh', type: 'Clicky' },
    ],
  });

  await prisma.keycaps.createMany({
    data: [
      { name: 'GMK Oblivion', manufacturer: 'GMK', profile: 'Cherry', material: 'ABS' },
      { name: 'ePBT Kuro Shiro', manufacturer: 'ePBT', profile: 'Cherry', material: 'PBT' },
    ],
  });
};
