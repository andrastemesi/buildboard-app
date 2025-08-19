import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sampleCases = [
  {
    name: 'Tofu65 2.0',
    brand: 'KBDfans',
    layoutSize: '65%',
    mountingStyle: 'Tray Mount',
    caseMaterial: 'Aluminum',
    caseFinish: 'Anodized',
  },
  {
    name: 'Mode Sonnet',
    brand: 'Mode Designs',
    layoutSize: '75%',
    mountingStyle: 'Gasket Mount',
    caseMaterial: 'Aluminum',
    caseFinish: 'Anodized',
  },
  {
    name: 'NK65 Entry Edition',
    brand: 'NovelKeys',
    layoutSize: '65%',
    mountingStyle: 'Top Mount',
    caseMaterial: 'Aluminum',
    caseFinish: 'Anodized',
  },
  {
    name: 'Bakeneko65',
    brand: 'CannonKeys',
    layoutSize: '65%',
    mountingStyle: 'Burger Mount',
    caseMaterial: 'Polycarbonate',
    caseFinish: null,
  },
  {
    name: 'GMMK Pro',
    brand: 'Glorious',
    layoutSize: '75%',
    mountingStyle: 'Gasket Mount',
    caseMaterial: 'Aluminum',
    caseFinish: 'Anodized',
  },
];

const samplePcbs = [
  {
    name: 'DZ65RGB V3',
    brand: 'KBDfans',
    layoutSize: '65%',
    layoutStandard: 'ANSI',
    layoutSupport: JSON.stringify(['ANSI', 'Tsangan']),
    switchPins: '5-pin',
    encoderSupport: false,
    firmware: 'QMK/VIA',
    hotswap: true,
    wirelessSupport: false,
    rgbSupport: true,
  },
  {
    name: 'H87c',
    brand: 'Hiney',
    layoutSize: 'TKL',
    layoutStandard: 'ANSI',
    layoutSupport: JSON.stringify(['ANSI', 'Tsangan', 'WKL']),
    switchPins: '5-pin',
    encoderSupport: false,
    firmware: 'QMK/VIA',
    hotswap: false,
    wirelessSupport: false,
    rgbSupport: false,
  },
  {
    name: 'NK65 PCB',
    brand: 'NovelKeys',
    layoutSize: '65%',
    layoutStandard: 'ANSI',
    layoutSupport: JSON.stringify(['ANSI']),
    switchPins: '5-pin',
    encoderSupport: false,
    firmware: 'QMK/VIA',
    hotswap: true,
    wirelessSupport: false,
    rgbSupport: true,
  },
  {
    name: 'Bakeneko PCB',
    brand: 'CannonKeys',
    layoutSize: '65%',
    layoutStandard: 'ANSI',
    layoutSupport: JSON.stringify(['ANSI', 'Tsangan']),
    switchPins: '5-pin',
    encoderSupport: false,
    firmware: 'QMK/VIA',
    hotswap: true,
    wirelessSupport: false,
    rgbSupport: false,
  },
];

const samplePlates = [
  {
    name: 'Tofu65 Aluminum Plate',
    brand: 'KBDfans',
    formFactor: '65%',
    mountingStyle: 'Universal',
    materialsAvailable: JSON.stringify(['Aluminum', 'Polycarbonate', 'FR4']),
    layoutSupport: JSON.stringify(['ANSI', 'Tsangan']),
    stabilizerType: 'Both',
  },
  {
    name: 'Mode Sonnet Plate',
    brand: 'Mode Designs',
    formFactor: '75%',
    mountingStyle: 'Gasket',
    materialsAvailable: JSON.stringify(['Aluminum', 'Polycarbonate']),
    layoutSupport: JSON.stringify(['ANSI']),
    stabilizerType: 'Screw-in',
  },
  {
    name: 'NK65 Plate',
    brand: 'NovelKeys',
    formFactor: '65%',
    mountingStyle: 'Universal',
    materialsAvailable: JSON.stringify(['Aluminum']),
    layoutSupport: JSON.stringify(['ANSI']),
    stabilizerType: 'Both',
  },
  {
    name: 'Bakeneko Plate',
    brand: 'CannonKeys',
    formFactor: '65%',
    mountingStyle: 'Universal',
    materialsAvailable: JSON.stringify(['Polycarbonate']),
    layoutSupport: JSON.stringify(['ANSI', 'Tsangan']),
    stabilizerType: 'Both',
  },
];

const sampleSwitches = [
  {
    name: 'Cherry MX Red',
    brand: 'Cherry',
    switchType: 'Linear',
    stemType: 'MX',
    mountingType: 'PCB Mount (5-pin)',
    factoryLubed: false,
    ledCompatibility: 'Through-hole',
  },
  {
    name: 'Gateron Yellow',
    brand: 'Gateron',
    switchType: 'Linear',
    stemType: 'MX',
    mountingType: 'PCB Mount (5-pin)',
    factoryLubed: false,
    ledCompatibility: 'SMD RGB',
  },
  {
    name: 'Alpaca V2',
    brand: 'PrimeCaps',
    switchType: 'Linear',
    stemType: 'MX',
    mountingType: 'PCB Mount (5-pin)',
    factoryLubed: true,
    ledCompatibility: 'SMD RGB',
  },
  {
    name: 'Holy Panda',
    brand: 'Drop',
    switchType: 'Tactile',
    stemType: 'MX',
    mountingType: 'PCB Mount (5-pin)',
    factoryLubed: false,
    ledCompatibility: 'SMD RGB',
  },
  {
    name: 'Boba U4T',
    brand: 'Gazzew',
    switchType: 'Tactile',
    stemType: 'MX',
    mountingType: 'PCB Mount (5-pin)',
    factoryLubed: false,
    ledCompatibility: 'SMD RGB',
  },
  {
    name: 'Cherry MX Blue',
    brand: 'Cherry',
    switchType: 'Clicky',
    stemType: 'MX',
    mountingType: 'PCB Mount (5-pin)',
    factoryLubed: false,
    ledCompatibility: 'Through-hole',
  },
];

const sampleKeycaps = [
  {
    name: 'ePBT Blank Black',
    brand: 'Enjoy PBT',
    profile: 'Cherry',
    material: 'PBT',
    legendMethod: 'None',
    isBacklit: false,
    stemStyle: 'Cherry MX',
  },
  {
    name: 'GMK Olivia',
    brand: 'GMK',
    profile: 'Cherry',
    material: 'ABS',
    legendMethod: 'Doubleshot',
    isBacklit: false,
    stemStyle: 'Cherry MX',
  },
  {
    name: 'SA Bliss',
    brand: 'Signature Plastics',
    profile: 'SA',
    material: 'ABS',
    legendMethod: 'Dye-sublimated',
    isBacklit: false,
    stemStyle: 'Cherry MX',
  },
  {
    name: 'XDA Canvas',
    brand: 'PimpMyKeyboard',
    profile: 'XDA',
    material: 'PBT',
    legendMethod: 'Dye-sublimated',
    isBacklit: false,
    stemStyle: 'Cherry MX',
  },
  {
    name: 'HyperX Pudding',
    brand: 'HyperX',
    profile: 'OEM',
    material: 'ABS',
    legendMethod: 'Doubleshot',
    isBacklit: true,
    stemStyle: 'Cherry MX',
  },
  {
    name: 'MT3 Profile Susuwatari',
    brand: 'Drop',
    profile: 'MT3',
    material: 'ABS',
    legendMethod: 'Dye-sublimated',
    isBacklit: false,
    stemStyle: 'Cherry MX',
  },
];

const sampleStabilizers = [
  {
    name: 'Cherry Screw-in Stabilizers',
    brand: 'Cherry',
    mountingStyle: 'Screw-in',
    layoutSize: 'Universal',
    material: 'Nylon',
  },
  {
    name: 'Durock V2 Stabilizers',
    brand: 'Durock',
    mountingStyle: 'Screw-in',
    layoutSize: 'Universal',
    material: 'Polycarbonate',
  },
  {
    name: 'C3 Equalz Screw-in Stabilizers',
    brand: 'C3 Equalz',
    mountingStyle: 'Screw-in',
    layoutSize: 'Universal',
    material: 'Polycarbonate',
  },
  {
    name: 'Zeal Stabilizers',
    brand: 'ZealPC',
    mountingStyle: 'Screw-in',
    layoutSize: 'Universal',
    material: 'Polycarbonate',
  },
  {
    name: 'GMK Clip-in Stabilizers',
    brand: 'GMK',
    mountingStyle: 'Clip-in',
    layoutSize: 'Universal',
    material: 'Nylon',
  },
];

async function seedComponents() {
  console.log('Seeding component data...');

  // Seed Cases
  console.log('Seeding cases...');
  for (const caseData of sampleCases) {
    await prisma.case.upsert({
      where: { name: caseData.name },
      update: {},
      create: caseData,
    });
  }

  // Seed PCBs
  console.log('Seeding PCBs...');
  for (const pcbData of samplePcbs) {
    await prisma.pcb.upsert({
      where: { name: pcbData.name },
      update: {},
      create: pcbData,
    });
  }

  // Seed Plates
  console.log('Seeding plates...');
  for (const plateData of samplePlates) {
    await prisma.plate.upsert({
      where: { name: plateData.name },
      update: {},
      create: plateData,
    });
  }

  // Seed Switches
  console.log('Seeding switches...');
  for (const switchData of sampleSwitches) {
    await prisma.switches.upsert({
      where: { name: switchData.name },
      update: {},
      create: switchData,
    });
  }

  // Seed Keycaps
  console.log('Seeding keycaps...');
  for (const keycapData of sampleKeycaps) {
    await prisma.keycaps.upsert({
      where: { name: keycapData.name },
      update: {},
      create: keycapData,
    });
  }

  // Seed Stabilizers
  console.log('Seeding stabilizers...');
  for (const stabData of sampleStabilizers) {
    await prisma.stabilizers.upsert({
      where: { name: stabData.name },
      update: {},
      create: stabData,
    });
  }

  console.log('Component seeding completed!');
}

seedComponents()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });