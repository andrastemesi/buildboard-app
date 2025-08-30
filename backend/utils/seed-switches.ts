import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const switchesData = [
  {
    "name": "Soft Panda",
    "brand": "1upkeyboards",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Ambients Silent Choc",
    "brand": "42 Keebs",
    "tags": [
      "Linear",
      "Silent",
      "Low Profile / Choc",
      "Stock"
    ]
  },
  {
    "name": "Jing",
    "brand": "43 Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Obsidian",
    "brand": "43 Studio",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Obsidian Long Pole",
    "brand": "43 Studio",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Obsidian Pro V2",
    "brand": "43 Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "OP Black",
    "brand": "43 Studio",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Film (HMX)",
    "brand": "80Retros",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Film (FJ400)",
    "brand": "80Retros",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Film (GAME 1989 Classic)",
    "brand": "80Retros",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Film (KD200)",
    "brand": "80Retros",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Game 1989 (HMX)",
    "brand": "80Retros",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Joker (HMX)",
    "brand": "80Retros",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dino",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ice Grass",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Kerule",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mage Lantopa",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mint Mambo",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Princess V2",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Vivian V2",
    "brand": "ACGAM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blaeck",
    "brand": "AEBoards",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Blaeck R2.1",
    "brand": "AEBoards",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blaecks V1",
    "brand": "AEBoards",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Naevies",
    "brand": "AEBoards",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Naevies V2",
    "brand": "AEBoards",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Raeds",
    "brand": "AEBoards",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Raeds HE",
    "brand": "AEBoards",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Blush",
    "brand": "Aflion",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Box",
    "brand": "Aflion",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Carrot",
    "brand": "Aflion",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cloudy Shadow",
    "brand": "Aflion",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Foggy Shadow",
    "brand": "Aflion",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Iceberg",
    "brand": "Aflion",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Thunder Shadow",
    "brand": "Aflion",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Windy Shadow",
    "brand": "Aflion",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Butter Ice Cream",
    "brand": "Ajazz",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Diced Fruit Blueberry",
    "brand": "Ajazz",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Diced Fruit Kiwi",
    "brand": "Ajazz",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Gift",
    "brand": "Ajazz",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "AstroAim Magnetic",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Astrolink Magnetic",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bittersweet",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Botany",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cilantro",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Creamy Cyan",
    "brand": "Akko",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "CS Air",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "CS Crystal",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Crystal Blue",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Crystal Silver",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Crystal Wine Red",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly Black",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly Black Lubed",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly Blue",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly Pink",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly Purple",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly White",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Jelly White Lubed",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Lavender Purple",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "CS Lavender Purple Lubed",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "CS Matcha Green",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CS Matcha Green Lubed",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "CS Ocean Blue",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "CS Piano Lubed",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CS Radiant Red",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CS Rose Red",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CS Sakura",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CS Silver",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CS Silver Lubed",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "CS Snow Blue Gray",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "CS Sponge",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "CS Starfish",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CS Vintage White",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "CS Wine Red Lubed",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "CS Wine White Lubed",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Dracula",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Fairy",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Flash Magnetic",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Green Fog",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Haze Pink",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Mirror",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Penguin",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "POM Brown",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "POM Pink",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "POM Silver",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "Pro Cream Blue",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Rosewood",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Starlit",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Stellar Rose",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V3 Cream Blue Pro",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V3 Creamy Black Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V3 Creamy Blue",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V3 Creamy Purple Pro",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V3 Creamy Yellow",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V3 Creamy Yellow Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V3 Crystal Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V3 Lavender Purple Pro",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V3 Matcha Green Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V3 Piano Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V3 Rosewood",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V3 Silver Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V5 Creamy Blue Pro",
    "brand": "Akko",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "V5 Creamy Yellow Pro",
    "brand": "Akko",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "SKCM Amber",
    "brand": "Alps",
    "tags": [
      "Tactile",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Cream Stem",
    "brand": "Alps Clone",
    "tags": [
      "Clicky",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Green Stem",
    "brand": "Alps Clone",
    "tags": [
      "Linear",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "White Stem",
    "brand": "Alps Clone",
    "tags": [
      "Clicky",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Nocturnal Silent Choc",
    "brand": "Ambients",
    "tags": [
      "Linear",
      "Silent",
      "Low Profile / Choc",
      "Stock"
    ]
  },
  {
    "name": "Sunrise Silent Choc",
    "brand": "Ambients",
    "tags": [
      "Tactile",
      "Silent",
      "Low Profile / Choc",
      "Stock"
    ]
  },
  {
    "name": "Twilight Silent Choc",
    "brand": "Ambients",
    "tags": [
      "Linear",
      "Silent",
      "Low Profile / Choc",
      "Stock"
    ]
  },
  {
    "name": "Alexandrite",
    "brand": "Ashkeebs",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Naevy",
    "brand": "Ashkeebs",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Wolf Warrior",
    "brand": "BerserKeys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Banshee",
    "brand": "Bolsa Supply",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Corsa",
    "brand": "Bolsa Supply",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Laguna Blue",
    "brand": "Bolsa Supply",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mitarashi Dango",
    "brand": "Bolsa Supply",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Techno Violet",
    "brand": "Bolsa Supply",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Zaku",
    "brand": "Bolsa Supply",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Catmints",
    "brand": "Bowl",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Coco Black",
    "brand": "Bowl",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Deepings",
    "brand": "Bowl",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Fade",
    "brand": "Bowl",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "L'Orange",
    "brand": "Bowl",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Onyx",
    "brand": "Bowl",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Agarwood",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Akashi",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aniya",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aniya R2",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bubble",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bunny",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cliff",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dragon",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dusty Rose",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Flower Shadow V2",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Geon Raw",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Green Arrow",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hillstone",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Holy Panda V2",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hutt",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hutt V2",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jade Rosales",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K1",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Kuromi",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Kyubi Poppy",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Poppy"
    ]
  },
  {
    "name": "Light Sakura",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Light Sakura Silent",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Maple Sugar",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milk Dragon",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milk Siam",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milk Tea Siam",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Milktea Siam V2",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Momo",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ocean",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Olive",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pine",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pink Black",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw (Tactile)",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw (Linear)",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw (Unlubed)",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Roche Limit",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Roselle",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Roselle V2",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sakura Silent",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sea Fog",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Snow Diane",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Taichi V2",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Udon",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Usagi/537",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Waves",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Macaron",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Banana Split",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Banana Split (Macho)",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Kiwi",
    "brand": "C3Equalz",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alpaca V2 Silent",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tangerine (62g)",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tangerine (67g)",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tangerine V2",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Anubis",
    "brand": "Cannonkeys",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Neapolitan Ice Cream",
    "brand": "Cannonkeys",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Trash",
    "brand": "cbkbd",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Klein",
    "brand": "Chaosera",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ca Phe Sua Da",
    "brand": "Charue Design",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Popcorn",
    "brand": "Charue Design",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ergo Clear",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Hyperglide Brown",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Hyperglide Red",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "ML",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Black Clear Top (Nixie)",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Black Hyperglide",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Brown Hyperglide",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Ergo Clear (Lubed)",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Grey",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Honey",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Hyperglide Black (Lubed)",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Hyperglide Blue",
    "brand": "Cherry",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Hyperglide Speed Silver",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Nixie",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Northern Light",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "RGB Black",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "RGB Blue",
    "brand": "Cherry",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "RGB Brown",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "RGB Red",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Silent Black",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Silent Red",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "White",
    "brand": "Cherry",
    "tags": [
      "Clicky",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MX1A Black (Broken-In)",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MX2A Black",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Black (Stock)",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Blue",
    "brand": "Cherry",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Brown",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "MX2A Brown (Stock)",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Nixie",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MX2A Nixie (Stock)",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MX2A Orange",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Purple",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "MX2A Red",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Silent Black",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "MX2A Silent Red",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Silver",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX2A Speed Silver",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ultraglide Black",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dopamine Blue",
    "brand": "Chilkey",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pink Lotus",
    "brand": "Chilkey",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sprout Green",
    "brand": "Chilkey",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Arctic Fox",
    "brand": "Chosfox",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DD Jingle",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dune Fox",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hanami Dango V2",
    "brand": "Chosfox",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hanami Dango V2 (Green)",
    "brand": "Chosfox",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hanami Dango V2 (Pink)",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Poison Gas",
    "brand": "Chosfox",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Summer Lime",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Voyager",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Voyager V2",
    "brand": "Chosfox",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "White Fox V2",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yichu",
    "brand": "Chosfox",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Carda",
    "brand": "CIDOO",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EVO-RED",
    "brand": "CIY",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "BTP V2",
    "brand": "Click Inc",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SLP",
    "brand": "Click Inc",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "TAHO",
    "brand": "CLS Tech",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Coley",
    "brand": "Coleydotmp4 & Keebfront",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Dusk Panda (Blue)",
    "brand": "Daily Clack",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dusk Panda (Orange)",
    "brand": "Daily Clack",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blueberry Milk (Linear)",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blueberry Milk (Tactile)",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Invisiblend",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Musetsu",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "S2 V2 Snow",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Safety",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Strawberry Milk Ice",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DMK Midnight",
    "brand": "Designer Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FOCUS Magnetic HE",
    "brand": "Designer Studio & ESPTiger",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Pantheon This is Called",
    "brand": "Divinikey",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Saru",
    "brand": "Divinikey",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Epsilon",
    "brand": "Diykeycap",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ice Cream",
    "brand": "Diykeycap",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "JW",
    "brand": "Dndkb",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "JingWei",
    "brand": "Dndkb",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glove Chocolate Donut",
    "brand": "Domikey",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Holy Panda X",
    "brand": "Drop",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "900Gs HE",
    "brand": "Duhuk",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lumia Bitter Tea V2",
    "brand": "Duhuk",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lumia Herz Magnetic HE",
    "brand": "Duhuk",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lumia Point Magnetic HE",
    "brand": "Duhuk",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black Lotus",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue Lotus",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blush Light",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Burgundy",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Creamy Green",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Creamy Pink",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Creamy Purple",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Daybreak",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dolphin",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ice King (Linear)",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ice King (Tactile)",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Koala",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Korbs",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "L1 Creamy Yellow",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "L1",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "L2 Creamy Green",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "L4 Creamy Purple",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "L4 Smoky",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "L7 Smokey",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lupine",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mocha Chocolate",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mocha Chocolate T1",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mocha Chocolate T1 POK",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mocha Silk",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mocha Silk POK",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Piano",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "POM (Lubed)",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "POM (Stock)",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Stock",
      "POM"
    ]
  },
  {
    "name": "POM Piano",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Stock",
      "POM"
    ]
  },
  {
    "name": "Rock HE",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sea Glass",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Shrimp",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Shrimp T1",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "T1 (Shrimp)",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Splash Brothers Speed",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sunflower T1",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "T1 Dark Amber",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "T1 Smoky",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "T1 (Teal)",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "White Lotus",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cream 01",
    "brand": "Emogogo",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Hybrid Black",
    "brand": "Emogogo",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Silver Grey No.1",
    "brand": "Emogogo",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aqua",
    "brand": "Epomaker",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Budgerigar",
    "brand": "Epomaker",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Creamy Jade",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Dawn Pink",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Flamingo",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jade Blossom",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nude Rosa",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Peace Lily",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Roseveil",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Zebra",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FOCUS Magnetic",
    "brand": "ESPTiger & Designer Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Curry",
    "brand": "Everfree",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Amber Orange",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aqua King",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bamboo Leaf",
    "brand": "Everglide",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Crystal Violet",
    "brand": "Everglide",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dark Jade Black",
    "brand": "Everglide",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Emerald Green",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Master HE",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Peacock Blue",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sakura Pink V2",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Siren HE",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Skyline V3 HE Magnetic",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sticky Rice V2 HE",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Wild Pansy V2",
    "brand": "Everglide",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WUKONG HE",
    "brand": "Everglide",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Marble White",
    "brand": "Feker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Marbly"
    ]
  },
  {
    "name": "Matcha PRO",
    "brand": "Feker",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "BOX",
    "brand": "FL.Esports",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alice",
    "brand": "G-Square",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "White Warrior V2",
    "brand": "G-Square",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "0\u00b0",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "8008 Ink",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Apollo Magnetic HE",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Baby Kangaroo",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Baby Kangaroo 2.0",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Baby Raccoon",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Baby Raccoon 2.0",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Beer",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black Ink V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Black Ink V2 Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue Bubblegum",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Black Ink V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box CJ",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Ink V2 Pink",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown All Black",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "CAP Anniversary",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cap Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cap Golden Brown V2",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cap Golden Yellow V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cap Milky Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cap Milky Yellow V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Chocolate",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "CJ",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CJ Blue",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CJ Dark Blue",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CJ (Dustproof)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CJ Light Blue (Lubed)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CJ Light Blue (Stock)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Clear (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Clear Top",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Clear Top Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Clear Top Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Clear Top Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Clear Top Clear",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Clear Top Green",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Clear Top Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Clear Top Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "CM",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cream Soda",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Creamy"
    ]
  },
  {
    "name": "Dualrail Lunar Probe",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EF Cedar",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EF Curry",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EF Grayish",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EF Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Everfree Dark One",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 Silver",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 White",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 2.0 Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 Silver",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 White",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G Pro 3.0 Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glory Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glory Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Green (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ink - Baltic Edition",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ink Blue V2",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ink Red V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Ink Silent Black V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Ink Yellow V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Irene",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Jupiter Banana",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jupiter Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jupiter Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-20 Dual-Rail Orange",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-20U Dual-Rail",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-27 Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-27 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-27 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-3 Milky Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3 Milky Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3 Milky Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3 Milky Yellow Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "KS-33 2.0 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-33 Chocolate 2.0",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-33 Low-Profile 2.0 Banana",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-33 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "KS-37 Dual-Rail Fox",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3X47 Milky Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3X47 Milky Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3X47 Milky Green",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3X47 Milky Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-3X47 Milky Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-9 Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "KS-9 Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "KS-9 Green",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "KS-9 Pro 2.0 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-9 Pro 2.0 Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-9 Pro 3.0 Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-9 Pro 3.0 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-9 Pro 3.0 Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KS-9 Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Lemon Seabreeze",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Longjing",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Longjing Tea",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Low Noise Brown 2.0",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Low Noise White 2.0",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Low-Profile 2.0 Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile 2.0 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile 2.0 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile 3.0 Blush",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile 3.0 Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile 3.0 Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile 3.0 Silver",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Lubed",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile Magnetic Jade",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile Magnetic Jade Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low-Profile Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Luciola",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lunar Probe",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Apollo",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Genty Semi-Silent HE",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Green Dragon",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Jade Air",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Jade HE",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Jade Max HE",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Jade Mini E",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Jade Mini POM",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc",
      "POM"
    ]
  },
  {
    "name": "Magnetic Jade Pro HE",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Jade Ruby",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Moonlight",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Orange 2.0",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magnetic Spark",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mars",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Melodic",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milk",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milkshake Silver",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milky Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Creamy"
    ]
  },
  {
    "name": "Milky Clear",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Green",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Red Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Creamy"
    ]
  },
  {
    "name": "Milky Top Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Top Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Milky Yellow Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Mini i",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mountain-Top",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "New North Pole V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "North Pole 2.0",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "North Pole 2.0 (Box Red)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "North Pole 2.0 (Yellow)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Oil King",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Oil King V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Orchid Magnetic HE",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Milky Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Red Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yellow Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Quinn",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Robin",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Root Beer Float",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Sage",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sea Salt Milkshake",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sea Salt Smoothie",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black (Silent)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown (Silent)",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red (Silent)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yellow (Silent)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SLAY (A)",
    "brand": "Gateron & Sillyworks",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SLAY (L)",
    "brand": "Gateron & Sillyworks",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SLAY (S)",
    "brand": "Gateron & Sillyworks",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Silver Pro",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Smoothie",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Smoothie Silver",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SolDarks",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Summertime V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SW Deepping",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SW Modern Gray",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Type A",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Type L",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Type S",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "UHMKnown",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Unicorn",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Weightlessness (Linear)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Weightlessness (Tactile)",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yellow (KS-9)",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yellow All Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Yellow Black/Milky",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Yellow Ink V2",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Zero Degree 0\u00b0",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aloe",
    "brand": "Gateron & NuPhy",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Cowberry",
    "brand": "Gateron & NuPhy",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Boba Black U4",
    "brand": "Gazzew",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Boba Black U4T",
    "brand": "Gazzew",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Thocky"
    ]
  },
  {
    "name": "Boba LT",
    "brand": "Gazzew",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Thocky"
    ]
  },
  {
    "name": "Boba Purple LT",
    "brand": "Gazzew",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Thocky"
    ]
  },
  {
    "name": "Boba U4",
    "brand": "Gazzew",
    "tags": [
      "Tactile",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Boba U4T",
    "brand": "Gazzew",
    "tags": [
      "Tactile",
      "Stock",
      "Thocky"
    ]
  },
  {
    "name": "Boba U4Tx",
    "brand": "Gazzew",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Thocky"
    ]
  },
  {
    "name": "Bobagum",
    "brand": "Gazzew",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HG Black",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HG Red",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HG White",
    "brand": "Geon",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HG Yellow",
    "brand": "Geon",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lucifer Magnetic HE",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raptor HE V2",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raptor MX",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raptor MX Extreme",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw HE",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw Zero",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Fox",
    "brand": "Glorious",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Fox HE",
    "brand": "Glorious",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lynx",
    "brand": "Glorious",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lynx HE",
    "brand": "Glorious",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mako",
    "brand": "Glorious",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mako Ultralight",
    "brand": "Glorious",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda HE",
    "brand": "Glorious",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda HE (Silent)",
    "brand": "Glorious",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda (Silent)",
    "brand": "Glorious",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raptor",
    "brand": "Glorious",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raptor HE",
    "brand": "Glorious",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Semi Silent",
    "brand": "Grid",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black Knight Magnetic",
    "brand": "GUGU",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Heartbeat",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Midnight",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MP (Linear)",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MP (Tactile)",
    "brand": "Haimu",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Navy Jade",
    "brand": "Haimu",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pearl Lemon",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sea Salt (Silent)",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SW MP",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Whisper",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "80Retros XMAS",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Amber",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Azure",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bad Sweetheart",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue Topaz",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Butter",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Canglan V2",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Canglan V3",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Caramel Pudding",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cloud",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cosmic Purple",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cream Latte",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Deep Navy",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Desert",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DuckDuck (Sunset Gleam)",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dune",
    "brand": "HMX",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Emo",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EVA",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FJ400 Film Series",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Frog",
    "brand": "HMX",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Game 1989 Classic",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Ginkgo",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Gravel",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Guava",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Gulf",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hades V2",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hibiscus",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Ice Cendol",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jammy",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jelly",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "K01",
    "brand": "HMX",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KD200 Film Series",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lotus",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lunar Stone",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Macchiato",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Martini",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Martini V2",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mist",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Moksae",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Monochrome",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Monochrome"
    ]
  },
  {
    "name": "Moonlit Bleu",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nap",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Noire",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pebble",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Perky",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pine Moon",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Pink Pig",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Poro",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sandstorm",
    "brand": "HMX",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SC Clack",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Clacky"
    ]
  },
  {
    "name": "Serene Green",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Snow Crash",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Cyberpunk"
    ]
  },
  {
    "name": "Sogurt",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sonja",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sonja HC",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SongYue",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sprite Zero",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Su Color R2 Blue",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Su Color R2 Pink",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Su Color R2 Purple",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Su Purple R2",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sugar Rush",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sunny V2",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sunset Gleam",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Swift",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Swift V2",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Taro Ball",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tequila",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "TT Red",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Twilight",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Vintage Citrus",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "XinHai",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yogurt",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yunying",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Acacia",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Budapest",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Caramel Latte",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Caramel Latte V2",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Grape Orange",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Iced Coffee",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Omega Magnetic HE",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Poplar Yellow",
    "brand": "Huano",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Populus Yellow",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Rose Latte",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "First Love",
    "brand": "Iconlabs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Purple Bunny V2",
    "brand": "Ikeyx",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Black Sesame",
    "brand": "Invokeys",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blueberry Chiffon",
    "brand": "Invokeys",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Daydreamer",
    "brand": "Invokeys",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hojicha Reserve",
    "brand": "Invokeys",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Matcha Reserve",
    "brand": "Invokeys",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nightshade",
    "brand": "Invokeys",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pea Flower",
    "brand": "Invokeys",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Purple Rice",
    "brand": "Invokeys",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red Bean",
    "brand": "Invokeys",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Moonstone",
    "brand": "IQUNIX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Moonstone (Silent)",
    "brand": "IQUNIX",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Moonstone Turbo",
    "brand": "IQUNIX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blueberry Mousse",
    "brand": "Jerrzi",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brownie",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Canneles",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Coral",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Frosty China",
    "brand": "Jerrzi",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glacier",
    "brand": "Jerrzi",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Honey Bean",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jade Pendant",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lotus V2",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Poseidon",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Rainbow",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Salt Ice",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Seashell",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Wind Rain",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yanjing",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ginger Hits Milk",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ginger Milk",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nylon Black",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Prism",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Taro",
    "brand": "JWICK",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ultimate Black",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black T1",
    "brand": "JWK",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black V2 Nylon",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Black V2 Nylon T1",
    "brand": "JWK",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "EV-01 R2",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "FFF",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jungle",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jwick Black",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jwick Full Nylon",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jwick Ginger Milk",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jwick Semi-Silent",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Jwick T1",
    "brand": "JWK",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Konpeitou",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mauve",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MW Commute",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nebula",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "OPBLACK R3",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "R2",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Seal",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Silent (62g)",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Silent (67g)",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SW Cocoblack",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Ultimate Blacks",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Linear (62g)",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Linear (67g)",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WOB",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "1350 Chocolate Pink",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Ambients (Nocturnal)",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Ambients (Twilight)",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "BCP",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue Mist",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blueberry",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Autumn",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Avocado",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Black",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Brown V2",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Burnt Orange",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Chinese Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Coco Pink",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Coco Pink V2",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Crackle Ice",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Cream",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Box Crystal Jade",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Crystal Royal",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Dark Yellow",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Deep Sea Hush Pro (Islet)",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Deep Sea Hush Pro (Whale)",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Fireflies",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Glazed Green",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Heavy Burnt Orange",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Heavy Dark Yellow",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Heavy Pale Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Hush V3",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Ice Cream Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Box Ice Sea Elves",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Jade",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Jellyfish",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Jellyfish Y",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Mute Jade",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Navy",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Noble Yellow",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Pale Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Peach Blossom Jasmine",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Pink",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Box Red Bean",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Red Pro",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Red V2",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Royal",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Silent Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Silent Pink",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Spring",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Summer",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Sun",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box V2 Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box V2 Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box V2 Tea",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box White",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Box White Owl",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box White Owl V2",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box White V2",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Box Winter",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Canary",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cardamom",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Choc Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Pink Pro",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Pro Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Robin",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Round Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Round Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Round Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Silver",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc Sunset",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 Black",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 Jade",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 Pink",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 Silver",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V2 Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V2 Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V2 Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V2 (Silent)",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Choc White",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Cocoa",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Copper",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "CP Pro",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Crystal Burgundy Pro",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Crystal Pearlescent Purple",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Extreme POM",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "Fried Egg",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Gold",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Hako Clear",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hako True",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hyper Myth Magnetic HE",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KT Grey",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Midnight Jade",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Midnight Pro",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX Black",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MX Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Platycodon Grandiflorum",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Polia",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Prestige Light V2",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Prestige (Silent)",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Prestige Voice",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Pro Burgundy",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pro Light Green",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pro Purple",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "RK x LTC White",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Silver",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Speed Bronze",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Speed Copper",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Speed Gold",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Speed Navy",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Speed Pink",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Speed Pro Burgundy",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Speed Pro Light Green",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Speed Pro Purple",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Star Magnetic Mini",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Sunset Choc",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Super Speed Bronze",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Super Speed Copper",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Super Speed Red",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Super Speed Silver V2",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EMOTOYS Little Daisy",
    "brand": "KBDFans",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Roller",
    "brand": "KBDFans",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bigwig",
    "brand": "Keebfront",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Doom (Linear)",
    "brand": "Keebfront",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Doom (Tactile)",
    "brand": "Keebfront",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Honeycomb",
    "brand": "Keebfront",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sinister",
    "brand": "Keebfront",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Tropical Waters",
    "brand": "Keebhut",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Wikuo Harmony",
    "brand": "Keebhut & Wikuo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "N2O (Laughing Gas)",
    "brand": "Keebs for All",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pistachio Gelato",
    "brand": "Keebs for All",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bushi",
    "brand": "Keebwerk",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Tacit V1",
    "brand": "Keebwerk",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tacit V2",
    "brand": "Keebwerk",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mountain King",
    "brand": "Keebz N Cables",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Blue Cheese V2",
    "brand": "KeyBay Tech",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Guns & Roses",
    "brand": "KeyBay Tech",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "W1 White Diamond OG",
    "brand": "KeyBay Tech",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Camo",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Banana",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Blue",
    "brand": "Keychron",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Brown",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Mint",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Mint (Tactile)",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Red",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Silver",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Yellow",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Low Profile Banana",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low Profile Brown",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low Profile Red",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Low Profile Red (Silent)",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Milk POM Banana",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "POM",
      "Creamy"
    ]
  },
  {
    "name": "Milk POM Brown",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "POM",
      "Creamy"
    ]
  },
  {
    "name": "Milk POM Red",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "POM",
      "Creamy"
    ]
  },
  {
    "name": "K Pro Brown (Silent)",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro Red (Silent)",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K Pro White (Silent)",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Super Banana",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Super Brown",
    "brand": "Keychron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Super Red",
    "brand": "Keychron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ashes R2",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Athena",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Azure Sky Blue",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "B1",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blush Tipsy Red",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Briny",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Butterfly",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cera",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cheesecake",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cyan",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Explosion",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Higanbana",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Higanbana V2",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Iced Latte",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Keylin",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Lila",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lila V2",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Little Ghost",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Matcha Pudding",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "Mirror Lake R2",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mirror Lake V2",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Oat",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Orange Boi",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pomkin",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "Rye",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sanglei",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Small Wish",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Soda",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Strawberry Bunny",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "This Switch Is Called",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "VC",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Y1",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Y1X",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Y2",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Y3",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Blue Cheese",
    "brand": "Keys in Cheese Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "JWK Carol (Tsavorite)",
    "brand": "KeysPensory",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Emerald",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Flick",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jacaranda",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Matcha Latte",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pink Rose",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sapphire",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Strawberry Jello",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Taro Cream Milk",
    "brand": "KiiBOOM",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Taro Cream Milk V2",
    "brand": "KiiBOOM",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Topaz",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Avocado",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Capybara",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Gecko",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hippo",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Husky",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Moon V2",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Penguin V2",
    "brand": "Kinetic Labs",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Salmon",
    "brand": "Kinetic Labs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Snow HE",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Black Jacket",
    "brand": "KNC Keys",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Green Jacket 1.5 (Linear)",
    "brand": "KNC Keys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Green Jacket 1.5 (Tactile)",
    "brand": "KNC Keys",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Sunset",
    "brand": "Kono",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "S1 Peaches",
    "brand": "Ktech",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Ash Grey",
    "brand": "KTT",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Baby Pink",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bear",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bluecheese",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cabbage Tofu",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Cabbage Tofu V2",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Carpinteria",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cream Yellow",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Darling",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Grapefruit",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hyacinth",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Kang Ash Gray",
    "brand": "KTT",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Kang White",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Kang White V3",
    "brand": "KTT",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Switch Pads",
    "brand": "LeleLab",
    "tags": []
  },
  {
    "name": "Ambients",
    "brand": "Lowprokb.ca",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Redux",
    "brand": "Melody",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "KCT-2",
    "brand": "Mitsumi",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Anthracite",
    "brand": "Mode",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Obscura",
    "brand": "Mode",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Tomorrow",
    "brand": "Mode",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "MOD-H (Linear)",
    "brand": "MOD Switch",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "MOD-H (Tactile)",
    "brand": "MOD Switch",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "MOD-L (Linear)",
    "brand": "MOD Switch",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "MOD-L (Tactile)",
    "brand": "MOD Switch",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "MOD-M (Linear)",
    "brand": "MOD Switch",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "MOD-M (Tactile)",
    "brand": "MOD Switch",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Classic Blue",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Cream",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Stock",
      "Creamy"
    ]
  },
  {
    "name": "Cream Arc",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Stock",
      "Creamy"
    ]
  },
  {
    "name": "Cream BOX Pro",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Stock",
      "Creamy"
    ]
  },
  {
    "name": "Cream Launch Edition",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Stock",
      "Creamy"
    ]
  },
  {
    "name": "Cream (Tactile)",
    "brand": "NovelKeys",
    "tags": [
      "Tactile",
      "Stock",
      "Creamy"
    ]
  },
  {
    "name": "Dream",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "NK Dry Series Yellow",
    "brand": "Novelkeys",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NK_ Sherbet",
    "brand": "NovelKeys",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Nolive",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Silk Awaken",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Silk TFUE",
    "brand": "NovelKeys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "The Big Switch (Burnt Orange)",
    "brand": "NovelKeys",
    "tags": [
      "Tactile"
    ]
  },
  {
    "name": "The Big Switch (Dark Yellow)",
    "brand": "NovelKeys",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "The Big Switch (Pale Blue)",
    "brand": "NovelKeys",
    "tags": [
      "Clicky"
    ]
  },
  {
    "name": "Lemon",
    "brand": "NuPhy",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda Max",
    "brand": "NuPhy",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Panda nano",
    "brand": "NuPhy",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Polaris",
    "brand": "NuPhy",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Raspberry",
    "brand": "NuPhy",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Rose Glacier",
    "brand": "NuPhy",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Pro V2",
    "brand": "Opblack",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "MOD (Linear)",
    "brand": "Originative Co.",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "MOD (Tactile)",
    "brand": "Originative Co.",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Nemui",
    "brand": "Osume",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Night Market",
    "brand": "Osume",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Winterglow",
    "brand": "Osume",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Feather",
    "brand": "Outemu",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "London Fog",
    "brand": "Owlab",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ti HE",
    "brand": "Owlab",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Titanium"
    ]
  },
  {
    "name": "Misu",
    "brand": "pkkeys",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Alpaca",
    "brand": "Prime Keyboards",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cobalt POM",
    "brand": "Prime Keyboards",
    "tags": [
      "Linear",
      "Stock",
      "POM"
    ]
  },
  {
    "name": "DUCK",
    "brand": "RAMA WORKS",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FROG",
    "brand": "RAMA WORKS",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Green Gen-3",
    "brand": "Razer",
    "tags": [
      "Clicky",
      "Lubed",
      "Per-Key RGB",
      "Gamer"
    ]
  },
  {
    "name": "Orange Gen-3",
    "brand": "Razer",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Gamer"
    ]
  },
  {
    "name": "Yellow Gen-3",
    "brand": "Razer",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Gamer"
    ]
  },
  {
    "name": "Ultraglide Cherry MX Black",
    "brand": "RNDKBD",
    "tags": [
      "Linear",
      "Lubed",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Whipped Kailh Creams",
    "brand": "RNDKBD",
    "tags": [
      "Linear",
      "Lubed",
      "Frankenswitch",
      "Creamy"
    ]
  },
  {
    "name": "RK Blue",
    "brand": "Royal Kludge",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "RK Brown",
    "brand": "Royal Kludge",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "RK Red",
    "brand": "Royal Kludge",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Ghost Dragon",
    "brand": "SW & CS",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Deepping",
    "brand": "SW & Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MP",
    "brand": "SW & Haimu",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Peony HE Magnetic",
    "brand": "Swagkeys & SWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glacier & Chocolate",
    "brand": "SKYLOONG",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glacier Silent CuCl2",
    "brand": "Skyloong",
    "tags": [
      "Linear",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glacier Silent Lilac",
    "brand": "Skyloong",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Glacier Silent Rose",
    "brand": "Skyloong",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SOTC",
    "brand": "SOTC",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Meteor White",
    "brand": "SP-Star",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "OptiPoint",
    "brand": "SteelSeries",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "Bluish White",
    "brand": "TTC",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Flaming Purple",
    "brand": "TTC",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "Flaming Red",
    "brand": "TTC",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "Frozen Silent V2",
    "brand": "TTC",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Giant Heart",
    "brand": "TTC",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "Gold Pink",
    "brand": "TTC",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Neptune",
    "brand": "TTC",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "Bluish (Silent)",
    "brand": "TTC",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Venus",
    "brand": "TTC",
    "tags": [
      "Linear"
    ]
  },
  {
    "name": "Alexotos Granite",
    "brand": "TYPEPLUS",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "NovelKeys Classic Blue",
    "brand": "TYPEPLUS",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Diamond",
    "brand": "Tecsee",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Ice Candy (Nylon Stem)",
    "brand": "Tecsee",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Unity",
    "brand": "Thocc Exchange",
    "tags": [
      "Tactile"
    ]
  },
  {
    "name": "Graphite Gold",
    "brand": "Thocc Supply",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "White Jade",
    "brand": "Thocc Supply",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Daisy L",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Daisy",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Iris",
    "brand": "Varmilo",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Ivy",
    "brand": "Varmilo",
    "tags": [
      "Clicky",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Jasmine",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Moxa",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Rose",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Sakura",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Daisy (Silent)",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "EC V2 Violet",
    "brand": "Varmilo",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Iris L",
    "brand": "Varmilo",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Ivy L",
    "brand": "Varmilo",
    "tags": [
      "Clicky",
      "Lubed"
    ]
  },
  {
    "name": "Jasmine L",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Rose L",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sakura L",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Daisy L (Silent)",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Jasmine L (Silent)",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Rose L (Silent)",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Sakura L (Silent)",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Violet L (Silent)",
    "brand": "Varmilo",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Varmilo Switches Set",
    "brand": "Varmilo",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Violet L",
    "brand": "Varmilo",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Harmony",
    "brand": "Wikuo",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Rainy 75 Cocoa",
    "brand": "WOBKEY",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lekker L60",
    "brand": "Wooting",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lekker Linear45",
    "brand": "Wooting",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Aurora",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS BigLucky (Clicky)",
    "brand": "Wuque Studio",
    "tags": [
      "Clicky",
      "Lubed"
    ]
  },
  {
    "name": "WS BigLucky (Linear)",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "WS BigLucky (Tactile)",
    "brand": "Wuque Studio",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "WS Brown",
    "brand": "Wuque Studio",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Dash HE",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Flux HE Magnetic",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Heavy Tactile",
    "brand": "Wuque Studio",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Jade",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Light Tactile",
    "brand": "Wuque Studio",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Morandi",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS POM+",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "POM"
    ]
  },
  {
    "name": "WS Quartz",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Red",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Silent",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Standard",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Stellar (Bluerose)",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Stellar (Nightfall)",
    "brand": "Wuque Studio",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WS Yellow",
    "brand": "Wuque Studio",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mechanical Blue",
    "brand": "X-Bows",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mechanical Brown",
    "brand": "X-Bows",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mechanical Red",
    "brand": "X-Bows",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Optical Blue",
    "brand": "X-Bows",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Optical Brown",
    "brand": "X-Bows",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Optical Red",
    "brand": "X-Bows",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Optical Silver",
    "brand": "X-Bows",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Optical Yellow",
    "brand": "X-Bows",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Full POK Mocha",
    "brand": "Yushakobo.jp",
    "tags": [
      "Tactile",
      "Lubed",
      "POM"
    ]
  },
  {
    "name": "Gateron Green Apple",
    "brand": "Yushakobo.jp",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Magnetic Jade Pro",
    "brand": "Yushakobo.jp",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aqua Zilent V2",
    "brand": "Zeal",
    "tags": [
      "Tactile",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Clickiez",
    "brand": "Zeal",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Healio V2",
    "brand": "Zeal",
    "tags": [
      "Linear",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Pearlio",
    "brand": "Zeal",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Ros\u00e9lio",
    "brand": "Zeal",
    "tags": [
      "Linear",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Sakurio",
    "brand": "Zeal",
    "tags": [
      "Linear",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Tealio V2",
    "brand": "Zeal",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Turquoise Tealio",
    "brand": "Zeal",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Zealio V1 Redux",
    "brand": "Zeal",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Zealio V2",
    "brand": "Zeal",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Zilent V2",
    "brand": "Zeal",
    "tags": [
      "Tactile",
      "Silent",
      "Stock"
    ]
  },
  {
    "name": "Matcha Latte V2",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Naevies EC",
    "brand": "Tecsee",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Blue Sky",
    "brand": "Aflion",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pro World (Clicky)",
    "brand": "Alps",
    "tags": [
      "Clicky",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Pro World (Clicky)",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Pro World (Linear)",
    "brand": "Alps",
    "tags": [
      "Linear",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Pro World (Linear)",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Marshmallow",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Caramel Chocolate",
    "brand": "Kinetic Labs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Amethyst",
    "brand": "Ashkeebs",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Auralite",
    "brand": "Ashkeebs",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Honeydew",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Strawberry Cheesecake",
    "brand": "Basekeys",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Strawberry Cheesecake",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cheddar",
    "brand": "SWK",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Jieum V2",
    "brand": "SWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Peony HE",
    "brand": "SWK",
    "tags": [
      "Linear",
      "Lubed",
      "Hall Effect"
    ]
  },
  {
    "name": "Melody Redux",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Melody Redux",
    "brand": "BSUN",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda",
    "brand": "Glorious",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sakura",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sakura",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Silent",
      "Lubed"
    ]
  },
  {
    "name": "Sakura",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tropical Waters V3",
    "brand": "BSUN",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "BBN",
    "brand": "Tecsee",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "BBN",
    "brand": "Tecsee",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Alpaca V2",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Fruit Smoothie",
    "brand": "C3Equalz",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue Macaw",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cerulean",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Dark Amber T1",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red Velvet",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red Velvet",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cupid",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Black",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Black",
    "brand": "Greetech",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "Hybrid",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Black",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Black",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue",
    "brand": "Cherry",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Blue",
    "brand": "CIDOO",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue",
    "brand": "Greetech",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue",
    "brand": "Jerrzi",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blue",
    "brand": "Outemu",
    "tags": [
      "Clicky",
      "Stock"
    ]
  },
  {
    "name": "Brown",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Brown",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown",
    "brand": "Greetech",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown",
    "brand": "Jerrzi",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brown",
    "brand": "Outemu",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Clear",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Clear",
    "brand": "Geon",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Green",
    "brand": "Cherry",
    "tags": [
      "Clicky",
      "Stock",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Green",
    "brand": "Gateron",
    "tags": [
      "Clicky",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Orange",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Orange",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Purple",
    "brand": "Cherry",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Purple",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Red",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red",
    "brand": "Greetech",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red",
    "brand": "Jerrzi",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Red",
    "brand": "Outemu",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Speed Silver",
    "brand": "Cherry",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Speed Silver",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock"
    ]
  },
  {
    "name": "Mint",
    "brand": "CIDOO",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mint",
    "brand": "NuPhy",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HP",
    "brand": "Click Inc",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Birthday Cake",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blueberry Swirl",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cookies n' Cream",
    "brand": "Dangkeebs",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Mamba",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Melon Milk",
    "brand": "Dangkeebs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "QK01",
    "brand": "Grain Gold",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Creamy Yellow",
    "brand": "Durock",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB",
      "Creamy"
    ]
  },
  {
    "name": "Creamy Yellow",
    "brand": "Outemu",
    "tags": [
      "Linear",
      "Lubed",
      "Creamy"
    ]
  },
  {
    "name": "EV-01",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lavender",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lilac",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lilac",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Splash Brothers",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sunflower",
    "brand": "Durock",
    "tags": [
      "Tactile",
      "Stock",
      "POM"
    ]
  },
  {
    "name": "Sunflower",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "T1",
    "brand": "JWK",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Linear",
    "brand": "Emogogo",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Linear",
    "brand": "Honeycomb",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Linear",
    "brand": "HyperX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Linear",
    "brand": "Korbs",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tactile",
    "brand": "Emogogo",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tactile",
    "brand": "HyperX",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Joker",
    "brand": "Emogogo",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Joker",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "X",
    "brand": "Emogogo",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "X",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Sea Salt",
    "brand": "Epomaker",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sea Salt",
    "brand": "Haimu",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Wisteria",
    "brand": "Epomaker",
    "tags": [
      "Tactile",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Wisteria",
    "brand": "Gateron & NuPhy",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Grayish",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yellow",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Yellow",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Yellow",
    "brand": "JWICK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aliaz",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Silent",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Azure Dragon V4",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Azure Dragon V4",
    "brand": "NuPhy & OUTVA",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Green Apple",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Green Apple",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mochi",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Raw",
    "brand": "Gateron",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Raw",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Type R",
    "brand": "Gateron",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Moss",
    "brand": "Gateron & NuPhy",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Moss",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HG Clear",
    "brand": "Geon",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HG Clear",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "H1",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mulberry",
    "brand": "Haimu",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mulberry",
    "brand": "Haimu",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Turtle",
    "brand": "Haimu",
    "tags": [
      "Tactile",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Catmint",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Latte",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Purple Dawn",
    "brand": "HMX",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Purple Dawn",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Violet",
    "brand": "HMX",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Violet",
    "brand": "Jerrzi",
    "tags": [
      "Tactile",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Elf",
    "brand": "Huano",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Elf",
    "brand": "IDOBAO",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Holy Panda",
    "brand": "Invyr",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Ice White",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Stock",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alpaca (Silent)",
    "brand": "JWK",
    "tags": [
      "Linear",
      "Silent",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Choc V1 Brown",
    "brand": "Kailh",
    "tags": [
      "Tactile",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 Pro Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 Red",
    "brand": "Kailh",
    "tags": [
      "Linear",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choc V1 White",
    "brand": "Kailh",
    "tags": [
      "Clicky",
      "Stock",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Matcha",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Matcha",
    "brand": "Osume",
    "tags": [
      "Tactile",
      "Lubed"
    ]
  },
  {
    "name": "Uni",
    "brand": "Keygeek",
    "tags": [
      "Linear",
      "Lubed"
    ]
  },
  {
    "name": "Crystal",
    "brand": "KiiBOOM",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Crystal",
    "brand": "Zeal",
    "tags": [
      "Tactile",
      "Stock"
    ]
  },
  {
    "name": "Neon",
    "brand": "SWK",
    "tags": [
      "Linear",
      "Lubed",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Matcha Latte V2",
    "brand": "Huano",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Naevies EC",
    "brand": "Tecsee",
    "tags": ["Tactile", "Stock"]
  },
  {
    "name": "Blue Sky",
    "brand": "Aflion",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Pro World (Clicky)",
    "brand": "Alps",
    "tags": ["Clicky", "Stock", "Retro / Vintage"]
  },
  {
    "name": "Pro World (Clicky)",
    "brand": "Kailh",
    "tags": ["Clicky", "Stock"]
  },
  {
    "name": "Pro World (Linear)",
    "brand": "Alps",
    "tags": ["Linear", "Stock", "Retro / Vintage"]
  },
  {
    "name": "Pro World (Linear)",
    "brand": "Kailh",
    "tags": ["Linear", "Stock"]
  },
  {
    "name": "Marshmallow",
    "brand": "JWK",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Caramel Chocolate",
    "brand": "Kinetic Labs",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Amethyst",
    "brand": "Ashkeebs",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Auralite",
    "brand": "Ashkeebs",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Honeydew",
    "brand": "Dangkeebs",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Strawberry Cheesecake",
    "brand": "BSUN",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Cheddar",
    "brand": "SWK",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Jieum V2",
    "brand": "SWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Peony HE",
    "brand": "SWK",
    "tags": ["Linear", "Lubed", "Hall Effect"]
  },
  {
    "name": "Melody Redux (Linear)",
    "brand": "BSUN",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Melody Redux (Tactile)",
    "brand": "BSUN",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Panda",
    "brand": "BSUN",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Panda",
    "brand": "Glorious",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Sakura",
    "brand": "BSUN",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Sakura",
    "brand": "HMX",
    "tags": ["Linear", "Silent", "Lubed"]
  },
  {
    "name": "Sakura",
    "brand": "Huano",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Tropical Waters V3",
    "brand": "BSUN",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "BBN (Tactile)",
    "brand": "Tecsee",
    "tags": ["Tactile", "Stock"]
  },
  {
    "name": "BBN (Linear)",
    "brand": "Tecsee",
    "tags": ["Linear", "Stock"]
  },
  {
    "name": "Alpaca V2",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Fruit Smoothie",
    "brand": "C3Equalz",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Blue Macaw",
    "brand": "Durock",
    "tags": ["Tactile", "Silent", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Cerulean",
    "brand": "Durock",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Dark Amber T1",
    "brand": "Durock",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Red Velvet (Linear)",
    "brand": "Dangkeebs",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Red Velvet (Tactile)",
    "brand": "Dangkeebs",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Cupid",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "Cherry",
    "tags": ["Linear", "Stock", "Retro / Vintage"]
  },
  {
    "name": "Black",
    "brand": "Durock",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "Gateron",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "Geon",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Black",
    "brand": "Greetech",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "Haimu",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "Hybrid",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Black",
    "brand": "JWICK",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Black",
    "brand": "Kailh",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Blue",
    "brand": "Cherry",
    "tags": ["Clicky", "Stock", "Per-Key RGB", "Retro / Vintage"]
  },
  {
    "name": "Blue",
    "brand": "CIDOO",
    "tags": ["Linear", "Silent", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Blue",
    "brand": "Gateron",
    "tags": ["Clicky", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Blue",
    "brand": "Greetech",
    "tags": ["Clicky", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Blue",
    "brand": "Jerrzi",
    "tags": ["Clicky", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Blue",
    "brand": "Kailh",
    "tags": ["Clicky", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Blue",
    "brand": "Outemu",
    "tags": ["Clicky", "Stock"]
  },
  {
    "name": "Brown",
    "brand": "Cherry",
    "tags": ["Tactile", "Stock", "Retro / Vintage"]
  },
  {
    "name": "Brown",
    "brand": "Gateron",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Brown",
    "brand": "Greetech",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Brown",
    "brand": "Jerrzi",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Brown",
    "brand": "Kailh",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Brown",
    "brand": "Outemu",
    "tags": ["Tactile", "Stock"]
  },
  {
    "name": "Clear",
    "brand": "Cherry",
    "tags": ["Tactile", "Stock", "Per-Key RGB", "Retro / Vintage"]
  },
  {
    "name": "Clear",
    "brand": "Geon",
    "tags": ["Tactile", "Stock"]
  },
  {
    "name": "Green",
    "brand": "Cherry",
    "tags": ["Clicky", "Stock", "Retro / Vintage"]
  },
  {
    "name": "Green",
    "brand": "Gateron",
    "tags": ["Clicky", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Orange",
    "brand": "Cherry",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Orange",
    "brand": "Jerrzi",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Purple",
    "brand": "Cherry",
    "tags": ["Tactile", "Lubed"]
  },
  {
    "name": "Purple",
    "brand": "Gateron",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Red",
    "brand": "Cherry",
    "tags": ["Linear", "Stock", "Per-Key RGB", "Retro / Vintage"]
  },
  {
    "name": "Red",
    "brand": "Gateron",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Red",
    "brand": "Greetech",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Red",
    "brand": "Jerrzi",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Red",
    "brand": "JWICK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Red",
    "brand": "Outemu",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Speed Silver",
    "brand": "Cherry",
    "tags": ["Linear", "Stock", "Per-Key RGB", "Retro / Vintage"]
  },
  {
    "name": "Speed Silver",
    "brand": "Kailh",
    "tags": ["Linear", "Stock"]
  },
  {
    "name": "Mint",
    "brand": "CIDOO",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Mint",
    "brand": "NuPhy",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "HP",
    "brand": "Click Inc",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Birthday Cake",
    "brand": "Dangkeebs",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Blueberry Swirl",
    "brand": "Dangkeebs",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Cookies n' Cream",
    "brand": "Dangkeebs",
    "tags": ["Tactile", "Lubed", "Per-Key RGB", "Creamy"]
  },
  {
    "name": "Mamba",
    "brand": "Durock",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Melon Milk",
    "brand": "Dangkeebs",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "QK01",
    "brand": "Grain Gold",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Creamy Yellow",
    "brand": "Durock",
    "tags": ["Linear", "Lubed", "Per-Key RGB", "Creamy"]
  },
  {
    "name": "Creamy Yellow",
    "brand": "Outemu",
    "tags": ["Linear", "Lubed", "Creamy"]
  },
  {
    "name": "EV-01",
    "brand": "JWK",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Lavender",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Lilac",
    "brand": "Durock",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Lilac",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Splash Brothers",
    "brand": "JWICK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Sunflower",
    "brand": "Durock",
    "tags": ["Tactile", "Stock", "POM"]
  },
  {
    "name": "Sunflower",
    "brand": "Keygeek",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "T1",
    "brand": "JWK",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Linear",
    "brand": "Emogogo",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Linear",
    "brand": "Honeycomb",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Linear",
    "brand": "HyperX",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Linear",
    "brand": "Korbs",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Tactile",
    "brand": "Emogogo",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Tactile",
    "brand": "HyperX",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Joker",
    "brand": "Emogogo",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Joker",
    "brand": "HMX",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "X",
    "brand": "Emogogo",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "X",
    "brand": "Gateron",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Sea Salt",
    "brand": "Epomaker",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Sea Salt",
    "brand": "Haimu",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Wisteria",
    "brand": "Epomaker",
    "tags": ["Tactile", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Wisteria",
    "brand": "Gateron & NuPhy",
    "tags": ["Tactile", "Lubed", "Per-Key RGB", "Low Profile / Choc"]
  },
  {
    "name": "Grayish",
    "brand": "Gateron",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Yellow",
    "brand": "Gateron",
    "tags": ["Linear", "Silent", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Yellow",
    "brand": "Geon",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Yellow",
    "brand": "JWICK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Aliaz",
    "brand": "Gateron",
    "tags": ["Tactile", "Silent", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Azure Dragon V4",
    "brand": "Gateron",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Azure Dragon V4",
    "brand": "NuPhy & OUTVA",
    "tags": ["Tactile", "Lubed"]
  },
  {
    "name": "Green Apple",
    "brand": "Gateron",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Green Apple",
    "brand": "HMX",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Mochi",
    "brand": "Gateron",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Raw",
    "brand": "Gateron",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Raw",
    "brand": "Haimu",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Raw",
    "brand": "Huano",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Raw",
    "brand": "Keygeek",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Type R",
    "brand": "Gateron",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Moss",
    "brand": "Gateron & NuPhy",
    "tags": ["Tactile", "Lubed", "Per-Key RGB", "Low Profile / Choc"]
  },
  {
    "name": "Moss",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "HG Clear",
    "brand": "Geon",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "HG Clear",
    "brand": "Haimu",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "H1",
    "brand": "JWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Mulberry (Tactile)",
    "brand": "Haimu",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Mulberry (Linear)",
    "brand": "Haimu",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Turtle",
    "brand": "Haimu",
    "tags": ["Tactile", "Silent", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Catmint",
    "brand": "HMX",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Latte",
    "brand": "HMX",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Purple Dawn",
    "brand": "HMX",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Purple Dawn",
    "brand": "Keygeek",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Violet",
    "brand": "HMX",
    "tags": ["Tactile", "Lubed"]
  },
  {
    "name": "Violet",
    "brand": "Jerrzi",
    "tags": ["Tactile", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Elf",
    "brand": "Huano",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Elf",
    "brand": "IDOBAO",
    "tags": ["Linear", "Silent", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Holy Panda",
    "brand": "Invyr",
    "tags": ["Tactile", "Stock"]
  },
  {
    "name": "Ice White",
    "brand": "JWK",
    "tags": ["Linear", "Stock", "Per-Key RGB"]
  },
  {
    "name": "Alpaca (Silent)",
    "brand": "JWK",
    "tags": ["Linear", "Silent", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Choc V1 Brown",
    "brand": "Kailh",
    "tags": ["Tactile", "Stock", "Low Profile / Choc"]
  },
  {
    "name": "Choc V1 Pro Red",
    "brand": "Kailh",
    "tags": ["Linear", "Stock", "Low Profile / Choc"]
  },
  {
    "name": "Choc V1 Red",
    "brand": "Kailh",
    "tags": ["Linear", "Stock", "Low Profile / Choc"]
  },
  {
    "name": "Choc V1 White",
    "brand": "Kailh",
    "tags": ["Clicky", "Stock", "Low Profile / Choc"]
  },
  {
    "name": "Matcha",
    "brand": "Keygeek",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Matcha",
    "brand": "Osume",
    "tags": ["Tactile", "Lubed"]
  },
  {
    "name": "Uni",
    "brand": "Keygeek",
    "tags": ["Linear", "Lubed"]
  },
  {
    "name": "Crystal",
    "brand": "KiiBOOM",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  },
  {
    "name": "Crystal",
    "brand": "Zeal",
    "tags": ["Tactile", "Stock"]
  },
  {
    "name": "Neon",
    "brand": "SWK",
    "tags": ["Linear", "Lubed", "Per-Key RGB"]
  }
];

async function seedSwitches() {
  console.log('🌱 Seeding switches...');

  for (const switchData of switchesData) {
    await prisma.switches.upsert({
      where: { 
        name_brand: {
          name: switchData.name,
          brand: switchData.brand
        }
      },
      update: {},
      create: switchData,
    });
  }

  console.log(`✅ Successfully seeded ${switchesData.length} switches`);
}

async function main() {
  try {
    await seedSwitches();
  } catch (error) {
    console.error('❌ Error seeding switches:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedSwitches };
