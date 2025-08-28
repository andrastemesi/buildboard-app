const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://user:password@localhost:5432/buildboard?schema=public"
    }
  }
});

const casesData = [
  { name: "Tofu65 2.0", brand: "KBDfans", tags: ["65%", "Aluminum", "Gasket Mount", "Anodized"] },
  { name: "Mode Sonnet", brand: "Mode Designs", tags: ["TKL / Tenkeyless / 80%", "Aluminum", "Top Mount", "Thocky"] },
  { name: "NK65 Entry Edition", brand: "NovelKeys", tags: ["65%", "Polycarbonate", "Top Mount", "RGB Underglow"] },
  { name: "Bakeneko65", brand: "CannonKeys", tags: ["65%", "Polycarbonate", "Top Mount", "Budget Build"] },
  { name: "GMMK Pro", brand: "Glorious", tags: ["75%", "Aluminum", "Gasket Mount", "Rotary Knob / Encoder"] },
  { name: "Keychron Q1", brand: "Keychron", tags: ["75%", "Aluminum", "Gasket Mount", "QMK/VIA Compatible"] },
  { name: "Space65", brand: "GrayStudio", tags: ["65%", "Aluminum", "Top Mount", "Badge / Logo"] },
  { name: "Prophet", brand: "CannonKeys", tags: ["60%", "Aluminum", "Top Mount", "Endgame Build"] }
];

const pcbsData = [
  { name: "DZ65RGB V3", brand: "KBDfans", tags: ["65%", "Hotswap", "Per-Key RGB", "QMK/VIA Compatible"] },
  { name: "Brutal60", brand: "CannonKeys", tags: ["60%", "Hotswap", "Flex Cuts", "QMK/VIA Compatible"] },
  { name: "H87a", brand: "Hiney", tags: ["TKL / Tenkeyless / 80%", "Hotswap", "QMK/VIA Compatible", "Flex Cuts"] },
  { name: "Bakeneko60", brand: "CannonKeys", tags: ["60%", "Hotswap", "Budget Build", "QMK/VIA Compatible"] },
  { name: "Instant65", brand: "CannonKeys", tags: ["65%", "Hotswap", "Per-Key RGB", "Soldered"] },
  { name: "Nice!60", brand: "Nice Keyboards", tags: ["60%", "Bluetooth / Wireless", "Hotswap", "Budget Build"] },
  { name: "Discipline65", brand: "CFTKB", tags: ["65%", "Soldered", "FR4", "Budget Build"] },
  { name: "Corne PCB", brand: "Foostan", tags: ["Split Keyboard", "Ortholinear", "Per-Key RGB", "QMK/VIA Compatible"] }
];

const platesData = [
  { name: "Tofu65 Aluminum Plate", brand: "KBDfans", tags: ["65%", "Aluminum", "Stiff / Firm", "Mid-Range Build"] },
  { name: "Tofu65 Brass Plate", brand: "KBDfans", tags: ["65%", "Brass", "Thocky", "Endgame Build"] },
  { name: "Tofu65 PC Plate", brand: "KBDfans", tags: ["65%", "Polycarbonate", "Bouncy / Flexy", "Soft"] },
  { name: "Universal FR4 Plate", brand: "P3D", tags: ["65%", "FR4", "Bouncy / Flexy", "Budget Build"] },
  { name: "Carbon Fiber Plate", brand: "Hiney", tags: ["TKL / Tenkeyless / 80%", "Carbon Fiber", "Stiff / Firm", "Endgame Build"] },
  { name: "POM Half Plate", brand: "GrayStudio", tags: ["65%", "POM", "Bouncy / Flexy", "Soft"] },
  { name: "Steel Plate", brand: "CannonKeys", tags: ["60%", "Steel / Stainless Steel", "Stiff / Firm", "Clacky"] },
  { name: "Plateless Build", brand: "Custom", tags: ["Plateless", "Bouncy / Flexy", "Soft", "First Build"] }
];

const keycapsData = [
  { name: "GMK Olivia", brand: "GMK", tags: ["Cherry Profile", "ABS", "Doubleshot", "Vibrant / Colorful"] },
  { name: "SA Godspeed", brand: "Signature Plastics", tags: ["SA Profile", "ABS", "Dye-sublimated", "Retro / Vintage"] },
  { name: "MT3 Susuwatari", brand: "Drop", tags: ["MT3 Profile", "ABS", "Dye-sublimated", "Monochrome"] },
  { name: "PBT Islander", brand: "NovelKeys", tags: ["Cherry Profile", "PBT", "Dye-sublimated", "Vibrant / Colorful"] },
  { name: "DSA Magic Girl", brand: "Signature Plastics", tags: ["DSA Profile", "ABS", "Dye-sublimated", "Gamer"] },
  { name: "XDA Godspeed", brand: "KPRepublic", tags: ["XDA Profile", "PBT", "Dye-sublimated", "Retro / Vintage"] },
  { name: "OEM Pudding", brand: "HyperX", tags: ["OEM Profile", "ABS", "Pudding Keycaps", "Shine-through"] },
  { name: "Blank PBT", brand: "EnjoyPbt", tags: ["Cherry Profile", "PBT", "Blanks", "Minimalist"] }
];

const switchesData = [
  { name: "Gateron Yellow", brand: "Gateron", tags: ["Linear", "Stock", "Budget Build", "Creamy"] },
  { name: "Holy Panda", brand: "Drop", tags: ["Tactile", "Lubed", "Endgame Build", "Thocky"] },
  { name: "Box Jade", brand: "Kailh", tags: ["Clicky", "Stock", "Clacky", "Gaming Setup"] },
  { name: "Alpaca V2", brand: "Primekb", tags: ["Linear", "Lubed", "Filmed", "Endgame Build"] },
  { name: "Boba U4T", brand: "Gazzew", tags: ["Tactile", "Stock", "Thocky", "Daily Driver"] },
  { name: "Silent Alpaca", brand: "Primekb", tags: ["Linear", "Silent", "Lubed", "Work Setup"] },
  { name: "Zealios V2", brand: "ZealPC", tags: ["Tactile", "Stock", "Luxury Build", "Endgame Build"] },
  { name: "Creampaca", brand: "Primekb", tags: ["Linear", "Frankenswitch", "Spring Swapped", "Creamy"] }
];

const stabilizersData = [
  { name: "Durock V2", brand: "Durock", tags: ["Mid-Range Build", "Lubed", "Thocky", "Daily Driver"] },
  { name: "Cherry Genuine", brand: "Cherry", tags: ["Budget Build", "Stock", "First Build", "Work Setup"] },
  { name: "GMK Screw-in", brand: "GMK", tags: ["Mid-Range Build", "Stock", "Endgame Build", "Thocky"] },
  { name: "Everglide Panda", brand: "Everglide", tags: ["Mid-Range Build", "Lubed", "Creamy", "Daily Driver"] },
  { name: "C3 Equalz", brand: "C3", tags: ["Endgame Build", "Lubed", "Thocky", "Luxury Build"] },
  { name: "Zeal Gold Plated", brand: "ZealPC", tags: ["Luxury Build", "Stock", "Endgame Build", "Thocky"] },
  { name: "TX Stabilizers", brand: "TX", tags: ["Endgame Build", "Lubed", "Creamy", "Daily Driver"] },
  { name: "Staebies", brand: "Stupid Fish", tags: ["Mid-Range Build", "Lubed", "Muted / Silent", "Work Setup"] }
];

async function seedComponents() {
  console.log('Starting component seeding...');

  // Clear existing data (except what's already there)
  console.log('Seeding Cases...');
  for (const caseData of casesData) {
    await prisma.case.upsert({
      where: { name: caseData.name },
      update: caseData,
      create: caseData
    });
  }

  console.log('Seeding PCBs...');
  for (const pcbData of pcbsData) {
    await prisma.pcb.upsert({
      where: { name: pcbData.name },
      update: pcbData,
      create: pcbData
    });
  }

  console.log('Seeding Plates...');
  for (const plateData of platesData) {
    await prisma.plate.upsert({
      where: { name: plateData.name },
      update: plateData,
      create: plateData
    });
  }

  console.log('Seeding Keycaps...');
  for (const keycapData of keycapsData) {
    await prisma.keycaps.upsert({
      where: { name: keycapData.name },
      update: keycapData,
      create: keycapData
    });
  }

  console.log('Seeding Switches...');
  for (const switchData of switchesData) {
    await prisma.switches.upsert({
      where: { name: switchData.name },
      update: switchData,
      create: switchData
    });
  }

  console.log('Seeding Stabilizers...');
  for (const stabData of stabilizersData) {
    await prisma.stabilizers.upsert({
      where: { name: stabData.name },
      update: stabData,
      create: stabData
    });
  }

  console.log('Component seeding completed!');
}

seedComponents()
  .catch((e) => {
    console.error('Error seeding components:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });