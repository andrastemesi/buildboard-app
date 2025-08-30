import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const keycapsData = [
  {
    "name": "Novelty DCS Profile",
    "brand": "1upKeyboards",
    "tags": [
      "Artisan",
      "ABS",
      "Doubleshot"
    ]
  },
  {
    "name": "Novelty SA Profile",
    "brand": "1upKeyboards",
    "tags": [
      "Artisan",
      "SA Profile",
      "ABS",
      "Doubleshot"
    ]
  },
  {
    "name": "POM Jelly",
    "brand": "1upKeyboards",
    "tags": [
      "POM",
      "Blanks",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "POM Slate",
    "brand": "1upKeyboards",
    "tags": [
      "POM",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "POM White",
    "brand": "1upKeyboards",
    "tags": [
      "POM",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "GAME 1989 GSA Profile",
    "brand": "80Retros",
    "tags": [
      "ABS",
      "Retro / Vintage",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Bread Bear",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Christmas Theme",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cow Farm",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Forest Christmas",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Garden",
    "brand": "ACGAM",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Halloween Horror Nights",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Jello Translucent",
    "brand": "ACGAM",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Jelly Rainbow",
    "brand": "ACGAM",
    "tags": [
      "POM",
      "Blanks",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Kitty",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maid Kitty",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Coco Cat",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Happy Doggy MAO",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Magic Rabbit",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Meow Squad MAO",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Raccoon Dynasty MAO",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Sweet Dream Bear",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Chocolate Berry",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Piggy",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Rome SA",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "Shimmer",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Simple White",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Starry Night",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Witch's Feast",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "XVX Topographic",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Monochrome"
    ]
  },
  {
    "name": "Yellow Summer",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Gradient",
    "brand": "AJAZZ",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Peach Kitty",
    "brand": "AJAZZ",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "8th Anniversary Titanium",
    "brand": "Akko",
    "tags": [
      "Titanium",
      "Artisan"
    ]
  },
  {
    "name": "9009 Retro",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "ASA 155",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "ASA Clear",
    "brand": "Akko",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "ASA Black and Pink (Hiragana)",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Hiragana"
    ]
  },
  {
    "name": "ASA Black and Silver",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "ASA Blue on White",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ASA Macaw",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ASA Shine-Through",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Black & Bronze",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Black & Cyan",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black & Gold (Hiragana)",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome",
      "Hiragana"
    ]
  },
  {
    "name": "Black & Pink",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black & Pink The Dancer",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black & Rose",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black & Silver",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Black on White SAL",
    "brand": "Akko",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Black & Gold SAL",
    "brand": "Akko",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Blue on White",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bred",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bun Wonderland",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bun Wonderland MOG Profile",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bunny Apple",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Capybara",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Capybara Pudding",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through"
    ]
  },
  {
    "name": "Cherry Profile 9009 Retro",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Chicago Theme",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Christmas Fantasy",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dracula Castle",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "EVA-01 Themed",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Fat Rolling Series MOG",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Good Luck Charm",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Good Luck Charm MOG Profile",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Kitty Paws",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Kuromi",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lucky Tangerine",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Macaw",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Magic Lop Bunny MOG Profile",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Magic Lop Bunny",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Matcha Red Bean",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Neon",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Ocean-Star SAL",
    "brand": "Akko",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OtterHustle",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Periwinkle Very Peri",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Piggy Party",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Piggy Party MOG Profile",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Phantom",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Poco Family",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Raccoon MAO",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Rainbow Candy",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Rock, Paper, Scissors and Praise",
    "brand": "Akko",
    "tags": [
      "Artisan"
    ]
  },
  {
    "name": "Saint Seiya",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Shinethrough",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Siamese Cat",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SpongeBob",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Steamed Buns",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "The King's Avatar",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Watermelon",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wave",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "White on Black SAL",
    "brand": "Akko",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "World Tour London",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "World Tour Tokyo",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana"
    ]
  },
  {
    "name": "World Tour Tokyo R2 Multi-Language SE",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana",
      "Cyrillic"
    ]
  },
  {
    "name": "World Tour-Beijing",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Zoo Artisan (9 Animals)",
    "brand": "Akko",
    "tags": [
      "Artisan",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Auspicious Snow",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Criterion",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "JXM",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "K.O.II EP-133 Braun Style",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "K.O.II EP-133",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Low Tea PBT Dyesub",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MAXKEY Miami Night",
    "brand": "AlohaKB",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Road Trip",
    "brand": "AlohaKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Aluminum 1U RBT",
    "brand": "American Haptics",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "Aluminum RBT Alpha/Numeric",
    "brand": "American Haptics",
    "tags": [
      "Aluminum"
    ]
  },
  {
    "name": "Aluminum RBT Modifier",
    "brand": "American Haptics",
    "tags": [
      "Aluminum"
    ]
  },
  {
    "name": "Brass RBT 1U",
    "brand": "American Haptics",
    "tags": [
      "Brass",
      "Artisan"
    ]
  },
  {
    "name": "Brass RBT Alpha/Numeric",
    "brand": "American Haptics",
    "tags": [
      "Brass"
    ]
  },
  {
    "name": "Brass RBT Modifier",
    "brand": "American Haptics",
    "tags": [
      "Brass"
    ]
  },
  {
    "name": "KAT Monochrome",
    "brand": "ApexKeyboards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Monochrome"
    ]
  },
  {
    "name": "SA Jadeite Novelties",
    "brand": "ApexKeyboards",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Artisan"
    ]
  },
  {
    "name": "x Bob Ross Panoramic Scenic",
    "brand": "Apos",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Linus Tech Tips",
    "brand": "Apos",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Moth & Flame",
    "brand": "Apos",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Classic Blue PBT Dye Sub",
    "brand": "ArmorSuit",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Classic Purple PBT Dye Sub",
    "brand": "ArmorSuit",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dissipate PBT Dye Sub",
    "brand": "ArmorSuit",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dye-Sub PBT",
    "brand": "Asus ROG",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer"
    ]
  },
  {
    "name": "Gaming",
    "brand": "Asus ROG",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "Gamer"
    ]
  },
  {
    "name": "PBT Doubleshot for ROG RX Switches",
    "brand": "Asus ROG",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Gamer"
    ]
  },
  {
    "name": "Metal - Moon Landing",
    "brand": "Awekeys",
    "tags": [
      "Aluminum",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Viking Antiquities",
    "brand": "Awekeys",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "Charybdis MDA",
    "brand": "Bastard Keyboards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "DCS BOWL BLANKS",
    "brand": "Bowl Keyboards",
    "tags": [
      "ABS",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "9009 Dark",
    "brand": "CannonCaps",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Altair & Altair-X",
    "brand": "CannonCaps",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Big Blue",
    "brand": "CannonCaps",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "CXA Lara",
    "brand": "CannonCaps",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Earl Grey Lavender",
    "brand": "CannonCaps",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBS Black on White",
    "brand": "CannonKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "PBT Glitch",
    "brand": "CannonKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Vintage Bar",
    "brand": "CAPXXX",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "10K Artisan",
    "brand": "Captain Sterling",
    "tags": [
      "Artisan"
    ]
  },
  {
    "name": "Fullset V2 Ceramic",
    "brand": "Cerakey",
    "tags": [
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Green Crazed V2",
    "brand": "Cerakey",
    "tags": [
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "V2 Ceramic",
    "brand": "Cerakey",
    "tags": [
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dark Covenant",
    "brand": "Chaosera",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "1990 Retro",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "80Retros GAME 1989 Allin",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "A Rabbit Reaching The Stars",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bad Sweetheart",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BINYEAE Mojo60",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BINYEAE SA Ball Cap Elf",
    "brand": "Cherry",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Carbon Vibe",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Childhood Fantasy",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Classic Piano",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Cloud Snow",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Color",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Color Profile",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Creative Universe Graffiti Party",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cyber Ruins",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Golden Casino",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hogwarts Christmas Eve",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Iceberg",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Jade",
    "brand": "Cherry",
    "tags": [
      "Polycarbonate",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "LEOBOG Color Frosted",
    "brand": "Cherry",
    "tags": [
      "Polycarbonate",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "LOERENT Deerwood Whisper",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "LOERENT Embrace The Moon",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "LOERENT Macaron Dancer",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "LOERENT Santorini's Cat",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Starry Night",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mio Yogurt Peach Flavor",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Modern Blue",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "NINEGO",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Neon Night",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "OEM Profile Personalized",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile"
    ]
  },
  {
    "name": "PIWIJOY Chocolate Cake",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PIWIJOY In Winter",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PIWIJOY Summer Dessert",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Player",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Gamer"
    ]
  },
  {
    "name": "Cherry Profile",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "ShineThrough",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Shine-through"
    ]
  },
  {
    "name": "Rapper Rapper",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Retro Garage",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Royal",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Shinobu Kocho",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tanchjim UTYPING Asano",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "The Completion Plan",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Treasure Hunter",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tuxergo PBT",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Red Tea",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Vintage Stamp",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Vlossom Theme",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wukds Interstellar STAY KCA",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Glazed Yellow",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lost Land",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ocean Party",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Summer Picnic",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Unicorn",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black Cat",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "CFX BoW",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "CFX Grey",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "Monochrome"
    ]
  },
  {
    "name": "CFX LMX Cross Core Low-Profile",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "Monochrome"
    ]
  },
  {
    "name": "CFX Mahjong",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "CFX MX BoW Low Profile",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "CFX WoB Black & Orange",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "CFX WoB",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "CFX WoB Translucent Font",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc",
      "WoB (White on Black)",
      "Shine-through"
    ]
  },
  {
    "name": "Pixel Meow",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Soulcat & Xiamu ZX Color",
    "brand": "Chosfox",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Balloon Party",
    "brand": "Chosfox & ET",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Taro Pistachio Paste",
    "brand": "Chosfox & ET",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Electro Meow Artisan",
    "brand": "Chosfox & SoulCat",
    "tags": [
      "Artisan"
    ]
  },
  {
    "name": "MAO Profile PBT",
    "brand": "Chosfox & SoulCat",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Retro Mahjong",
    "brand": "Chosfox x LCK",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Transparent Cherry Profile",
    "brand": "Clackify",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Cherry Profile",
      "Shine-through"
    ]
  },
  {
    "name": "Blank Black",
    "brand": "Clawsome Boards",
    "tags": [
      "PBT",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "Blank Clear",
    "brand": "Clawsome Boards",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Blank Milk White",
    "brand": "Clawsome Boards",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Blank Smoke",
    "brand": "Clawsome Boards",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Legends",
    "brand": "Clawsome Boards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "MBK 1U Blank",
    "brand": "Clickety Split",
    "tags": [
      "PBT",
      "Blanks",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Artisan Metal",
    "brand": "CLS Tech",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "Poseidon's Realm",
    "brand": "CLS Tech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tauren Artisan",
    "brand": "CLS Tech",
    "tags": [
      "Artisan",
      "Gamer"
    ]
  },
  {
    "name": "Control Pad Extra",
    "brand": "Cooler Master",
    "tags": [
      "ABS",
      "Shine-through",
      "Macropad"
    ]
  },
  {
    "name": "Low Profile",
    "brand": "Cooler Master",
    "tags": [
      "ABS",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "PBT Backlit",
    "brand": "Cooler Master",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Animal World",
    "brand": "Coolkiller",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Polar Theme CSA Profile",
    "brand": "Coolkiller",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SA Lemon Green My Queen",
    "brand": "Coolkiller",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "SA Profile",
      "Shine-through"
    ]
  },
  {
    "name": "Gaming PBT Double-shot",
    "brand": "Corsair",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Gamer"
    ]
  },
  {
    "name": "PBT Double-shot Pro Mod Kit",
    "brand": "Corsair",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Escapist Elf",
    "brand": "Createkeebs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Net Runner",
    "brand": "Createkeebs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk"
    ]
  },
  {
    "name": "Blank 108 Key Cherry MX Black",
    "brand": "Das Keyboard",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through",
      "Monochrome"
    ]
  },
  {
    "name": "Blank RGB for Gamma Zulu Switches",
    "brand": "Das Keyboard",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Gray PBT 104 Key",
    "brand": "Das Keyboard",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Modern Font Dvorak RGB for Gamma Zulu Switches",
    "brand": "Das Keyboard",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Modern Font English RGB for Gamma Zulu Switches",
    "brand": "Das Keyboard",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Professional",
    "brand": "Das Keyboard",
    "tags": [
      "ABS"
    ]
  },
  {
    "name": "Touch Double Shot PBT",
    "brand": "Das Keyboard",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "AIR Series Transparent PC - AirC",
    "brand": "Deadline Studio",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "AIR Series Transparent PC - AirG",
    "brand": "Deadline Studio",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "DOYS",
    "brand": "Deadline Studio",
    "tags": [
      "PBT",
      "Blanks",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lam Alert",
    "brand": "DCS",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black Sugar Bobo",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GoMaster Salmon Reborn",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KBS Butterfly Girl",
    "brand": "Divinikey",
    "tags": [
      "ABS",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KBS Highlight White Blank",
    "brand": "Divinikey",
    "tags": [
      "ABS",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "KBS Mio Milkshake",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KBS Onyx",
    "brand": "Divinikey",
    "tags": [
      "ABS",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "Keys MW Eyeball Collector",
    "brand": "Divinikey",
    "tags": [
      "ABS",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Keys MW Fyrefly",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Keys MW Pancoon",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Keys MW Poker",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Keys MW Stage Warrior",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mecha Lofi",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "mo.ment Member 81",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MW Reel to Reel",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MW Underland",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MW Yeeti Light",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alter",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Apollo",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Minimalist"
    ]
  },
  {
    "name": "Backlight",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through"
    ]
  },
  {
    "name": "Backlight US",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "BINYEAE Ahagao (Japanese)",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "BINYEAE Ball Cap Retro",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "BINYEAE Coral Sea",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BINYEAE EVA",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BINYEAE Gundam",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "BINYEAE Lemon",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BINYEAE Machine Armor",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "BINYEAE Pirate Era",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BINYEAE Thanos Color",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Black Pudding",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through"
    ]
  },
  {
    "name": "Black Yellow (Japanese)",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Blue Hell / Blue Moon",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Blue Purple",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Blue Samurai",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Blue / Red Samurai",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Boba Fett",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Botanical",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Botanical Grass Green",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "C64 Dyesubbed",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Camp",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Childhood Fun",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Coffee",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Comet",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cute Cyan Yellow",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dots",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Dracula",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dualshot",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Elephant",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "EVA Mecha",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Evil Spirit",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fall",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fog Blue Gradient Backlight",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Frost Witch",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Future Funk",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Gladiatus",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Godspeed",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Gray White",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Monochrome"
    ]
  },
  {
    "name": "Green Gradient",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Groudon",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Halloween",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hammerhead",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hatsune Miku",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Heavy Industry Monster",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Heavy Industry",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Honey Milk",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Izakaya",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Jamon",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Jamon Royal Alpha Typewriter",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Japanese Fall Love",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Japanese Sakura",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Kaiju",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Klein Blue",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Liftoff",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lion Dance",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Magnetic Wave",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Marrs Green Aero",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Metropolis",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Mewtwo",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Minimalist Black",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Mixed Two-Color Backlight",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mizu",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Modern Dolch",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Nautilus",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Japanese Ukiyoe",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "OEM Profile",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Olive",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OLOEY Anime Personality Yellow",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OLOEY Mario",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Orange",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Orange Black",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBT Blanks",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "Pharaoh Theme",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Gradient Backlight",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Lotus",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Purple",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Polaris",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pony",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Purple Blue",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Red Black",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Red",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Russian",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through",
      "Cyrillic"
    ]
  },
  {
    "name": "Russian Language",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Cyrillic"
    ]
  },
  {
    "name": "SA Profile",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "SA Profile Purple White",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sea Salt",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Semi Minimalist White",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Minimalist"
    ]
  },
  {
    "name": "Sketch",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Sound Flow",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Striker",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Tiffany",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Toxic",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Umbra",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Unown",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Gamer"
    ]
  },
  {
    "name": "White",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "White Orange Green",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "WoB/BoW",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "WoB (White on Black)",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Wukong",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Xray",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Blanks"
    ]
  },
  {
    "name": "Yellow White",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Yuru",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "HX-20",
    "brand": "DMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Third Space",
    "brand": "DMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Atlantis",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Blue Wave",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Calculator1",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Chaser",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cloudless",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Deicide",
    "brand": "Domikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Desert Island",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dolch SA",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Fatal Danger",
    "brand": "Domikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Game Master PBT - Extras",
    "brand": "Domikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Gas Bomb SA",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "In Former Days",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Miami Night",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Obsidian",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "Polar Light SA Profile",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Productivity",
    "brand": "Domikey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Pumper Profile",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ruby",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SA Aqua",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SA SeaSurfing Clear Blue",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Seal Army",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Semiconductor",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Singlechip",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Vintage",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Vivi",
    "brand": "Domikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "WoB White Black",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "+ biip MT3 Operator",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Monochrome"
    ]
  },
  {
    "name": "+ Cocobrais SA Handarbeit",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ Glimy DSA 2077",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "DSA Profile",
      "Cyberpunk",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ LOTR Dwarvish Training",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ LOTR Elvish Training",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ Matt3o /dev/tty MT3",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "+ MiTo GMK Godspeed",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ MiTo GMK Laser",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "+ MiTo GMK Pixel",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "+ MiTo GMK Pulse",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "+ MiTo MT3 Godspeed PBT",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ MiTo MT3 PBT 9009 Ortholinear",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Retro / Vintage",
      "Ortholinear"
    ]
  },
  {
    "name": "+ MiTo SA Godspeed",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "+ Mito XDA Canvas",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile",
      "Minimalist"
    ]
  },
  {
    "name": "+ Nephlock GMK Kaiju",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "+ RedSuns GMK Red Samurai",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "+ SA Pulse TKL Kit",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "+ Zambumon MT3 Serika R2",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DCD Akatsuki Indigo",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DCD Cozy Camp",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DCX Black-on-White",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "DCX Dusk",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GMK Lime R2",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Keysterine",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MT3 9009",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MT3 Black on White",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Doubleshot",
      "MT3 Profile",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "MT3 Black Speech",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Monochrome"
    ]
  },
  {
    "name": "MT3 Cyber",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "MT3 Profile",
      "Cyberpunk",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MT3 Darkness",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Doubleshot",
      "MT3 Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "MT3 Dust",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "MT3 Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MT3 Fairlane",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "MT3 Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MT3 Infinity War",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "MT3 Jasmine",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "MT3 Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MT3 Jukebox",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "MT3 Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MT3 Susuwatari",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Doubleshot",
      "MT3 Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MT3 White on Black",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Doubleshot",
      "MT3 Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "Skylight Series",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "The Lord of the Rings Elven Rings of Power - Nenya",
    "brand": "DROP",
    "tags": [
      "Artisan"
    ]
  },
  {
    "name": "Two Tone Shine Through",
    "brand": "DROP",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Keysterine R2",
    "brand": "DROP",
    "tags": [
      "ABS",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Carpinteria",
    "brand": "DSS",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SA Afterglow",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Shine-through"
    ]
  },
  {
    "name": "Azure SA",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black Backlit Side Print Cherry Profile",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "Black Blank Cherry Profile",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Black Seamless Backlit OEM",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Blank MDA",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "Boba MDA",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cotton Candy SA",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dolch Cherry Profile Seamless",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Frozen Llama",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GoodBlue",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Horizon Cherry Profile Triple Shot",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Macaron OEM",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Navy Backlit Rubber OEM",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "One 2 Mini Gray Purple",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Backlit Rubber OEM",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Purple / White Pudding OEM",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Rubber (31 pcs)",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "Gamer"
    ]
  },
  {
    "name": "Skyline",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Tuxedo OEM",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "OEM Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Vintage (Triple-shot)",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Retro / Vintage"
    ]
  },
  {
    "name": "White Pudding OEM",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "x Bethesda Fallout",
    "brand": "Ducky",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "x MK Creator Purple Backlit Rubber OEM",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Yellow Backlit Rubber OEM",
    "brand": "Ducky",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "ABS Blank",
    "brand": "Eloquent Clicks",
    "tags": [
      "ABS",
      "Blanks"
    ]
  },
  {
    "name": "MV Synth",
    "brand": "Eloquent Clicks",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PBT Incognito",
    "brand": "Eloquent Clicks",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "3000SAT",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Acadia",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Acid House & Sweet Girl",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Aesthetic",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Avilo",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Axolotls",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black & White ABS Doubleshot",
    "brand": "ePBT",
    "tags": [
      "ABS",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Black (Japanese)",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Blue",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "BoW Hangul",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Brutalist",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Brutalist",
      "Monochrome"
    ]
  },
  {
    "name": "Camo",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Green & White",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Milky & Purple",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink on Black",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Creative Studio",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Divine Plan",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Doll",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Flaming Ice",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fruit Chew",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GOK x BoW",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Green White ABS",
    "brand": "ePBT",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hellas",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Kuro Shiro",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Less But Better",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "Ping",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Black",
    "brand": "ePBT",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "RamenStop",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Simple Hangul",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "SimpleJA R2",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Skadi",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Spectrum R2",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Superstar",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Timeless",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "Wapuro",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Winter Breath",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Witch",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "AegisSil",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Blanks",
      "Monochrome"
    ]
  },
  {
    "name": "AquaShift",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cream Bunny",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Earl Grey",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Glintrix",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lavender Jade",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Meow Sushi",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mist Clouds",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Moonlit Bunny",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Smokey Grey",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Monochrome"
    ]
  },
  {
    "name": "Urban",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DSA Black Blank for REDOX",
    "brand": "FalbaTech",
    "tags": [
      "PBT",
      "Blanks",
      "DSA Profile",
      "Split Keyboard"
    ]
  },
  {
    "name": "DSA Black for REDOX (modifier set)",
    "brand": "FalbaTech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "DSA Profile",
      "Split Keyboard"
    ]
  },
  {
    "name": "DSA MIX for REDOX",
    "brand": "FalbaTech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "DSA Profile",
      "Split Keyboard",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DSA Printed / Blank for REDOX",
    "brand": "FalbaTech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "DSA Profile",
      "Split Keyboard"
    ]
  },
  {
    "name": "for Redox",
    "brand": "FalbaTech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Split Keyboard"
    ]
  },
  {
    "name": "XDA",
    "brand": "FalbaTech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile",
      "Split Keyboard"
    ]
  },
  {
    "name": "ABS Blackout",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "ABS Blue Royale",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ABS Imperium",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ABS Pink Eclipse",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ABS Red Royale",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ABS Smokey Translucent",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "Monochrome"
    ]
  },
  {
    "name": "Black Pudding PBT",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through"
    ]
  },
  {
    "name": "EVA 01 PBT",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lafite",
    "brand": "Fancy Customs",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Macaron PBT",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mintleaf PBT Backlit",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Nebula PBT",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Night Sakura PBT",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBT Sakura Backlit",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "White Pudding PBT",
    "brand": "Fancy Customs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through"
    ]
  },
  {
    "name": "2100 Retro Creamy White",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "464",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "800 Retro",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "After The Rain",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alice in Wonderland V2",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Artist",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "AS50D Marshall Speaker Theme",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Bang",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Beware of Dog",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Butterfly Purple",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Car Drifting",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Death Damn",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Delta Retro (Russian)",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cyrillic"
    ]
  },
  {
    "name": "Digital Pet",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "DR101 Retro",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dragon Well Tea",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Eazy Typing",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "EVA01",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "FK201 Retro",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Flower Shop",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fossil PC Amber",
    "brand": "Fbb",
    "tags": [
      "Polycarbonate",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Good Night",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Holiday",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Honey",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Island R2",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KPOK Spectrum Retro (Russian)",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cyrillic"
    ]
  },
  {
    "name": "Little Red Riding Hood",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Magic",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Magic Mimi",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "My First Joy",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "NGC Nintendo Gamecube",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Ninja",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Gamer"
    ]
  },
  {
    "name": "Otter Coffee",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Peacock",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Play Minimalist Style",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Polar Bear",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Puppy",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ramen",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ramen Ichiraku",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Retro 5160",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Retro Purple",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SBK",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Scrapbook",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sea Island",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sewing Theme",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SFC Retro",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "SG Black",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "SWK White",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "T52",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "TVS Retro",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Type B Retro",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "UFO Catcher",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wu Shuang",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "SA Custard / Chocolate (MINILA)",
    "brand": "Filco",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Double Shot 105 Key",
    "brand": "Filco",
    "tags": [
      "ABS",
      "Doubleshot",
      "ISO Layout"
    ]
  },
  {
    "name": "SA Ice / Custard (MINILA)",
    "brand": "Filco",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Majestouch 104 Keys",
    "brand": "Filco",
    "tags": [
      "ABS"
    ]
  },
  {
    "name": "SA Mint / Sugar (MINILA)",
    "brand": "Filco",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SA Sugar / Mint (MINILA)",
    "brand": "Filco",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Acrylic Chiclet Style",
    "brand": "Flashquark",
    "tags": [
      "Acrylic",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Acrylic Double Shot",
    "brand": "Flashquark",
    "tags": [
      "Acrylic",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Acrylic Honeycomb",
    "brand": "Flashquark",
    "tags": [
      "Acrylic",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Cherry Profile 9009",
    "brand": "Flashquark",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Cherry Profile Chalk",
    "brand": "Flashquark",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Cherry Profile Astral Plane",
    "brand": "Flashquark",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cherry Profile Dolch",
    "brand": "Flashquark",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Crystalis Polycarbonate",
    "brand": "Flashquark",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "OEM Electroplated Metallic Red",
    "brand": "Flashquark",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Black Red English",
    "brand": "G-mky",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "HELLOGANSS OEM",
    "brand": "Ganss",
    "tags": [
      "PBT",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "SK64",
    "brand": "Gateron",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "9009 Reverse Cangjie",
    "brand": "Geekark",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Triangle",
    "brand": "Geekark",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "EnjoyPBT Sushi (Japanese)",
    "brand": "Geekboards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Hiragana",
      "Katakana",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Retro White (ISO-DE)",
    "brand": "Geekboards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "ISO Layout"
    ]
  },
  {
    "name": "Maxkey Foundation SA",
    "brand": "Geekboards",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Varmilo Frida",
    "brand": "Geekboards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "WINMIX OSA Orange and Black",
    "brand": "Geekboards",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Aura V3 Pudding",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through"
    ]
  },
  {
    "name": "GPBT Basics",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "GPBT Basics - Classic White",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "GPBT Gradient",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GPBT Gradient - Nebula V2",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GPBT Gradient - Purple Haze",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GPBT Arctic White",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "GPBT Caribbean Ocean",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GPBT Celestial Ice",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GPBT Rain Forest",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GPBT Mecha",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "GPBT Mecha - Charged Blue",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Polychroma RGB",
    "brand": "Glorious",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Polychroma Translucent Universal RGB",
    "brand": "Glorious",
    "tags": [
      "Polycarbonate",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "\u00b3 Cubed",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "6Siege Winners Circle",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Gamer"
    ]
  },
  {
    "name": "8008 Novelty",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Artisan"
    ]
  },
  {
    "name": "Aegyptus",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alter Redux",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alt Grrrrr",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Amethyst",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ASCII",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Baltic",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Bent\u014d R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Bingsu R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Birch",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Blossom",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Blue Alert R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Blurple",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Boho",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Botanical 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "British Racing Green",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Chaos Theory",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Child Kits",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cinder",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Civilizations",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Classic Beige",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Cluck",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cobalt",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Colorchrome",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Coral R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cosmos",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cream Matcha",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "1520",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "80082",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Analog Dreams R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Any Keys",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ASCII II",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "BAE Addon",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Beta / JS R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Black Snail",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Blanc Sur Noir",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "Boneyard R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Carbon R3",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Classic Black on White",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Copper R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cr\u00e8me",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Dandy R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Delta R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Dragon Witch",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Extended 2048",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "FTRO",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Griseann R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Hanok Monokei",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hi Viz",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Honor",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Hyperbeige",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Jam\u00f3n 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Just Beachy",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mars Cadet",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Metropolis R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Mr. Sleeves R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MV Expo",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Nightlife",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Nimbus",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OG Extensions",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Olivia No3",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Panels",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Prussian Blue",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Purple Night",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Rainy Day R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Rubrehose",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Serika 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Shinseiki",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tribal",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Vaporwave R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Verdant Retro",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Winkler",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Yuri R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyrillic"
    ]
  },
  {
    "name": "Zep R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Cyrillic Beige WoB",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "WoB (White on Black)",
      "Cyrillic",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Daifuku",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dandy",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Deepwell",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Diner",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "DMG 3",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Dracula V2.0",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dualshot 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Electric",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Evil Dolch The Split",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Split Spacebar"
    ]
  },
  {
    "name": "Evil Eye",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fenglisu",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Firefly",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fleuriste",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fox",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fright Club",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Frost Witch 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fundamentals",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome",
      "Minimalist"
    ]
  },
  {
    "name": "Funny Novelties Collection",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Artisan"
    ]
  },
  {
    "name": "Gateway",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Gladiator",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Grand Prix",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Grey Black",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Hanami Dango",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Handarbeit R2 Nachtarbeit",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hat",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Higanbana",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hineybeige",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Hooty",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Houhai",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "HyperFuse",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Infernal",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Inukuma",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "JIS",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Kitsune",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Klassiker",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Lavender Salvun Artisan",
    "brand": "GMK",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "Lazurite",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maestro",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Marmoreal",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Maroon",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Matsu",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mercury",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Mictl\u00e1n Artisan",
    "brand": "GMK",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "Mika",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Minimal 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "MoDo 2 Novelty",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Artisan"
    ]
  },
  {
    "name": "Modern Ink",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Modern Japanese Desko",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Monochrome R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Monokai Material",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Momo Yume",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mr Sleeves R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MTNU 800 OS2.0",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MTNU Copper R2",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MTNU Darling",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MTNU Dolch",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MTNU Granite",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "MTNU Modern Dolch",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MTNU Modo & ModoLight",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "MTNU Rascals",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MTNU Skyriter",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "MTNU Space Cadet",
    "brand": "GMK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Mudbeam",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Muted 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Nerve",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Night Runner R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Nightlight",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Nightshade",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Noire",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Nord",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Norse",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "November Fog",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Olive R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Orange Boi",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Originative Cyrillic",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Cyrillic"
    ]
  },
  {
    "name": "Originative Japanese",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Pacific",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Panda",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "P\u00e2tisserie",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Peach Blossom R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Peaches n Cream Lite",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pharaoh",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pixel",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Polybius",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Pono",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Posh",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Random Warehouse",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Redacted",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Redline",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Relegendables+",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro Point",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Retrocast",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Retrowave",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Cyberpunk",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Retrowave Rama Artisans",
    "brand": "GMK",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "RGBYK - Extras",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Rouge",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Serenity",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Shadow",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Shashin",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Skeletor",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sky Dolch (Cyrillic)",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Cyrillic",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Slasher",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SP SA Recall",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Spacebar Kit",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Star",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Storm",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Striker 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Sunset Surfing",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Symbiote",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Tako",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tenshi",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Teradrive",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Terror Below",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tiramisu",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Trackday",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tr\u00fcffelschwein",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Vamp",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Villanelle",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wasabi V2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "WoB Essentials",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "Yeeti",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Y\u00fctousu",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Z\u00ecmo",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Zooted",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Avocado Design",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Design-For-You PBT",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Fresh Bakes Design",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "QWERTY Classic Vintage",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Santorini Story Design",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Surge Design",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Unicorn Design",
    "brand": "GoblinTechKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fossil",
    "brand": "GoMaster",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Kon Momo R2",
    "brand": "GoMaster",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pure Player",
    "brand": "GoMaster",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Salmon Reborn R2",
    "brand": "GoMaster",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "CRP Classic Hangul",
    "brand": "HammerWorks",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "CRP R5",
    "brand": "HammerWorks",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Office Beige",
    "brand": "HIBI",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "APEX Legends - Nessie",
    "brand": "Higround",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Artisan",
      "Gamer"
    ]
  },
  {
    "name": "APEX Legends - Wraith",
    "brand": "Higround",
    "tags": [
      "PBT",
      "Artisan",
      "Gamer"
    ]
  },
  {
    "name": "Hunter x Hunter - Hisoka",
    "brand": "Higround",
    "tags": [
      "PBT",
      "Artisan",
      "Gamer"
    ]
  },
  {
    "name": "Hunter x Hunter - Killua",
    "brand": "Higround",
    "tags": [
      "PBT",
      "Artisan",
      "Gamer"
    ]
  },
  {
    "name": "x Street Fighter - Akuma",
    "brand": "Higround",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer"
    ]
  },
  {
    "name": "PBT Cherry Gradient",
    "brand": "HippoKeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBT Double-Shot",
    "brand": "HippoKeys",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Full Key Set - PBT",
    "brand": "HyperX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Pudding PBT Upgrade Kit",
    "brand": "HyperX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Pudding Keycaps",
      "Shine-through"
    ]
  },
  {
    "name": "Rubber Gaming Accessory Kit",
    "brand": "HyperX",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "Gamer"
    ]
  },
  {
    "name": "Official Songque \"Shadowdimmer\"",
    "brand": "HYTE",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Official Star Rail: Silver Wolf",
    "brand": "HYTE",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "9009v3 Retro Series",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Blank DSA",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Blanks",
      "DSA Profile"
    ]
  },
  {
    "name": "Japanese Surfing Theme",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Korean Character Tropical Fruit Theme",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MINILA",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "OEM Side Engraving",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "OEM Profile"
    ]
  },
  {
    "name": "Robot Girl",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Surfing Theme",
    "brand": "IDOBAO",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Polish",
    "brand": "IFK",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "CannonCaps Esper",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Deadline AirR",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Deadline Studio Air Mallche",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "DSS Sencillo",
    "brand": "iLumKB",
    "tags": [
      "ABS",
      "Doubleshot",
      "Minimalist"
    ]
  },
  {
    "name": "EPBT Avilo",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "EPBT Simple Hangul",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "EPBT Sniper",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MW Stone Age",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "NicePBT Growth (Auxo)",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBS Classic",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PGA Black and White",
    "brand": "iLumKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)",
      "Monochrome"
    ]
  },
  {
    "name": "SA Bliss",
    "brand": "iLumKB",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SA Dualshot",
    "brand": "iLumKB",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "SA Fledgling",
    "brand": "iLumKB",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Matrix-01",
    "brand": "Shurikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "80s Retros Game 1989",
    "brand": "TUTKEYS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "PBT BoW",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Spherical Green & White",
    "brand": "Inland",
    "tags": [
      "PBT",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Spherical Black & White",
    "brand": "Inland",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Monochrome"
    ]
  },
  {
    "name": "Matcha Latte",
    "brand": "Invokeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Coral Sea",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alice Blue",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Alice / Arisu",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ardbeg",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Creamy White",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Cube",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Minimalist"
    ]
  },
  {
    "name": "Floral Date",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Fluorescence",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Game",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Gamer"
    ]
  },
  {
    "name": "Graffiti Diary",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Gravity Wave",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hitchhiker",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Summer Tour",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sunset Ponder",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wreck Diving",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ANSI-EN/US",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "ANSI Layout"
    ]
  },
  {
    "name": "Cherry 1953",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Desko Color",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Base Kit",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "KA1953 Beige",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Mint Extension Kit",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Runes",
    "brand": "JC Studio",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "404 Error",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Avocado",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bear",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Boulevard",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Brown Bear",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Classic FC R2",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Classic FC R3",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Colored Modifier Kit",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dreaming Girl",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Cherry Profile"
    ]
  },
  {
    "name": "Electric Sashimi",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Flight",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Formidable",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "HSA Profile",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot"
    ]
  },
  {
    "name": "HSA WoB",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "Hyperfuse R2",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "iKey",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Illusion",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Lofi",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mint HSA Profile",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Needy Candy",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "NightSakura",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Not Essential",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Ride",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "ShutenDoji",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Sora",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Tripleshot Griseann & Royal Alpha",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Tripleshot Griseann Royal Alpha",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Winner",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Zen R2",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Anime",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black Pink",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bottle Green Avocado",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cartoon",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cartoons",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "China Element",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dynamite",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Egypt",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "EV01",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "F God Mahjong Sparrow",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Honey Pink",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ice Cream",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ink Blossom",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Iris",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Blanks",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Japanese Analog Dreams",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Japanese Sushi",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Los Angeles",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Milk Cover",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mint Toffee",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Night of Destiny",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Night Runner",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cyberpunk"
    ]
  },
  {
    "name": "Noel",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Oblivion",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Rainy Day",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "Rare Earth",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "RedCrowned Crane",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Retro game console",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Retro SA 9009",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "SA Profile"
    ]
  },
  {
    "name": "Serika",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Shiba Inu XDA",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Spongebob",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Spring Minimalist Green",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist"
    ]
  },
  {
    "name": "Sushi",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Wavez",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wild",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Choc Transparent",
    "brand": "Kailh",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Flat Choc Blank",
    "brand": "Kailh",
    "tags": [
      "PBT",
      "Blanks",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Command",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "KAMistry",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Li'l Dragon",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ocean Front",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Playground",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sewing Tin",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Soaring Skies",
    "brand": "KAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Disconnected Dark",
    "brand": "KAP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Midas",
    "brand": "KAP",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alpha",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Crusader",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "Floofy Boi",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "Iron",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Cyberpunk"
    ]
  },
  {
    "name": "Milkshake Doubleshot",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Doubleshot",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Milkshake",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Monochrome",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Napoleonic",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "Slurp",
    "brand": "KAT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "After the Rain R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Bank Account",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Beluga Whale",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "BoW All White",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Crosshair",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Gamer"
    ]
  },
  {
    "name": "Electronic Pet",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "ePBT Dolch ANSI",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "ANSI Layout"
    ]
  },
  {
    "name": "ePBT Camo",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "ePBT Creative Studio",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "ePBT Wapuro",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Flower",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Green & White Blank",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "GSA Reborn RGG",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Ichiraku Ramen R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MA Black",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "Maxkey Black Doubleshot",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "Mischief",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "No Ducking Pressure",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "OSA Elegant Gray",
    "brand": "KBDfans",
    "tags": [
      "PBT"
    ]
  },
  {
    "name": "PBTFans 1984",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PBTFans Atomic Purple",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Basin",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Beluga Whale",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Block Game",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBTFans Blush",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Classic",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Classic Gray",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Cookies 'n Creme",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Corporate Beige",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Courage Red",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Count Dracula",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Dolch",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Iron Dolch",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Kabuki-Cho Alphas Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Hiragana",
      "Katakana",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Kabuki-Cho International Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "ISO Layout",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Kabuki-Cho Spacebar Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Split Spacebar",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Klein Blue R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Loki",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Lucy R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Lyla",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Memphis98",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Mischief",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Neon R2",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Neon Crosshair Alphas Translucent",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Shine-through",
      "Vibrant / Colorful",
      "Gamer",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Neon Spacebar Kit",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "Split Spacebar",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans No Signal",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans No Signal R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Office Love",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Origami",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Overtime",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Pastel Gray",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Minimalist",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Pelican R2",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Resonance Numpad Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Numpad",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Resonance R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Resonance Spacebar Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Split Spacebar",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Retro Dark Lights Enter Key",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Retro Dark Lights RGBY Text Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Retro100",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Rim R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Rim R2 (Semi-transparent spacebars)",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Ronin",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Salt Lakes",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Serenity Blue",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Soul Blossom",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Spark Light",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Tape Radio",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Touching Grass",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Twist Numpad Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Numpad",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Twist R2",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Twist Spacebar Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Split Spacebar",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Umbra",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Velvet",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Vior",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Window View",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans WoB Crosshair Alphas Japanese",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "WoB (White on Black)",
      "Katakana",
      "Hiragana",
      "Gamer"
    ]
  },
  {
    "name": "PBTFans WoB International Kit",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "ISO Layout",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans X-Ray",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Resonance R2",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro Rainbow",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ryokan",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "S9000",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "SA Chalk",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "SA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "TUT Yakeylt",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Untamed",
    "brand": "KBDfans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "White Dye Sub",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "White Russian HHKB",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "HHKB Layout",
      "60%"
    ]
  },
  {
    "name": "WoB All Black",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "BIIP Extended-2048 EC",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "BoW Addon-kit",
    "brand": "KBnordic",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "WoB Addon-kit",
    "brand": "KBnordic",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "XMI Handarbeige NorDeUk",
    "brand": "KBnordic",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "ISO Layout"
    ]
  },
  {
    "name": "Karatula",
    "brand": "KCH",
    "tags": [
      "Artisan"
    ]
  },
  {
    "name": "Chainsaw",
    "brand": "KDS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Kono Splatter",
    "brand": "KDS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Solarized Dark",
    "brand": "KDS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Splatter",
    "brand": "KDS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Transmutation",
    "brand": "KDS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Acid Caps \u201dCollection\u201d Seihakuji",
    "brand": "Keeb-On!",
    "tags": [
      "Artisan"
    ]
  },
  {
    "name": "ePBT Avilo",
    "brand": "Keebcats",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "MBK Low Profile",
    "brand": "Keebd",
    "tags": [
      "PBT",
      "Blanks",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Love Detective",
    "brand": "Keebhut",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cherry PBT Split Spacebar",
    "brand": "Keebio",
    "tags": [
      "PBT",
      "Blanks",
      "Split Spacebar",
      "Cherry Profile"
    ]
  },
  {
    "name": "Autumn Leaves",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "DSYK Logging Theme",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "KFA Blank",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT Black on White",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT Cardinal",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT Pink Robin",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT Steamboat Throwback",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT Sunny Side Up",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT White on Black",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "kfaPBT White on Navy",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "MW Cosmic Diving",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Love Artisan",
    "brand": "KeebsForAll",
    "tags": [
      "ABS",
      "Shine-through",
      "OEM Profile",
      "Artisan"
    ]
  },
  {
    "name": "PBT Doggie",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Sikakeyb Doubleshot",
    "brand": "KeebsForAll",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "C.O.L.",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Jindo",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Text - Black on White",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Text - White on Black",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Butterfly Girl",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Highlight White Blank",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "KBS Heyball",
    "brand": "Keyboard Science",
    "tags": []
  },
  {
    "name": "Mac Color",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Onyx",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Blank Black for Model 01",
    "brand": "Keyboard.io",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Colemak for Model 01",
    "brand": "Keyboard.io",
    "tags": [
      "ABS",
      "Shine-through",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Dvorak for Model 01",
    "brand": "Keyboard.io",
    "tags": [
      "ABS",
      "Shine-through",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Linear A",
    "brand": "Keyboard.io",
    "tags": [
      "PBT",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "QWERTY for Atreus",
    "brand": "Keyboard.io",
    "tags": [
      "ABS",
      "Shine-through",
      "Split Keyboard",
      "Ortholinear",
      "40%"
    ]
  },
  {
    "name": "Translucent for Model 01",
    "brand": "Keyboard.io",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "DMK Hush Deep Sea",
    "brand": "Keybay.tech",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Glove x DMK Choco Donuts R2",
    "brand": "Keybay.tech",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Glove x DMK Illusion",
    "brand": "Keybay.tech",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "HIFI FOX x DMK Green Beans",
    "brand": "Keybay.tech",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "HIFI FOX x DMK Pink Beans",
    "brand": "Keybay.tech",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "HIFI FOX x DMK Red Beans",
    "brand": "Keybay.tech",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Hifi Fox Retro CAD: No Redraw",
    "brand": "Keybay.tech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "KAP Capy by bowl",
    "brand": "Keybay.tech",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "QK Pearl Milk Tea",
    "brand": "Keybay.tech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "QK Taro Balls",
    "brand": "Keybay.tech",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Vinyl",
    "brand": "Keybay.tech",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Prism",
    "brand": "Keycapsule",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black Blank",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "Blanks"
    ]
  },
  {
    "name": "Black Blank LSA",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "Blanks"
    ]
  },
  {
    "name": "Black on White KSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Black Blank OSA",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "Blanks"
    ]
  },
  {
    "name": "Blue White OSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Carbon OEM",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile"
    ]
  },
  {
    "name": "Dark Grey Greyish Blue KSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Dark Grey OSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Dolch Red",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Double Shot ABS Full Set",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Double Shot PBT OSA Full Set",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Grey Silver KSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Grey White Mint",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Grey OSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Grey White Blue",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro OEM (ISO/ANSI)",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Retro / Vintage",
      "ISO Layout",
      "ANSI Layout"
    ]
  },
  {
    "name": "Carbon Vibe ISO",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "ISO Layout",
      "Cherry Profile",
      "Cyberpunk"
    ]
  },
  {
    "name": "Gray White Mint ISO",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "ISO Layout",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Hacker Mint ISO",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "ISO Layout",
      "Cherry Profile",
      "Cyberpunk"
    ]
  },
  {
    "name": "Retro ISO",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "ISO Layout",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "White Mint ISO",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "ISO Layout",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM ISO (Q1/V1/K2)",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "ISO Layout"
    ]
  },
  {
    "name": "Blue OEM ISO (Q1/V1/K2)",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "ISO Layout"
    ]
  },
  {
    "name": "Carbon OEM ISO (Q1/V1/K2)",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "ISO Layout"
    ]
  },
  {
    "name": "JIS Q1 OEM",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "K12",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "Shine-through",
      "60%"
    ]
  },
  {
    "name": "K3",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "Shine-through",
      "75%",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "K7",
    "brand": "Keychron",
    "tags": [
      "ABS",
      "65%",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Knight V2 LSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "Light Grey & White KSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "LSA Profile",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "LSA Version 1",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "LSA Version 2",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "LSA York",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "MDA York",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "MDA New York",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "OEM Beach",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Bluish Black White",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Monochrome"
    ]
  },
  {
    "name": "OEM Carbon",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Cyberpunk"
    ]
  },
  {
    "name": "OEM Christmas Gift",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Christmas Tree",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Dolch Red",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "OEM Grey White Blue",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Love",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Ocean",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Orange",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Retro",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "OEM Rainbow",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Ruby",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Unicorn",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "OEM Wheat Grey",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Monochrome"
    ]
  },
  {
    "name": "OSA Profile",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "OSA Side-Printed",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "OSA York",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Pixel Universe",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer",
      "Cherry Profile"
    ]
  },
  {
    "name": "Pixel Sunset",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer",
      "Cherry Profile"
    ]
  },
  {
    "name": "Purple OSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Q1 OEM",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile"
    ]
  },
  {
    "name": "Retro OSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Retro OEM",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Wheat & Grey OEM",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Wheat Grey",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "XDA Retro",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Boundless Jataka",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "COL",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cyber Girl",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "Fremen",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Geon Gigachad Gigachild Extension Kit",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Gigachad/Gigachild/Dark RGB Extension Kit",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Instant",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Jataka",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Khonsu",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Lilies of the Valley",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Lilies of the Valley (LoV)",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Miami Nights",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "Moon Rabbit",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Nichirin",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Hiragana",
      "Katakana",
      "Cherry Profile"
    ]
  },
  {
    "name": "Piano Black",
    "brand": "Key Kobo",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Poltergeist",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "R.W.B",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "RainBoW Accent",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "RainBoW",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "RainWoB Accent",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "RainWoB",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Red Alert",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Sacred Timeline",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Taiji",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Blank",
    "brand": "Keyreative",
    "tags": [
      "ABS",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Glitch",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "KAP Buff Bride",
    "brand": "Keyreative",
    "tags": [
      "ABS",
      "Doubleshot"
    ]
  },
  {
    "name": "KAP Capy",
    "brand": "Keyreative",
    "tags": [
      "ABS",
      "Doubleshot"
    ]
  },
  {
    "name": "KAP Disconnected Dark",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "KAP Generation",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot"
    ]
  },
  {
    "name": "KAP Midas",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KAP MV Classic",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "KAP Retro Lights R2",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "KAP WoB",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "KAT Cat's Eye",
    "brand": "Keyreative",
    "tags": [
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Crusader",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Explosion",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Floofy Boi",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Great Wave",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KAT Hyperfuse",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KAT Iron",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Cyberpunk"
    ]
  },
  {
    "name": "KAT Lala",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Milkshake",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Doubleshot",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KAT Mizu",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KAT Napoleonic",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Operator",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Overgrown",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Refined",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile"
    ]
  },
  {
    "name": "KAT Slurp",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "KAT / KAM Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "KCH Casino",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "KCH Hipparcos",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "KCH Nekoccino",
    "brand": "Keyreative",
    "tags": [
      "ABS",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Keycapsule Prism",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBS Black Black",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "PBS Blanks",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "PBS Galaxy",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBS Granite",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PBS Retro Beige",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Supsup Purple",
    "brand": "Keyreative",
    "tags": [
      "ABS",
      "Shine-through"
    ]
  },
  {
    "name": "UV Drawing Stroke Structure",
    "brand": "Keyreative",
    "tags": [
      "ABS"
    ]
  },
  {
    "name": "Caramel Latte KDA",
    "brand": "KeysMe",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Ghost Ship KDA",
    "brand": "KeysMe",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Rune Stones KDA",
    "brand": "KeysMe",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Arcade Game IA KDS",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Arcade-ia KDS",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "ArcadeIA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Back in the Game",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Beyond the Past Wave KDA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Camping KDA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "CTRL OEM Translucidus",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "CTRL Tri-Side Transparent",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Polycarbonate",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "Happy APE KDA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Mars Venus KDA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Mecha Godzilla KOL",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Morse Code",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through",
      "Minimalist"
    ]
  },
  {
    "name": "Pixel Universe Translucidus",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sweet Monster KDA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "The Wandering Earth II X SCIFI Fanspace KOL",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Turn 90's",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Turn to 90's Smile",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Y2K",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Y2K KDA",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Zero Divison OEM Translucidus",
    "brand": "KeyTok",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Forest Watcher",
    "brand": "KFA x Captain Sterling",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cat Paradise",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Ice Cream Dream",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Mocha Treats",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Purrfect Paws",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Sprout Picnic",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Sweet Paw",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Sweet Rebel",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Transparent",
    "brand": "KiiBOOM",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "Violet",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Strawberryjam1986 Berry Cream",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cosydiaries Rainy Froggy Day",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Elyxirine Digital Dreams: Pastel Y2K",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Maorbeng Meow Meow Squad",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Maorbeng Raccoon Dynasty",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Maorbeng WoofWoof Squad",
    "brand": "KiiBOOM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Attack on Titan",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Blue Bunny",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Candy Shop",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Chained Together",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Code",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Coffee Shop V2",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Corn",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Grey, White, Blue",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Hippo",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Jeju",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Mardeluna Picnic",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Octopus V2",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Pikarar x Hipyo Tech",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Pumpkin",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Seal V1",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Minimalist",
      "Cherry Profile"
    ]
  },
  {
    "name": "Seal V4",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Minimalist",
      "Cherry Profile"
    ]
  },
  {
    "name": "Strawberry Bunny",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Toffee Bunny",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Whale V4",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Advantage2 Dvorak",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Advantage2 QWERTY",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Advantage360 Blank",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Blanks",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Advantage360 Dvorak",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Advantage360 QWERTY",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "mWave Blank",
    "brand": "Kinesis",
    "tags": [
      "Blanks"
    ]
  },
  {
    "name": "Advantage360 Blank Black",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Blanks",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "White Advantage360 QWERTY",
    "brand": "Kinesis",
    "tags": [
      "PBT",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Black and White",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "C.O.L",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Vibrato",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Nori",
    "brand": "KNC Keys x KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Japanese Root (Blue/Cyan)",
    "brand": "kprepublic",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Russian Root (Black)",
    "brand": "kprepublic",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Cyrillic"
    ]
  },
  {
    "name": "Hokage Novelty Artisan",
    "brand": "kprepublic",
    "tags": [
      "ABS",
      "Shine-through",
      "Artisan"
    ]
  },
  {
    "name": "Fallout 4 Pip Boy Artisan",
    "brand": "kprepublic",
    "tags": [
      "ABS",
      "Shine-through",
      "Artisan",
      "Gamer"
    ]
  },
  {
    "name": "Avengers Infinity War Artisan",
    "brand": "kprepublic",
    "tags": [
      "ABS",
      "Shine-through",
      "Artisan"
    ]
  },
  {
    "name": "Japanese Wave Artisan",
    "brand": "kprepublic",
    "tags": [
      "ABS",
      "Shine-through",
      "Artisan"
    ]
  },
  {
    "name": "The Sharingan Artisan",
    "brand": "kprepublic",
    "tags": [
      "ABS",
      "Shine-through",
      "Artisan"
    ]
  },
  {
    "name": "White Low Profile Shinethrough",
    "brand": "ktechs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "DSA Blank",
    "brand": "Laser Ninja",
    "tags": [
      "DSA Profile",
      "Blanks"
    ]
  },
  {
    "name": "Crystal Clear",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Blanks",
      "Shine-through"
    ]
  },
  {
    "name": "Crystal SuperX UV",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Shine-through"
    ]
  },
  {
    "name": "Hokkaido White",
    "brand": "Lelelab",
    "tags": []
  },
  {
    "name": "Hokkaido White UV",
    "brand": "Lelelab",
    "tags": [
      "ABS"
    ]
  },
  {
    "name": "Into the Wild",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Istanbul Blue",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Pink Carnival",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Supsup Black",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Monochrome"
    ]
  },
  {
    "name": "Supsup Classic Red",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Supsup Colombian Green Emerald",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Supsup Purple MacOS",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Supsup Venetian Red",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "SuperX Smoky ApplePie",
    "brand": "Lelelab",
    "tags": []
  },
  {
    "name": "White and Red Translucent",
    "brand": "Lelelab",
    "tags": [
      "Shine-through"
    ]
  },
  {
    "name": "Seaside",
    "brand": "Lelelab x ICE CAT",
    "tags": [
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Add On",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Blue WASD",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Green Shift",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Orange Arrow",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Red Alt",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Red Enter",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Red Esc",
    "brand": "Leopold",
    "tags": [
      "PBT",
      "Blanks",
      "Cherry Profile"
    ]
  },
  {
    "name": "Legended Choc",
    "brand": "MBK",
    "tags": [
      "PBT",
      "Low Profile / Choc",
      "Ortholinear"
    ]
  },
  {
    "name": "Coloured Blank",
    "brand": "MBK",
    "tags": [
      "PBT",
      "Blanks",
      "Low Profile / Choc",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Alhambra R2",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Alpenglow",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Art Nouveau",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Asuka R2",
    "brand": "MilkyWay",
    "tags": [
      "Cherry Profile"
    ]
  },
  {
    "name": "Commute",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Hash Line",
    "brand": "MilkyWay",
    "tags": [
      "Cherry Profile"
    ]
  },
  {
    "name": "Jade Dragon",
    "brand": "MilkyWay",
    "tags": [
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Satellite",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Shark Tail",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Stage Warrior",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PT Black on White",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "PT White on Black",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Eyeball Collector",
    "brand": "MilkyWay",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Fyrefly",
    "brand": "MilkyWay",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cherry Flowershop",
    "brand": "Novelkeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cherry Olivia",
    "brand": "Novelkeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cherry Taro",
    "brand": "Novelkeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "TFUE",
    "brand": "Novelkeys",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Gamer",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Canopus Shine-through",
    "brand": "NuPhy",
    "tags": [
      "Polycarbonate",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "Canopus Shine-through nSA",
    "brand": "NuPhy",
    "tags": [
      "Polycarbonate",
      "Shine-through",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Carved Prairie nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "COAST Dawn nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "COAST Twilight nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Crystal",
    "brand": "NuPhy",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "Crystal mSA",
    "brand": "NuPhy",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Shine-through",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Electro & Ethereal Shine-through",
    "brand": "NuPhy",
    "tags": [
      "Polycarbonate",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "Gem mSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Doubleshot",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Maya Imprint nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Meow Xmas KDA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Numoji nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Shiokaze nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Space Engineer nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Sweet Island nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "The EM Lab",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Travel Bunny nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "WoB & BoW Berry",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "WoB (White on Black)",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "WoB & BoW nSA",
    "brand": "NuPhy",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "BoW (Black on White)",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "GhostBar",
    "brand": "NuPhy x KeyTok",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Peach Blossom Berry",
    "brand": "NuPhy x Kevin Ma",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Oblivion Berry",
    "brand": "NuPhy x Oblotzky",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Carmine Cloud",
    "brand": "NuPhy x Suda",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Carmine Cloud nSA",
    "brand": "NuPhy x Suda",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Cymatics nSA",
    "brand": "NuPhy x Suda",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Cherry Industrial",
    "brand": "Oblotzky Industries",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBT Cherry Olivia",
    "brand": "Oblotzky Industries",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBT Spellbook",
    "brand": "Oblotzky Industries",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Aurora White",
    "brand": "Odin Gaming",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Nova Black",
    "brand": "Odin Gaming",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Nova",
    "brand": "Odin Gaming",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "OTC Modo Light",
    "brand": "Omnitype",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBT Office Beige",
    "brand": "Omnitype",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "3D Acid Rewind",
    "brand": "ONEofZERO",
    "tags": [
      "Polycarbonate",
      "Shine-through"
    ]
  },
  {
    "name": "Acid Rewind 3D",
    "brand": "ONEofZERO",
    "tags": [
      "Polycarbonate",
      "Shine-through"
    ]
  },
  {
    "name": "Astroglow",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Custom Dye Sublimation",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Echo",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Happy Accidents",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Iodine",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Jungle Green",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Radar",
    "brand": "ONEofZERO",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Japanese",
    "brand": "Originative Co.",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Caf\u00e9",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dalgona",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dalgona Marshmallow",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dusk",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Kanagawa",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Night Market",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Year of the Snake",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Atomic Purple",
    "brand": "PBTFans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Classic Hangul",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Klein Blue R2",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Cherry Profile"
    ]
  },
  {
    "name": "Ronin",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Cherry Profile"
    ]
  },
  {
    "name": "Loki",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Cherry Profile"
    ]
  },
  {
    "name": "Pelican R2",
    "brand": "PBTFans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro Dark Lights R2",
    "brand": "PBTFans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "X-Ray",
    "brand": "PBTFans",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Black Myth Wukong",
    "brand": "PIIFOX",
    "tags": []
  },
  {
    "name": "Neon Party",
    "brand": "PIIFOX",
    "tags": [
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Structure",
    "brand": "PIIFOX",
    "tags": []
  },
  {
    "name": "Weightless Planet",
    "brand": "PIIFOX",
    "tags": []
  },
  {
    "name": "Phantom Upgrade Set",
    "brand": "Razer",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "The Wandering Earth II KOL",
    "brand": "Scifi Fanstore",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Classic Hundred Mixed Lights",
    "brand": "Shenpo",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Quartz",
    "brand": "Shenpo",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "DCS Dark Sky",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Deadbeats",
    "brand": "Signature Plastics",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Guardian",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Incognito",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Intro Beige and WoB",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Paperwork",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Reaper",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Solarized Dark",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Soware Revival",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS Sport Walker",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "DCS WoB",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "DSA Aspen",
    "brand": "Signature Plastics",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "DSA Profile"
    ]
  },
  {
    "name": "DSA Black for Kyria",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "DSA Profile",
      "Split Keyboard"
    ]
  },
  {
    "name": "DSA Miami",
    "brand": "Signature Plastics",
    "tags": [
      "PBT",
      "Doubleshot",
      "DSA Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DSA Penumbra",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "DSA Profile"
    ]
  },
  {
    "name": "DSS Dark Sky",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "DSS Easter",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "DSS Honeywell",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "DSS Late Harvest",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "DSS Lights Out R2",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "SA ASCII",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "SA Chronicler",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "SA Copper",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "SA Honeywell",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "SA Ramses",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "SA Solarized",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "DCS Richat",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "SA Grand Budapest R2",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile"
    ]
  },
  {
    "name": "SA Oblivion V2",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "GK2 Silicone Roland",
    "brand": "Skyloong",
    "tags": [
      "Doubleshot"
    ]
  },
  {
    "name": "GK5 BluePink",
    "brand": "Skyloong",
    "tags": [
      "PBT"
    ]
  },
  {
    "name": "GK6 Miami Night",
    "brand": "Skyloong",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cyberpunk",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GK7 DarkTale Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "GK7 Blue Enchantress Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "GK7 Blush Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "GK7 Gradient Blue Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "GK7 Gradient Pink Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "GK7 JIUWEI Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "GK7 Pink Rainbow Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GK7 Rainbow Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "GK7 Twilight Pudding",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "Jellyfish",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through"
    ]
  },
  {
    "name": "OEM Tigray",
    "brand": "Skyloong",
    "tags": [
      "PBT",
      "OEM Profile"
    ]
  },
  {
    "name": "PrismCaps",
    "brand": "SteelSeries",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "SW Antarctic",
    "brand": "Swagkeys",
    "tags": []
  },
  {
    "name": "SW Arctic",
    "brand": "Swagkeys",
    "tags": [
      "Doubleshot"
    ]
  },
  {
    "name": "SW LYLIA",
    "brand": "Swagkeys",
    "tags": [
      "PBT"
    ]
  },
  {
    "name": "SW Maestro",
    "brand": "Swagkeys",
    "tags": [
      "Doubleshot"
    ]
  },
  {
    "name": "SW Wild",
    "brand": "Swagkeys",
    "tags": []
  },
  {
    "name": "All Blue",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "All Pink",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "All Red",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "Blue & Pink",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "Blue Glacial",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "Cubic Blue & Pink",
    "brand": "Tai-Hao",
    "tags": [
      "ABS"
    ]
  },
  {
    "name": "Dark Tunnel",
    "brand": "Tai-Hao",
    "tags": [
      "PBT",
      "OEM Profile"
    ]
  },
  {
    "name": "Jelly Jade Translucent",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Lavender Chocolate Backlit",
    "brand": "Tai-Hao",
    "tags": [
      "PBT",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Mulberry",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "OEM Profile"
    ]
  },
  {
    "name": "Mykonos",
    "brand": "Tai-Hao",
    "tags": [
      "PBT",
      "OEM Profile"
    ]
  },
  {
    "name": "Baby Miami",
    "brand": "Tai-Hao",
    "tags": [
      "PBT",
      "Vibrant / Colorful",
      "OEM Profile"
    ]
  },
  {
    "name": "Miami",
    "brand": "Tai-Hao",
    "tags": [
      "PBT",
      "Vibrant / Colorful",
      "OEM Profile"
    ]
  },
  {
    "name": "Unicorn Tears",
    "brand": "Tai-Hao",
    "tags": [
      "PBT",
      "Vibrant / Colorful",
      "OEM Profile"
    ]
  },
  {
    "name": "Purple Wave",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "OEM Profile"
    ]
  },
  {
    "name": "Shell Sand Beach",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "OEM Profile"
    ]
  },
  {
    "name": "Slime Sprout",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "Doubleshot",
      "OEM Profile"
    ]
  },
  {
    "name": "White and Green",
    "brand": "Tai-Hao",
    "tags": [
      "ABS",
      "OEM Profile"
    ]
  },
  {
    "name": "Low-Profile (Ink)",
    "brand": "TALPKEYBOARD",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "XDA (Ink)",
    "brand": "TALPKEYBOARD",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile"
    ]
  },
  {
    "name": "XDA (Mac White/V2)",
    "brand": "TALPKEYBOARD",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile"
    ]
  },
  {
    "name": "XDAL Orthlinear (White)",
    "brand": "TALPKEYBOARD",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "XDA Profile",
      "Ortholinear"
    ]
  },
  {
    "name": "Alps Relegendable XDA",
    "brand": "Teal Technik",
    "tags": [
      "Blanks",
      "XDA Profile"
    ]
  },
  {
    "name": "MX Relegendable Stepped",
    "brand": "Teal Technik",
    "tags": [
      "Blanks"
    ]
  },
  {
    "name": "002.Chladni",
    "brand": "The Key Machine",
    "tags": []
  },
  {
    "name": "003.Rewind",
    "brand": "The Key Machine",
    "tags": []
  },
  {
    "name": "Interstellar",
    "brand": "Titan Nation",
    "tags": []
  },
  {
    "name": "Kaiju No. 8",
    "brand": "Titan Nation",
    "tags": []
  },
  {
    "name": "PrintStream",
    "brand": "Titan Nation",
    "tags": []
  },
  {
    "name": "Advantage360 PBT Blank Light Grey",
    "brand": "UPKB",
    "tags": [
      "PBT",
      "Blanks",
      "Split Keyboard",
      "Ortholinear"
    ]
  },
  {
    "name": "Frida",
    "brand": "Varmilo",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mac",
    "brand": "Varmilo",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Monet",
    "brand": "Varmilo",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mucha",
    "brand": "Varmilo",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Picasso",
    "brand": "Varmilo",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Van Gogh",
    "brand": "Varmilo",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Deep Space",
    "brand": "Varmilo x Hipyo Tech",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Bofo Caf\u00e9",
    "brand": "Vividkey",
    "tags": []
  },
  {
    "name": "Crush Series",
    "brand": "Wobkey",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Optimum",
    "brand": "Wooting",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "WS Amber",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "WS Cthulhu",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "WS GR Irish",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "WS Mizu",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "WS Yamanote Line",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "WS Stellar",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Handarbeige",
    "brand": "XMI",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Matcha Sakura",
    "brand": "XMI",
    "tags": [
      "PBT"
    ]
  },
  {
    "name": "Low Profile Shine-Through",
    "brand": "XVX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Topo IMD",
    "brand": "XVX",
    "tags": [
      "PBT"
    ]
  },
  {
    "name": "Candy Box",
    "brand": "A Design",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Candy Box",
    "brand": "Vividkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "CAD NO REDRAW",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "CAD NO REDRAW",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Minimalist"
    ]
  },
  {
    "name": "Lily of the Valley",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lily of the Valley",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Maorbeng Famicom",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Maorbeng Famicom",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Gamer"
    ]
  },
  {
    "name": "Matcha",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Matcha",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Matcha",
    "brand": "Osume",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PC Frosted",
    "brand": "ACGAM",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Minimalist"
    ]
  },
  {
    "name": "PC Frosted",
    "brand": "Cherry",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "Minimalist"
    ]
  },
  {
    "name": "Red Samurai",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Gamer",
      "Hiragana"
    ]
  },
  {
    "name": "Red Samurai",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Gamer",
      "Hiragana"
    ]
  },
  {
    "name": "Red Samurai",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Retro 9009",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Retro 9009",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Simple Black",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Simple Black",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Soyamilk",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Minimalist"
    ]
  },
  {
    "name": "Soyamilk",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist"
    ]
  },
  {
    "name": "Summer Weave",
    "brand": "ACGAM",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Summer Weave",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Black & Gold",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Black & Gold",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Carbon Retro",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Carbon Retro",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Chocolate",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Doubleshot",
      "Monochrome"
    ]
  },
  {
    "name": "Chocolate",
    "brand": "Maxkey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Mahjong",
    "brand": "Akko",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mahjong",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mahjong",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "DCS Vert",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Monochrome",
      "DCS Profile"
    ]
  },
  {
    "name": "SA 8010",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PBT",
    "brand": "Asus ROG",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Gamer"
    ]
  },
  {
    "name": "PBT",
    "brand": "Wuque Studio",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "MBK Engage",
    "brand": "FK Caps",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "PBS Aperture Priority",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "PBS Beige Blanks",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Blanks",
      "Minimalist"
    ]
  },
  {
    "name": "PBS Goblin Mode",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "PBS Modern Abacus",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PBS MV Classic",
    "brand": "Oblotzky Industries",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBS Strawberry Milk",
    "brand": "Keyreative",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Nekoccino",
    "brand": "Captain",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Nekoccino",
    "brand": "KCH",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Bow Classic",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Cosmic Galaxy",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Cosmic Galaxy",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cyber Developer",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk"
    ]
  },
  {
    "name": "Cyber Developer",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "Developer",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Developer",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dolch Blue",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dolch Blue",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dolch Blue",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dolch Pink",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dolch Pink",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dolch Pink",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Gray White Mint",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Gray White Mint",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Hacker Mint",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk"
    ]
  },
  {
    "name": "Hacker Mint",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "Hacker Mint",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "Luna",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Luna",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Luna",
    "brand": "Keyboard Science",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mio Milkshake",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mio Milkshake",
    "brand": "Keyboard Science",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Minimalist White (Japanese)",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Minimalist",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Minimalist White (Japanese)",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Minimalist",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "PhotoG",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "PhotoG",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "White Mint",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "White Mint",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "WoB",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "WoB",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "WoB (White on Black)",
      "DCS Profile"
    ]
  },
  {
    "name": "WoB",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "WoB",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "WoB",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "WoB",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "WoB",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "WoB",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro",
    "brand": "Cherry",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Retro",
    "brand": "Maxkey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dark Blush",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dark Blush",
    "brand": "Kinetic Labs",
    "tags": [
      "Polycarbonate",
      "Doubleshot",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "Wild Rose",
    "brand": "Chilkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Wild Rose",
    "brand": "Kinetic Labs",
    "tags": [
      "Polycarbonate",
      "Doubleshot",
      "Shine-through",
      "Cherry Profile"
    ]
  },
  {
    "name": "SA",
    "brand": "Coolkiller",
    "tags": [
      "Polycarbonate",
      "Blanks",
      "SA Profile",
      "Shine-through"
    ]
  },
  {
    "name": "SA",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "SA Profile"
    ]
  },
  {
    "name": "Beige",
    "brand": "DCS",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Beige",
    "brand": "JTK",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Heyball",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Heyball",
    "brand": "Keyboard Science",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Highlight Black",
    "brand": "Divinikey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "Highlight Black",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  },
  {
    "name": "Mio Yogurt",
    "brand": "Divinikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Mio Yogurt",
    "brand": "Keyboard Science",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Analog Dreams",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Analog Dreams",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Arctic",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Arctic",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Arctic",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Minimalist",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Awaken",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Awaken",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Gamer"
    ]
  },
  {
    "name": "Darling",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Darling",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Evil Dolch",
    "brand": "Diykeycap",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Evil Dolch",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Galaxy",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Galaxy",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Galaxy",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Lavender",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lavender",
    "brand": "Epomaker",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Shine-through",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Lavender",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Shoko",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Shoko",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Stargaze",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Stargaze",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Taro",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Taro",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tuzi",
    "brand": "Diykeycap",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Tuzi",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Ghost",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist",
      "Monochrome"
    ]
  },
  {
    "name": "Ghost",
    "brand": "KCA",
    "tags": [
      "Artisan",
      "Resin"
    ]
  },
  {
    "name": "Dolch",
    "brand": "Domikey",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dolch",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Dolch",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Dreamscape",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Soju",
    "brand": "ePBT",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Soju",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Hacker",
    "brand": "Fbb",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome",
      "Cyberpunk"
    ]
  },
  {
    "name": "Hacker",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "Aluminum",
    "brand": "Geon Works",
    "tags": [
      "Aluminum",
      "Artisan"
    ]
  },
  {
    "name": "Aluminum",
    "brand": "Kinetic Labs",
    "tags": [
      "Aluminum",
      "Shine-through",
      "OEM Profile"
    ]
  },
  {
    "name": "Camping",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Camping",
    "brand": "IQUNIX",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dots 2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Minimalist",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Dune",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Monochrome"
    ]
  },
  {
    "name": "Fuji",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Future Funk R2",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Cyberpunk",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Mictlán",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Parcel",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Reforged",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Sumi",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Cyrillic",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Cyrillic"
    ]
  },
  {
    "name": "Cyrillic",
    "brand": "Originative Co.",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cyrillic"
    ]
  },
  {
    "name": "Deku",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Deku",
    "brand": "KDS",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Haku",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Haku",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Monochrome"
    ]
  },
  {
    "name": "Honeywell & Co.",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Honeywell & Co.",
    "brand": "Originative Co.",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Muted Retro",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Muted Retro",
    "brand": "Originative Co.",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "Violet Alert",
    "brand": "GMK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Violet Alert",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Violet Alert",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "White on Black",
    "brand": "IFK",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "White on Black",
    "brand": "Maxkey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "WoB (White on Black)"
    ]
  },
  {
    "name": "DSS Carpinteria",
    "brand": "Signature Plastics",
    "tags": [
      "ABS",
      "Doubleshot",
      "Vibrant / Colorful",
      "DSS Profile"
    ]
  },
  {
    "name": "Hanami",
    "brand": "JTK",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile",
      "Vibrant / Colorful",
      "Hiragana",
      "Katakana"
    ]
  },
  {
    "name": "Chalk",
    "brand": "Joorkey",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Chalk",
    "brand": "KBDfans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile",
      "Vibrant / Colorful"
    ]
  },
  {
    "name": "Chalk",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Classic Gray",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans 1950",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage"
    ]
  },
  {
    "name": "PBTFans BoW",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans Retro Dark Lights R2",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cyberpunk",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBTFans WoB",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "WoB (White on Black)",
      "Cherry Profile"
    ]
  },
  {
    "name": "MV Terminal R2",
    "brand": "MVKB",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Black on White",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Black on White",
    "brand": "Maxkey",
    "tags": [
      "ABS",
      "Doubleshot",
      "SA Profile",
      "BoW (Black on White)"
    ]
  },
  {
    "name": "Helleborus",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Helleborus",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Motosu Lake",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "One More Rep",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Blue Black Yellow",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Vibrant / Colorful",
      "Cherry Profile"
    ]
  },
  {
    "name": "Camel",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Camel",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Iceberg OEM",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "OEM Profile"
    ]
  },
  {
    "name": "KSA Profile",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "KSA Profile"
    ]
  },
  {
    "name": "BoW",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "BoW",
    "brand": "Kinetic Labs",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "BoW",
    "brand": "PBTFans",
    "tags": [
      "PBT",
      "Doubleshot",
      "BoW (Black on White)",
      "Cherry Profile"
    ]
  },
  {
    "name": "Royal LSA",
    "brand": "Keychron",
    "tags": [
      "PBT",
      "Doubleshot",
      "LSA Profile"
    ]
  },
  {
    "name": "Bloom",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Bloom",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cherries",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Cherries",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Pumpkin Spice Latte",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Machinist",
    "brand": "Key Kobo",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Machinist",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "OHM",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "OHM",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro Mixed Lights R2",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Retro Mixed Lights R2",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Shirasagi",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Shirasagi",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Cherry Profile"
    ]
  },
  {
    "name": "Skidata Neo",
    "brand": "Key Kobo",
    "tags": [
      "ABS",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Skidata Neo",
    "brand": "KKB",
    "tags": [
      "PBT",
      "Doubleshot",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "Supsup SuperX White",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Shine-through"
    ]
  },
  {
    "name": "UV Drawing Multilingual",
    "brand": "Keyreative",
    "tags": [
      "ABS",
      "UV-Printed",
      "Hiragana",
      "Katakana",
      "Cyrillic"
    ]
  },
  {
    "name": "München Schwarz",
    "brand": "Lelelab",
    "tags": [
      "ABS",
      "Monochrome",
      "UV-Printed"
    ]
  },
  {
    "name": "Cymatics",
    "brand": "NuPhy x Suda",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Cherry Profile"
    ]
  },
  {
    "name": "Pudding",
    "brand": "Observer",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "Pudding",
    "brand": "Pantheon Keys",
    "tags": [
      "PBT",
      "Doubleshot",
      "Shine-through",
      "Pudding Keycaps"
    ]
  },
  {
    "name": "OTC 9009",
    "brand": "Oblotzky Industries",
    "tags": [
      "PBT",
      "Dye-sublimated",
      "Retro / Vintage",
      "Cherry Profile"
    ]
  },
  {
    "name": "PBT Frost",
    "brand": "Protozoa",
    "tags": [
      "PBT",
      "Blanks"
    ]
  },
  {
    "name": "PBT Frost (Dye-sub)",
    "brand": "Protozoa",
    "tags": [
      "PBT",
      "Dye-sublimated"
    ]
  }
];

async function seedKeycaps() {
  console.log('🌱 Seeding keycaps...');

  for (const keycapData of keycapsData) {
    await prisma.keycaps.upsert({
      where: { 
        name_brand: {
          name: keycapData.name,
          brand: keycapData.brand
        }
      },
      update: {},
      create: keycapData,
    });
  }

  console.log(`✅ Successfully seeded ${keycapsData.length} keycaps`);
}

async function main() {
  try {
    await seedKeycaps();
  } catch (error) {
    console.error('❌ Error seeding keycaps:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedKeycaps };
