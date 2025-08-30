import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const stabilizersData = [
  {
    "name": "Staebies V2",
    "brand": "AEBoards",
    "tags": [
      "POM",
      "Polycarbonate"
    ]
  },
  {
    "name": "Staebies V2.1",
    "brand": "AEBoards",
    "tags": [
      "POM",
      "Polycarbonate"
    ]
  },
  {
    "name": "Staebies V2.2",
    "brand": "AEBoards",
    "tags": [
      "Polycarbonate"
    ]
  },
  {
    "name": "Stabilizer",
    "brand": "Arctic Fox",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Plate-mount",
    "brand": "Asceny Gear",
    "tags": []
  },
  {
    "name": "V2 Screw-in (Lumia Edition)",
    "brand": "C\u00b3Equalz",
    "tags": []
  },
  {
    "name": "PCB Mount",
    "brand": "Chaosera",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "MX PCB",
    "brand": "Cherry",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Original PCB-mount",
    "brand": "Cherry",
    "tags": []
  },
  {
    "name": "Plankstabs Lite (Tuned Clip-ins)",
    "brand": "Cherry",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Cross-Core Low-Profile",
    "brand": "Chosfox",
    "tags": [
      "Low Profile / Choc"
    ]
  },
  {
    "name": "PCB Satellite Axis",
    "brand": "Chosfox",
    "tags": []
  },
  {
    "name": "Adaptive Elastic Structure",
    "brand": "Chosfox X JWK",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Stabs",
    "brand": "Costar",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Adaptive PCB-Mount",
    "brand": "Designer Studio",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "PlankStabs (Tuned V2)",
    "brand": "Durock",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "V1 Screw-in",
    "brand": "Durock",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "V3 Plate-Mount",
    "brand": "Durock",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "M.ONE Screw-in",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "Panda Plate-Mount",
    "brand": "Everglide",
    "tags": []
  },
  {
    "name": "Clear",
    "brand": "Fancy",
    "tags": []
  },
  {
    "name": "White",
    "brand": "Filco",
    "tags": []
  },
  {
    "name": "Screw-in (New Mold)",
    "brand": "FL.ESPORTS",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Speed V3",
    "brand": "FL.ESPORTS",
    "tags": [
      "Full-size / 100%",
      "POM"
    ]
  },
  {
    "name": "Transparent Crystal Screw-in",
    "brand": "FL.ESPORTS",
    "tags": [
      "Full-size / 100%",
      "Polycarbonate"
    ]
  },
  {
    "name": "V4 POK Plate-Mounted",
    "brand": "FL.ESPORTS",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Ink V2",
    "brand": "Gateron",
    "tags": []
  },
  {
    "name": "Ink V2 Pro Screw-in",
    "brand": "Gateron",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "PCB Mount Snap-in",
    "brand": "Gateron",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Plate Mounted",
    "brand": "GKs",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "GOAT",
    "brand": "Glorious",
    "tags": []
  },
  {
    "name": "GSV2 Premium",
    "brand": "Glorious",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "QMX",
    "brand": "GMK",
    "tags": [
      "Full-size / 100%",
      "POM"
    ]
  },
  {
    "name": "Reserve",
    "brand": "Invokeys",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Nature 80 PCB-Mount",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Choc 1350 Plate-Mount",
    "brand": "Kailh",
    "tags": [
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Dyboox Screw-in",
    "brand": "KBDfans",
    "tags": [
      "Polycarbonate"
    ]
  },
  {
    "name": "Transparent Screw-in",
    "brand": "KBDfans",
    "tags": [
      "Polycarbonate"
    ]
  },
  {
    "name": "Stabbers",
    "brand": "Keebfront",
    "tags": []
  },
  {
    "name": "Screw-In",
    "brand": "KeebsForAll",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Polycarbonate"
    ]
  },
  {
    "name": "PCB Clip-in",
    "brand": "KEYBAY",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "PCB Screw-in",
    "brand": "KEYBAY",
    "tags": []
  },
  {
    "name": "Gold Plated PCB Mounted",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Midnight",
    "brand": "Kono",
    "tags": [
      "Full-size / 100%",
      "Polycarbonate"
    ]
  },
  {
    "name": "Nightwalker Glow-in-the-Dark LUMEN",
    "brand": "Kono",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "The FFFF",
    "brand": "Matrix Labs",
    "tags": []
  },
  {
    "name": "Transparent PCB Screw in",
    "brand": "MelGeek",
    "tags": [
      "Polycarbonate"
    ]
  },
  {
    "name": "WS V3.1 Silicon Version",
    "brand": "Meletrix",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Plate-Mount for Wooting 60HE",
    "brand": "MiFuny",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "V2 Plate-Mounted",
    "brand": "Milk",
    "tags": [
      "60%",
      "POM"
    ]
  },
  {
    "name": "Princess Plate-Mounted V2",
    "brand": "MMD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "Plate-Mount (Clear)",
    "brand": "Monstargear",
    "tags": [
      "Polycarbonate"
    ]
  },
  {
    "name": "PCB",
    "brand": "Neo x QK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "NK_ Plate-Mount",
    "brand": "NovelKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%"
    ]
  },
  {
    "name": "NK_ Screw-in",
    "brand": "NovelKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%"
    ]
  },
  {
    "name": "Owlstab V2 Screw-in",
    "brand": "Owlab",
    "tags": []
  },
  {
    "name": "Owlstab V3 Screw-in",
    "brand": "Owlab",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Plate-Mounted",
    "brand": "Sadan",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Knight V2",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Knight V3",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Alps Compatible & Hook",
    "brand": "Tai-Hao",
    "tags": []
  },
  {
    "name": "V2 (Smokey)",
    "brand": "Tecsee",
    "tags": []
  },
  {
    "name": "V3 for Medium Switch",
    "brand": "Tecsee",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "AP Plate-Mount",
    "brand": "TX",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "AP Plate-Mount (Long Pole)",
    "brand": "TX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "AP Screw-in",
    "brand": "TX",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "AP Screw-in (1.2mm PCB)",
    "brand": "TX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "AP Screw-in (Long Pole)",
    "brand": "TX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "AP Snap-in",
    "brand": "TX",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "AP Snap-in (1.2mm PCB)",
    "brand": "TX",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "AP Snap-in (Long Pole)",
    "brand": "TX",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "AP Snap-in (Long Pole, 1.2mm PCB)",
    "brand": "TX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "Cream Plate-Mount",
    "brand": "UniKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "PCB-Mount Clip-in",
    "brand": "UniKeys x Maiz",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Black PCB Mount",
    "brand": "Ali",
    "tags": [
      "60%",
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Clear PCB Mount",
    "brand": "Ali",
    "tags": [
      "60%",
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "PCB/Plate",
    "brand": "Ali",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Plate Mount V3",
    "brand": "Ali",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "POM"
    ]
  },
  {
    "name": "Plum Plate-Mounted Costar",
    "brand": "Ali",
    "tags": []
  },
  {
    "name": "Screw-in (Clear)",
    "brand": "Ali",
    "tags": []
  },
  {
    "name": "Transparent Plate-Mounted",
    "brand": "Ali",
    "tags": []
  },
  {
    "name": "Aurora Series WS",
    "brand": "Wuque Studio",
    "tags": []
  },
  {
    "name": "Lavender",
    "brand": "CK x Wuque Studio",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "OA",
    "brand": "Wuque Studio",
    "tags": []
  },
  {
    "name": "WS Stupid",
    "brand": "Wuque Studio",
    "tags": [
      "Polycarbonate",
      "POM"
    ]
  },
  {
    "name": "WS V3.1",
    "brand": "Wuque Studio",
    "tags": []
  },
  {
    "name": "WS V3 Snap-in",
    "brand": "Wuque Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Polycarbonate"
    ]
  },
  {
    "name": "MX Switch (PCB Mount)",
    "brand": "Yushakobo",
    "tags": []
  },
  {
    "name": "MX Switch (Plate Mount)",
    "brand": "Yushakobo",
    "tags": []
  },
  {
    "name": "Screw-in",
    "brand": "Akko",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Screw-in",
    "brand": "Cherry",
    "tags": []
  },
  {
    "name": "Screw-in",
    "brand": "Designer Studio",
    "tags": []
  },
  {
    "name": "Screw-in",
    "brand": "Everglide",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Screw-in",
    "brand": "GKs",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Screw-in",
    "brand": "GMK",
    "tags": []
  },
  {
    "name": "Screw-in",
    "brand": "JWK",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Screw-in",
    "brand": "M ONE",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Screw-in",
    "brand": "Mode Designs",
    "tags": []
  },
  {
    "name": "Screw-in",
    "brand": "Tecsee",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Screw-in",
    "brand": "Typeplus x YIKB",
    "tags": [
      "Polycarbonate",
      "POM"
    ]
  },
  {
    "name": "V2 Screw-in",
    "brand": "Durock",
    "tags": []
  },
  {
    "name": "V2 Screw-in",
    "brand": "Gateron",
    "tags": [
      "Polycarbonate"
    ]
  },
  {
    "name": "V2 Screw-in",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "V2 Screw-in",
    "brand": "Zeal",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Polycarbonate"
    ]
  },
  {
    "name": "V3 Screw-in",
    "brand": "C\u00b3Equalz",
    "tags": []
  },
  {
    "name": "V3 Screw-in",
    "brand": "Durock",
    "tags": []
  },
  {
    "name": "V3 Screw-in",
    "brand": "YMDK",
    "tags": []
  },
  {
    "name": "Clip-in",
    "brand": "Cherry",
    "tags": []
  },
  {
    "name": "Clip-in",
    "brand": "GMK",
    "tags": []
  },
  {
    "name": "Clip-in",
    "brand": "Maiz",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Polycarbonate"
    ]
  },
  {
    "name": "Plate-Mount",
    "brand": "Cherry",
    "tags": []
  },
  {
    "name": "Plate-Mount",
    "brand": "Designer Studio",
    "tags": []
  },
  {
    "name": "Plate-Mount",
    "brand": "Durock",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "Plate-Mount",
    "brand": "Epomaker",
    "tags": [
      "Full-size / 100%",
      "POM"
    ]
  },
  {
    "name": "Plate-Mount",
    "brand": "Gateron",
    "tags": []
  },
  {
    "name": "Plate-Mount",
    "brand": "GMK",
    "tags": []
  },
  {
    "name": "Plate-Mount",
    "brand": "JWK",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Plate-Mount",
    "brand": "Lumia",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Plate-Mount",
    "brand": "Zeal",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Keyboard Stabilizer",
    "brand": "CustomTonClavier",
    "tags": [
      "POM"
    ]
  },
  {
    "name": "Keyboard Stabilizer",
    "brand": "Skyloong",
    "tags": []
  },
  {
    "name": "V2",
    "brand": "Inland",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%"
    ]
  },
  {
    "name": "V2",
    "brand": "Mekanisk",
    "tags": []
  },
  {
    "name": "Transparent PCB-Mounted",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Polycarbonate"
    ]
  },
  {
    "name": "Costar",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Costar",
    "brand": "ZSA Technology",
    "tags": []
  }
];

async function seedStabilizers() {
  console.log('🌱 Seeding stabilizers...');

  for (const stabilizerData of stabilizersData) {
    await prisma.stabilizers.upsert({
      where: { 
        name_brand: {
          name: stabilizerData.name,
          brand: stabilizerData.brand
        }
      },
      update: {},
      create: stabilizerData,
    });
  }

  console.log(`✅ Successfully seeded ${stabilizersData.length} stabilizers`);
}

async function main() {
  try {
    await seedStabilizers();
  } catch (error) {
    console.error('❌ Error seeding stabilizers:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedStabilizers };