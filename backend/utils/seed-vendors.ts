import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const SAMPLE_VENDORS = [
  {
    name: 'NovelKeys',
    description: 'Premium switches, keycaps, and custom keyboards. Known for high-quality products and excellent customer service.',
    location: 'United States',
    website: 'novelkeys.com',
    averageRating: 4.8,
    reviewCount: 1247,
  },
  {
    name: 'Drop (Massdrop)',
    description: 'Community-driven marketplace for mechanical keyboards, switches, and accessories.',
    location: 'United States',
    website: 'drop.com',
    averageRating: 4.2,
    reviewCount: 2103,
  },
  {
    name: 'KBDfans',
    description: 'Chinese vendor specializing in DIY keyboard kits, switches, and keycaps.',
    location: 'China',
    website: 'kbdfans.com',
    averageRating: 4.6,
    reviewCount: 1856,
  },
  {
    name: 'Keychron',
    description: 'Wireless mechanical keyboards and accessories with Mac compatibility focus.',
    location: 'Hong Kong',
    website: 'keychron.com',
    averageRating: 4.3,
    reviewCount: 892,
  },
  {
    name: 'WASD Keyboards',
    description: 'Custom mechanical keyboards and keycaps with extensive customization options.',
    location: 'United States',
    website: 'wasdkeyboards.com',
    averageRating: 4.5,
    reviewCount: 674,
  },
  {
    name: 'Glorious PC Gaming Race',
    description: 'Gaming-focused mechanical keyboards, mice, and modding accessories.',
    location: 'United States',
    website: 'gloriousgaming.com',
    averageRating: 4.1,
    reviewCount: 1523,
  },
  {
    name: 'ZSA Technology Labs',
    description: 'Ergonomic keyboards like the Moonlander and Planck EZ.',
    location: 'Taiwan',
    website: 'zsa.io',
    averageRating: 4.7,
    reviewCount: 445,
  },
  {
    name: 'Varmilo',
    description: 'High-quality mechanical keyboards with premium build quality and artisan designs.',
    location: 'China',
    website: 'varmilo.com',
    averageRating: 4.6,
    reviewCount: 723,
  },
  {
    name: 'Ducky',
    description: 'Taiwanese manufacturer known for solid build quality and RGB lighting.',
    location: 'Taiwan',
    website: 'duckychannel.com.tw',
    averageRating: 4.4,
    reviewCount: 1045,
  },
  {
    name: 'Leopold',
    description: 'Premium mechanical keyboards with exceptional build quality and minimal aesthetics.',
    location: 'South Korea',
    website: 'leopoldkeyboard.com',
    averageRating: 4.9,
    reviewCount: 567,
  },
  {
    name: 'Rama Works',
    description: 'Boutique keyboard manufacturer focusing on premium materials and craftsmanship.',
    location: 'Australia',
    website: 'ramaworks.store',
    averageRating: 4.8,
    reviewCount: 312,
  },
  {
    name: 'Input Club',
    description: 'Open source keyboard designs and community-driven development.',
    location: 'USA',
    website: 'input.club',
    averageRating: 4.3,
    reviewCount: 289,
  },
];

async function seedVendors() {
  console.log('🌱 Seeding vendors...');

  for (const vendorData of SAMPLE_VENDORS) {
    await prisma.vendor.upsert({
      where: { name: vendorData.name },
      update: vendorData,
      create: vendorData,
    });
  }

  console.log(`✅ Successfully seeded ${SAMPLE_VENDORS.length} vendors`);
}

async function main() {
  try {
    await seedVendors();
  } catch (error) {
    console.error('❌ Error seeding vendors:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedVendors };