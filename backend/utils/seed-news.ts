import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const newsData = [
  {
    title: "Mask Off Keyboard",
    link: "https://geekhack.org/index.php?topic=125515.0",
    createdDate: new Date("2025-08-09"),
    productType: "Keyboard",
    description: "A 65% compact keyboard with a design influenced by brutalism, cyberpunk, and futuristic aesthetics.",
    price: "TBD",
    groupBuyStartDate: null,
    details: [
      { key: "Layout", value: "65% Compact" },
      { key: "Material", value: "Aluminum" },
      { key: "Mounting Style", value: "Gasket Sock PCB Mount" }
    ]
  },
  {
    title: "GMK CYL NERVEWRECKER",
    link: "https://geekhack.org/index.php?topic=125533.0",
    createdDate: new Date("2025-08-12"),
    productType: "Keycaps",
    description: "A keycap set inspired by the cosmic horror of Giger and Lovecraft.",
    price: "TBD",
    groupBuyStartDate: new Date("2025-09-15"),
    details: [
      { key: "Material", value: "Doubleshot ABS" }
    ]
  },
  {
    title: "Fossil Full Size R2 + Southpaw",
    link: "https://geekhack.org/index.php?topic=125510.0",
    createdDate: new Date("2025-08-07"),
    productType: "Keyboard",
    description: "The second round of the 'Fossil' full-size keyboard, now with a Southpaw option, made in the USA.",
    price: "$660-$700",
    groupBuyStartDate: new Date("2025-08-25"),
    details: [
      { key: "Layout", value: "Full-size" },
      { key: "Material", value: "Aluminum" },
      { key: "Mounting Style", value: "Grommet mount" }
    ]
  },
  {
    title: "KKB Neowell",
    link: "https://geekhack.org/index.php?topic=125558.0",
    createdDate: new Date("2025-08-17"),
    productType: "Keycaps",
    description: "A reinterpretation of the classic Honeywell colorway with translucent red accents.",
    price: "TBD",
    groupBuyStartDate: null,
    details: [
      { key: "Material", value: "ABS" }
    ]
  },
  {
    title: "GMK CYL Coniferous R2.5",
    link: "https://geekhack.org/index.php?topic=125565.0",
    createdDate: new Date("2025-08-20"),
    productType: "Keycaps",
    description: "A rerun of the popular GMK Coniferous keycap set from 2016.",
    price: "TBD",
    groupBuyStartDate: new Date("2025-12-01"), // Q4 2025 approximation
    details: [
      { key: "Material", value: "ABS" }
    ]
  }
];

async function seedNews() {
  console.log('🌱 Seeding news data...');

  try {
    // Clear existing news items
    await prisma.newsItem.deleteMany({});
    console.log('🗑️  Cleared existing news items');

    // Insert new news items
    for (const item of newsData) {
      await prisma.newsItem.create({
        data: item
      });
    }

    console.log(`✅ Seeded ${newsData.length} news items`);
  } catch (error) {
    console.error('❌ Error seeding news data:', error);
    throw error;
  }
}

async function main() {
  try {
    await seedNews();
  } catch (error) {
    console.error('Error in seed script:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run if this file is executed directly
if (require.main === module) {
  main();
}

export { seedNews }; 