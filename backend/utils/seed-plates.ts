import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const platesData = [
  {
    "name": "B-Stock 60% Top",
    "brand": "1upkeyboards",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "DIY 60% ANSI/Tsangan",
    "brand": "1upkeyboards",
    "tags": [
      "60%",
      "Tray Mount",
      "Carbon Fiber",
      "Brass",
      "Aluminum",
      "Steel / Stainless Steel",
      "POM",
      "ANSI Layout",
      "Tsangan"
    ]
  },
  {
    "name": "DIY 60% HHKB",
    "brand": "1upkeyboards",
    "tags": [
      "60%",
      "Tray Mount",
      "Carbon Fiber",
      "Brass",
      "HHKB Layout"
    ]
  },
  {
    "name": "Alpha Acrylic Switch",
    "brand": "42 Keebs",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Sandwich Mount",
      "Acrylic",
      "Wood"
    ]
  },
  {
    "name": "Discipline 65% ANSI/ISO FR4",
    "brand": "42 Keebs",
    "tags": [
      "65%",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Mysterium TKL ANSI/ISO FR4",
    "brand": "42 Keebs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Anodized Aluminum Metal Keyboard",
    "brand": "Adafruit Industries",
    "tags": [
      "60%",
      "Tray Mount",
      "Sandwich Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "3068B POM",
    "brand": "Akko",
    "tags": [
      "65%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Aalto",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "ANSI Layout",
      "ISO Layout",
      "HHKB Layout"
    ]
  },
  {
    "name": "AKB Vero R1",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "ANSI Layout",
      "ISO Layout",
      "HHKB Layout"
    ]
  },
  {
    "name": "FLX Virgo",
    "brand": "Antipode Studio",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "POM"
    ]
  },
  {
    "name": "Lilith",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "ANSI Layout",
      "ISO Layout",
      "HHKB Layout"
    ]
  },
  {
    "name": "Pneuma",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout",
      "HHKB Layout"
    ]
  },
  {
    "name": "GMMK Pro FR4",
    "brand": "AVX Works",
    "tags": [
      "75%",
      "Gasket Mount",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "KBD67 Lite FR4",
    "brand": "AVX Works",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "NK65 FR4",
    "brand": "AVX Works",
    "tags": [
      "65%",
      "Top Mount",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "Universal 60 FR4",
    "brand": "AVX Works",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "Charybdis Nano magnetic",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "Bolsalice",
    "brand": "Bolsa Supply",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "POM",
      "FR4"
    ]
  },
  {
    "name": "Midway60",
    "brand": "Bolsa Supply",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Capy60",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Evalice",
    "brand": "Bowl Keyboards",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "POM"
    ]
  },
  {
    "name": "Geass60",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Geass60 Revival",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Hakka Float",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "HHKB Layout"
    ]
  },
  {
    "name": "IDK60",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Tray Mount",
      "POM"
    ]
  },
  {
    "name": "OC-62",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "Carbon Fiber",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Aella",
    "brand": "Cannon Keys",
    "tags": [
      "75%",
      "Alice / Arisu",
      "Gasket Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM"
    ]
  },
  {
    "name": "Angel",
    "brand": "Cannon Keys",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Bakeneko60",
    "brand": "Cannon Keys",
    "tags": [
      "60%",
      "Gasket Mount",
      "FR4"
    ]
  },
  {
    "name": "Bakeneko65",
    "brand": "Cannon Keys",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "POM"
    ]
  },
  {
    "name": "Brutal V2 1800",
    "brand": "Cannon Keys",
    "tags": [
      "1800-Compact",
      "Top Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "Brass"
    ]
  },
  {
    "name": "Brutal V2 65%",
    "brand": "Cannon Keys",
    "tags": [
      "65%",
      "Top Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "Brutal60",
    "brand": "Cannon Keys",
    "tags": [
      "60%",
      "Top Mount",
      "Burger Mount",
      "FR4",
      "Carbon Fiber",
      "Tsangan"
    ]
  },
  {
    "name": "Chimera65",
    "brand": "Cannon Keys",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Cloudline",
    "brand": "Cannon Keys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Cypher",
    "brand": "Cannon Keys",
    "tags": [
      "1800-Compact",
      "Top Mount",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "FR4"
    ]
  },
  {
    "name": "DevastatingTKL",
    "brand": "Cannon Keys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "FR4"
    ]
  },
  {
    "name": "Gentoo",
    "brand": "Cannon Keys",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Malicious Ergo",
    "brand": "Cannon Keys",
    "tags": [
      "Alice / Arisu",
      "Top Mount",
      "POM",
      "FR4"
    ]
  },
  {
    "name": "Obliterated75",
    "brand": "Cannon Keys",
    "tags": [
      "75%",
      "Top Mount",
      "FR4"
    ]
  },
  {
    "name": "Rekt1800",
    "brand": "Cannon Keys",
    "tags": [
      "1800-Compact",
      "Top Mount",
      "FR4"
    ]
  },
  {
    "name": "Savage65",
    "brand": "Cannon Keys",
    "tags": [
      "65%",
      "Top Mount",
      "Burger Mount",
      "FR4"
    ]
  },
  {
    "name": "Vicious40",
    "brand": "Cannon Keys",
    "tags": [
      "40%",
      "Top Mount",
      "Burger Mount",
      "FR4"
    ]
  },
  {
    "name": "Acai",
    "brand": "cbkbd",
    "tags": [
      "40%",
      "Ortholinear",
      "FR4"
    ]
  },
  {
    "name": "Alice",
    "brand": "CBBPlanet",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "Eniigma Memento",
    "brand": "CBBPlanet",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "Space65",
    "brand": "CBBPlanet",
    "tags": [
      "65%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "Sunsetter POM",
    "brand": "Charue Design",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "ND75",
    "brand": "ChillKey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Top Mount",
      "FR4",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Blueberry65",
    "brand": "Chosfox",
    "tags": [
      "65%",
      "Gasket Mount",
      "Brass",
      "Polycarbonate",
      "Aluminum",
      "POM",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "CF81 / CF81 Pro / Leo80",
    "brand": "Chosfox",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "GameBuddy",
    "brand": "Clawsome Boards",
    "tags": [
      "Macropad",
      "3D Printed"
    ]
  },
  {
    "name": "CLS-3//65",
    "brand": "CLS Tech",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "CW88 / CW87",
    "brand": "Cruel World",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "FR4",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "7V POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Leaf Spring Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Bella POM (Hotswap)",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "Hotswap"
    ]
  },
  {
    "name": "D65 POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "D84 POM (Hotswap)",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "Hotswap"
    ]
  },
  {
    "name": "DZ60RGBV2 POM",
    "brand": "Custom KBD",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "GHS.RAR POM",
    "brand": "Custom KBD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "GMMK Pro POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Godspeed 75 POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "IKKI68 POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Jelly Epoch Hotswap POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "Hotswap",
      "ANSI Layout"
    ]
  },
  {
    "name": "Jelly Epoch Solder POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "Soldered",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBD67Lite POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBD67MK2 POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Keychron K2 POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Keychron Q1 POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Polaris POM",
    "brand": "Custom KBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM"
    ]
  },
  {
    "name": "Portico POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Primus POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "RAMA M65-B POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Sangeo60 POM",
    "brand": "Custom KBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM"
    ]
  },
  {
    "name": "Thera75 POM",
    "brand": "Custom KBD",
    "tags": [
      "75%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Tsukuyomi POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "U80 POM",
    "brand": "Custom KBD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Universal 60% 2.25U POM",
    "brand": "Custom KBD",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Universal 60% 2U POM",
    "brand": "Custom KBD",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Universal 65 POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Tray Mount",
      "POM"
    ]
  },
  {
    "name": "Vega Hotswap POM",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "Hotswap",
      "ANSI Layout"
    ]
  },
  {
    "name": "Wooting 60HE POM",
    "brand": "Custom KBD",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "XO K80 POM",
    "brand": "Custom KBD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Bubble75",
    "brand": "Daily Clack",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Chapter 1",
    "brand": "Daily Clack",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Tengu",
    "brand": "Daily Clack",
    "tags": [
      "60%",
      "Gasket Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Polycarbonate",
      "HHKB Layout"
    ]
  },
  {
    "name": "Tsukuyomi",
    "brand": "Daily Clack",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "Keychron Q1",
    "brand": "Dangkeebs",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Keychron Q2",
    "brand": "Dangkeebs",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Keychron Q3",
    "brand": "Dangkeebs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Keychron Q4",
    "brand": "Dangkeebs",
    "tags": [
      "60%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Keychron Q5",
    "brand": "Dangkeebs",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Keychron Q6",
    "brand": "Dangkeebs",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Keychron Q7",
    "brand": "Dangkeebs",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Keychron Q8",
    "brand": "Dangkeebs",
    "tags": [
      "65%",
      "Alice / Arisu",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "SixtyFive",
    "brand": "Deskhero",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBDfans 60% Polycarbonate",
    "brand": "Divinikey",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "KBDfans KBD67 Lite Polycarbonate",
    "brand": "Divinikey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Qwertykeys Neo Ergo",
    "brand": "Divinikey",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "Carbon Fiber"
    ]
  },
  {
    "name": "CSTM65",
    "brand": "DROP",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "POM",
      "Aluminum",
      "Carbon Fiber",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "CSTM80",
    "brand": "DROP",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "FR4",
      "POM",
      "Aluminum",
      "Carbon Fiber",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "SENSE75",
    "brand": "DROP",
    "tags": [
      "75%",
      "Gasket Mount",
      "FR4",
      "Carbon Fiber",
      "ANSI Layout"
    ]
  },
  {
    "name": "60%",
    "brand": "Epomaker",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate",
      "FR4",
      "Steel"
    ]
  },
  {
    "name": "Evo80 FR4",
    "brand": "Evoworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "Evo80 Polypropylene",
    "brand": "Evoworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "ANSI Layout"
    ]
  },
  {
    "name": "F1-88",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Sandwich Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "FR4"
    ]
  },
  {
    "name": "F1-8X",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "Sandwich Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "Brass",
      "Steel",
      "Carbon Fiber"
    ]
  },
  {
    "name": "F2-60",
    "brand": "Geon Works",
    "tags": [
      "60%",
      "Gasket Mount",
      "Plateless",
      "Aluminum",
      "HHKB Layout"
    ]
  },
  {
    "name": "F2-8X",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "FR4",
      "POM"
    ]
  },
  {
    "name": "FROG MINI",
    "brand": "Geon Works",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "FR4",
      "POM",
      "Polycarbonate",
      "HHKB Layout"
    ]
  },
  {
    "name": "FROG TKL",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "Steel / Stainless Steel",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Glare 65",
    "brand": "Geon Works",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "POM",
      "Polycarbonate",
      "FR4",
      "Brass",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Glare TKL",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "POM",
      "Polycarbonate",
      "FR4",
      "Carbon Fiber"
    ]
  },
  {
    "name": "VENOM 60 HE",
    "brand": "Geon Works",
    "tags": [
      "60%",
      "Tray Mount",
      "Top Mount",
      "FR4",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Venom 60 MX",
    "brand": "Geon Works",
    "tags": [
      "60%",
      "Tray Mount",
      "Top Mount",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "Venom TKL HE",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "W1-AT",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "POM",
      "Carbon Fiber",
      "ANSI Layout"
    ]
  },
  {
    "name": "GMMK 3",
    "brand": "Glorious",
    "tags": [
      "65%",
      "75%",
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "GMMK Numpad",
    "brand": "Glorious",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Brass",
      "Polycarbonate"
    ]
  },
  {
    "name": "GMMK PRO",
    "brand": "Glorious",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Think6.5 v3",
    "brand": "Graystudio",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Polaris POM Pro",
    "brand": "Green Door Geeks",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM"
    ]
  },
  {
    "name": "Space80",
    "brand": "Green Door Geeks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Vega POM Pro",
    "brand": "Green Door Geeks",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "HIBIKI",
    "brand": "Hibi MX",
    "tags": [
      "65%",
      "Top Mount",
      "Polycarbonate",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Alice FR4 Three-Quarter",
    "brand": "Hineybush",
    "tags": [
      "Alice / Arisu",
      "FR4"
    ]
  },
  {
    "name": "FR4 Full MX",
    "brand": "Hineybush",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "FR4 Half MX",
    "brand": "Hineybush",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "H87a/H88a FR4 Full",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "H87a/H88a FR4 Half",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Derivative",
    "brand": "HypeKeyboards",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "ABS"
    ]
  },
  {
    "name": "Jane - In-stock",
    "brand": "HypeKeyboards",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Elongate",
    "brand": "iLumKB",
    "tags": [
      "1800-Compact",
      "Top Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "KONEKO60 FR4",
    "brand": "iLumKB",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "Simpler60",
    "brand": "iLumKB",
    "tags": [
      "60%",
      "Gasket Mount",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Nature 80",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Striker 80",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "FR4",
      "Aluminum",
      "Polycarbonate",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "ZONEX 75",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Gasket Mount",
      "FR4",
      "POM",
      "Aluminum",
      "Polycarbonate",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "60% Polycarbonate",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "65% (Generic)",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Polycarbonate",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Agar",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Hotswap"
    ]
  },
  {
    "name": "D65 POM Pro",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "Hotswap"
    ]
  },
  {
    "name": "DZ60 CNC 60%",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "KBD67 Lite Custom",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Carbon Fiber",
      "Aluminum",
      "Polycarbonate",
      "Brass",
      "FR4",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "KBD67 Lite Polycarbonate",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBD67 MKII Universal",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Top Mount",
      "Carbon Fiber",
      "POM",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "KBD75 Aluminum B",
    "brand": "KBDfans",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBD75 V1/V2 Brass",
    "brand": "KBDfans",
    "tags": [
      "75%",
      "Top Mount",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBD75 v3.1 Polycarbonate",
    "brand": "KBDfans",
    "tags": [
      "75%",
      "Top Mount",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "KBD8X MKII POM Pro",
    "brand": "KBDfans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM"
    ]
  },
  {
    "name": "KBD8X MKIII",
    "brand": "KBDfans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Maja v2 POM",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Alice / Arisu",
      "Gasket Mount",
      "POM",
      "Hotswap"
    ]
  },
  {
    "name": "Odin 75",
    "brand": "KBDfans",
    "tags": [
      "75%",
      "Leaf Spring Mount",
      "Polycarbonate",
      "FR4",
      "Hotswap"
    ]
  },
  {
    "name": "Odin V2 Polycarbonate",
    "brand": "KBDfans",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap"
    ]
  },
  {
    "name": "TET",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Numpad",
      "Gasket Mount",
      "Polycarbonate",
      "Aluminum",
      "FR4",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Tiger 80 POM Pro",
    "brand": "KBDfans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "POM"
    ]
  },
  {
    "name": "Tofu60 2.0",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Top Mount",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Carbon Fiber",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Tofu60 Redux",
    "brand": "KBDfans",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Tofu65 2.0 POM",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "Flex Cuts"
    ]
  },
  {
    "name": "Tofu65 POM",
    "brand": "KBDfans",
    "tags": [
      "65%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Tofu84 75% Aluminum",
    "brand": "KBDfans",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "FR4 60%",
    "brand": "KBnordic",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "BFO-9000",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "DSP40 FR4",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Tray Mount",
      "FR4",
      "Ortholinear"
    ]
  },
  {
    "name": "FoldKB Aluminum",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Iris PE (Phoenix Edition)",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "Aluminum",
      "FR4"
    ]
  },
  {
    "name": "Levinson Keyboard",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "Nyquist",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Quefrency FR4",
    "brand": "Keeb.io",
    "tags": [
      "60%",
      "65%",
      "Split Keyboard",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "Sinc FR4",
    "brand": "Keeb.io",
    "tags": [
      "75%",
      "Split Keyboard",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "Dougal",
    "brand": "Keebcats",
    "tags": [
      "65%",
      "Tray Mount",
      "FR4",
      "Carbon Fiber",
      "POM",
      "Aluminum",
      "Brass",
      "ANSI Layout",
      "ISO Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "Moose",
    "brand": "Keebcats",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "Scout",
    "brand": "Keebcats",
    "tags": [
      "60%",
      "Tray Mount",
      "Brass",
      "Aluminum",
      "Carbon Fiber",
      "FR4",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "ErgoDash Mini v1.1 FR4 Switch",
    "brand": "Keebd",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "ErgoDash v1.2 FR4 Switch",
    "brand": "Keebd",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "Rhymestone FR4 Switch",
    "brand": "Keebd",
    "tags": [
      "Numpad",
      "Split Keyboard",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "FreebirdTKL",
    "brand": "KeebsForAll",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "POM",
      "Hotswap",
      "Soldered",
      "ISO Layout"
    ]
  },
  {
    "name": "KFA 60% Universal Aluminum REV2",
    "brand": "KeebsForAll",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "KFA 60% Universal Brass",
    "brand": "KeebsForAll",
    "tags": [
      "60%",
      "Tray Mount",
      "Brass"
    ]
  },
  {
    "name": "KFA 60% Universal POM & FR4",
    "brand": "KeebsForAll",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "FR4"
    ]
  },
  {
    "name": "QK60/QK65",
    "brand": "KeebsForAll",
    "tags": [
      "60%",
      "65%",
      "Gasket Mount",
      "ABS"
    ]
  },
  {
    "name": "Nasu Spare",
    "brand": "Keebwerk",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Brass",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Paragon Keyboard",
    "brand": "Keebwerk",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Manta",
    "brand": "Keybay.tech",
    "tags": [
      "65%",
      "Gasket Mount",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q0",
    "brand": "Keychron",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Q1 / Q1 Pro / Q1 MAX",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q10",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q12",
    "brand": "Keychron",
    "tags": [
      "1800-Compact",
      "Southpaw",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Q2 / Q2 Pro / Q2 MAX",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q3 / Q3 Pro / Q3 MAX",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q4 / Q4 Pro",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q5 / Q5 Pro",
    "brand": "Keychron",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q6 / Q6 Pro",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q7",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Q8",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Q9",
    "brand": "Keychron",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Keychron Q1 Brass",
    "brand": "Keycrox",
    "tags": [
      "75%",
      "Gasket Mount",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "No. 1/60",
    "brand": "Keycult",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "No. 1/65",
    "brand": "Keycult",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "No. 1/TKL",
    "brand": "Keycult",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "No. 2/65",
    "brand": "Keycult",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "No. 2/TKL",
    "brand": "Keycult",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate"
    ]
  },
  {
    "name": "No. 2",
    "brand": "Keycult",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "Corne (Helidox)",
    "brand": "Keyhive",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Novelkeys NK65 POM",
    "brand": "Keyboard Kustoms",
    "tags": [
      "65%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "NovelKeys NK87 POM",
    "brand": "Keyboard Kustoms",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Constellation (1.5mm)",
    "brand": "Keyboard Treehouse",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "Sandwich Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Constellation (4mm)",
    "brand": "Keyboard Treehouse",
    "tags": [
      "65%",
      "Sandwich Mount",
      "Aluminum",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Kangaroo FR4",
    "brand": "Keyboard Treehouse",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Southpaw",
      "Top Mount",
      "Gasket Mount",
      "FR4"
    ]
  },
  {
    "name": "CHLX 60% FR4 Half",
    "brand": "Keyspresso",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4",
      "ANSI Layout",
      "Tsangan",
      "Split Spacebar"
    ]
  },
  {
    "name": "Advantage2 / Advantage360 POM",
    "brand": "Kinesis",
    "tags": [
      "Split Keyboard",
      "POM"
    ]
  },
  {
    "name": "65%",
    "brand": "Kiwi Keebs",
    "tags": [
      "65%",
      "Tray Mount",
      "Brass",
      "Aluminum",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "60% Aluminum (GH60/Poker)",
    "brand": "kprepublic",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "60% Aluminum/Carbon Fiber (XD60/XD64)",
    "brand": "kprepublic",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "60% PC Plastic",
    "brand": "kprepublic",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Alps Stainless Steel (XD75)",
    "brand": "kprepublic",
    "tags": [
      "60%",
      "Ortholinear",
      "Tray Mount",
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "BM16s Stainless Steel",
    "brand": "kprepublic",
    "tags": [
      "Macropad",
      "Tray Mount",
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "BM43A Stainless Steel",
    "brand": "kprepublic",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "BM68 Stainless Steel",
    "brand": "kprepublic",
    "tags": [
      "65%",
      "Tray Mount",
      "Steel / Stainless Steel",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Carbon Fiber (BM43/JJ40/BM40)",
    "brand": "kprepublic",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Carbon Fiber (Daisy 40%)",
    "brand": "kprepublic",
    "tags": [
      "40%",
      "Tray Mount",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Multi-Layout Brass",
    "brand": "kprepublic",
    "tags": [
      "Tray Mount",
      "Brass",
      "ISO Layout"
    ]
  },
  {
    "name": "XD68 Carbon Fiber",
    "brand": "kprepublic",
    "tags": [
      "65%",
      "Tray Mount",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "XD84/eepw84",
    "brand": "kprepublic",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Steel / Stainless Steel",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "HE Aluminium (F1-8X, F2-84, Frog, Glare, Tiger 80)",
    "brand": "Ktechs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "40% (bm43)",
    "brand": "Le Clavier",
    "tags": [
      "40%",
      "Tray Mount",
      "Steel / Stainless Steel",
      "Carbon Fiber",
      "Ortholinear"
    ]
  },
  {
    "name": "60% Aluminum (GH60)",
    "brand": "Le Clavier",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "LUMINKEY60 Pro",
    "brand": "LUMINKEY",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "FR4"
    ]
  },
  {
    "name": "LUMINKEY65",
    "brand": "LUMINKEY",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "FR4",
      "ISO Layout"
    ]
  },
  {
    "name": "LUMINKEY80",
    "brand": "LUMINKEY",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "FR4"
    ]
  },
  {
    "name": "LUMINKEY98",
    "brand": "LUMINKEY",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Aluminum",
      "FR4"
    ]
  },
  {
    "name": "Lumino75",
    "brand": "LUMINKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "FR4"
    ]
  },
  {
    "name": "Moonlight 60 Extra",
    "brand": "Malvix Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "POM",
      "Hotswap"
    ]
  },
  {
    "name": "Matrix",
    "brand": "Matrix",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "MK Phantom TKL",
    "brand": "Mechanical Keyboards",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Steel / Stainless Steel",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "MK Planck EOTW",
    "brand": "Mechanical Keyboards",
    "tags": [
      "40%",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "MK Point65",
    "brand": "Mechanical Keyboards",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Brass",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "MK Universal 108 Key",
    "brand": "Mechanical Keyboards",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Steel / Stainless Steel",
      "ANSI Layout"
    ]
  },
  {
    "name": "60% Universal ALU",
    "brand": "Mechboard.co.uk",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "60% Mounting",
    "brand": "Mekanisk",
    "tags": [
      "60%",
      "Tray Mount",
      "Brass",
      "Aluminum",
      "POM",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "65% Mounting",
    "brand": "Mekanisk",
    "tags": [
      "65%",
      "Tray Mount",
      "Brass",
      "Aluminum",
      "POM",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Zoom TKL",
    "brand": "Meletrix",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate"
    ]
  },
  {
    "name": "Zoom65 V2",
    "brand": "Meletrix",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Zoom65 V3",
    "brand": "Meletrix",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Zoom75",
    "brand": "Meletrix",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "ZoomPad",
    "brand": "Meletrix",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "POM"
    ]
  },
  {
    "name": "Cloudline V2",
    "brand": "Minokeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate"
    ]
  },
  {
    "name": "Neo75",
    "brand": "Minokeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Carbon Fiber",
      "FR4",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Protagonist",
    "brand": "Minokeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM"
    ]
  },
  {
    "name": "Eighty",
    "brand": "Mode",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Envoy",
    "brand": "Mode",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "POM",
      "Aluminum",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "SixtyFive / Encore",
    "brand": "Mode",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "FR4",
      "POM",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Sonnet",
    "brand": "Mode",
    "tags": [
      "75%",
      "Top Mount",
      "FR4",
      "Polycarbonate",
      "POM",
      "Aluminum",
      "Carbon Fiber",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Tempo",
    "brand": "Mode",
    "tags": [
      "60%",
      "Top Mount",
      "FR4",
      "POM",
      "Aluminum",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "ZOO65 FR4",
    "brand": "Momoka",
    "tags": [
      "65%",
      "Gasket Mount",
      "FR4",
      "Hotswap"
    ]
  },
  {
    "name": "Jaguar V2",
    "brand": "Monokei",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Kei v2 MX",
    "brand": "Monokei",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Kage",
    "brand": "Monokei x Hand Engineering",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Polycarbonate",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "XO v2 / K80",
    "brand": "Monstargear",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Brass",
      "Aluminum",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "MKC75",
    "brand": "Mykeyclub",
    "tags": [
      "75%",
      "Top Mount",
      "Gasket Mount",
      "FR4",
      "Polycarbonate",
      "Aluminum",
      "POM",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Macro",
    "brand": "Neo Macro",
    "tags": [
      "Macropad",
      "Sandwich Mount",
      "Carbon Fiber"
    ]
  },
  {
    "name": "60% Brass (GH60/GK61)",
    "brand": "Newegg",
    "tags": [
      "60%",
      "Tray Mount",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "CLASSIC-TKL",
    "brand": "NovelKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Titanium"
    ]
  },
  {
    "name": "Tidbit Numpad",
    "brand": "Nullbits",
    "tags": [
      "Numpad",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "Gem80",
    "brand": "NuPhy",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "POM",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "Kick75",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Nova65 Polycarbonate Switch",
    "brand": "Odin Gaming",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Aurora65 Switch",
    "brand": "Odin PC",
    "tags": [
      "65%",
      "Gasket Mount",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Bauer Lite",
    "brand": "Omnitype",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Carbon Fiber",
      "Aluminum",
      "Brass",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "Duality TKL",
    "brand": "Prestige Keys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "POM",
      "Polycarbonate",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Meridian",
    "brand": "Prime Keyboards",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Neo Ergo",
    "brand": "QwertyKeys",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Carbon Fiber",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Neo65",
    "brand": "QwertyKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Neo70",
    "brand": "QwertyKeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Neo75 Cu",
    "brand": "QwertyKeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "FR4",
      "POM",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK100",
    "brand": "QwertyKeys",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "FR4",
      "POM",
      "Polycarbonate",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK101",
    "brand": "QwertyKeys",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Top Mount",
      "FR4",
      "Aluminum",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK60",
    "brand": "QwertyKeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "POM",
      "Polycarbonate",
      "Carbon Fiber",
      "ABS",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK65 R2",
    "brand": "QwertyKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK65",
    "brand": "QwertyKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK65 v2 Classic",
    "brand": "QwertyKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "FR4",
      "POM",
      "Polycarbonate",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK65 v2",
    "brand": "QwertyKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "FR4",
      "POM",
      "Polycarbonate",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK75",
    "brand": "QwertyKeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK75N",
    "brand": "QwertyKeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "POM",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK80",
    "brand": "QwertyKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "QK80 Mk2",
    "brand": "QwertyKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "THERMAL",
    "brand": "RAMA WORKS",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Aluminum",
      "ANSI Layout",
      "HHKB Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "U80-A SEQ2",
    "brand": "RAMA WORKS",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "ZENITH",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "POM",
      "ANSI Layout",
      "Soldered"
    ]
  },
  {
    "name": "Rescue Trucks",
    "brand": "Ringerkeys",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "FR4",
      "Split Spacebar",
      "ISO Layout"
    ]
  },
  {
    "name": "60% Alps AEK FR4",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "60% MX Universal FR4",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "PLA60 FR4",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4",
      "HHKB Layout",
      "Tsangan",
      "Split Spacebar"
    ]
  },
  {
    "name": "PLA65 FR4",
    "brand": "RNDKBD",
    "tags": [
      "65%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "PLA75 FR4 Hotswap",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "Tray Mount",
      "FR4",
      "Hotswap"
    ]
  },
  {
    "name": "PLA75 FR4 Universal",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "Tray Mount",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Boston",
    "brand": "RNDKBD x Pylon",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "Salvation",
    "brand": "Salvun",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Aluminum",
      "Brass",
      "FR4",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Bridge75",
    "brand": "Shortcut Studio",
    "tags": [
      "75%",
      "Top Mount",
      "FR4",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "Unikorn R2.2",
    "brand": "SingaKBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "GK61 Keyboard",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4",
      "Polycarbonate",
      "Steel",
      "Aluminum",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "GK68 Keyboard",
    "brand": "Skyloong",
    "tags": [
      "65%",
      "Tray Mount",
      "FR4",
      "Polycarbonate",
      "Steel",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "GK75 Keyboard",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "FR4",
      "Polycarbonate",
      "Steel",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "GK84 Keyboard",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Tray Mount",
      "Steel",
      "Aluminum",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "GK96 Keyboard",
    "brand": "Skyloong",
    "tags": [
      "1800-Compact",
      "Tray Mount",
      "FR4",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "GK980 Keyboard",
    "brand": "Skyloong",
    "tags": [
      "1800-Compact",
      "Tray Mount",
      "FR4",
      "Polycarbonate",
      "Steel",
      "ANSI Layout",
      "Split Spacebar"
    ]
  },
  {
    "name": "Iron 165/180",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan"
    ]
  },
  {
    "name": "IRON Alice",
    "brand": "Smith + Rune",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Carbon Fiber",
      "ANSI Layout"
    ]
  },
  {
    "name": "IRON160",
    "brand": "Smith + Rune",
    "tags": [
      "60%",
      "Gasket Mount",
      "FR4",
      "Aluminum",
      "Carbon Fiber",
      "Polycarbonate",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "IRON165",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Carbon Fiber",
      "ANSI Layout",
      "Tsangan"
    ]
  },
  {
    "name": "Elora rev 2 Set",
    "brand": "Splitkb.com",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "Halcyon Corne Set",
    "brand": "Splitkb.com",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "Halcyon Ferris Set",
    "brand": "Splitkb.com",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "Halcyon Lily58 Set",
    "brand": "Splitkb.com",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "Kyria rev 3 Set",
    "brand": "Splitkb.com",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "Kyria rev 4 Set",
    "brand": "Splitkb.com",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "FR4",
      "Aluminum"
    ]
  },
  {
    "name": "TAC-K1",
    "brand": "TacWorks",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "910 / Haus",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "910 v2 ME",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "Jane v2 / v2 CE / v2 ME",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "Think6.5v2 UHMWPE",
    "brand": "Think",
    "tags": [
      "65%",
      "Gasket Mount",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Wooting 60HE",
    "brand": "Toronto KeyboardMan",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Wooting 80HE",
    "brand": "Toronto KeyboardMan",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "Unikorn",
    "brand": "Unikorn",
    "tags": [
      "60%",
      "Gasket Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4"
    ]
  },
  {
    "name": "60% ANSI/ISO",
    "brand": "Upgrade Keyboards",
    "tags": [
      "60%",
      "Tray Mount",
      "Brass",
      "Aluminum",
      "Carbon Fiber",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "65% Universal",
    "brand": "Upgrade Keyboards",
    "tags": [
      "65%",
      "Tray Mount",
      "Brass",
      "Aluminum",
      "Polycarbonate",
      "ANSI Layout"
    ]
  },
  {
    "name": "KBD75",
    "brand": "Upgrade Keyboards",
    "tags": [
      "75%",
      "Top Mount",
      "Brass",
      "Aluminum"
    ]
  },
  {
    "name": "POM 60% ANSI",
    "brand": "Upgrade Keyboards",
    "tags": [
      "60%",
      "Tray Mount",
      "POM",
      "ANSI Layout"
    ]
  },
  {
    "name": "POM 65%",
    "brand": "Upgrade Keyboards",
    "tags": [
      "65%",
      "Tray Mount",
      "POM"
    ]
  },
  {
    "name": "Tofu 84",
    "brand": "Upgrade Keyboards",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Venn65",
    "brand": "Venn",
    "tags": [
      "65%",
      "Gasket Mount",
      "POM",
      "Polycarbonate",
      "Aluminum",
      "Steel / Stainless Steel",
      "Brass",
      "Carbon Fiber",
      "FR4",
      "ANSI Layout"
    ]
  },
  {
    "name": "Model M SSK Aluminum",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "ANSI Layout"
    ]
  },
  {
    "name": "Model M SSK Brass",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Brass",
      "ANSI Layout"
    ]
  },
  {
    "name": "Wind X R1",
    "brand": "Wind Studio",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "POM",
      "Carbon Fiber",
      "Polycarbonate"
    ]
  },
  {
    "name": "Wind X65",
    "brand": "Wind Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Carbon Fiber",
      "POM"
    ]
  },
  {
    "name": "60HE PC Switch Kit",
    "brand": "Wooting",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "BOOG75 HE Module kit",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Ikki68 Aurora",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "FR4",
      "Polycarbonate",
      "POM",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Zoom75 TIGA",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "POM",
      "FR4",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "60% Brass",
    "brand": "YINGHUA",
    "tags": [
      "60%",
      "Tray Mount",
      "Brass",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "ASCII-F",
    "brand": "Zen Clack",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Polycarbonate",
      "FR4",
      "Aluminum"
    ]
  },
];

async function seedPlates() {
  console.log('🌱 Seeding plates...');

  for (const plateData of platesData) {
    await prisma.plate.upsert({
      where: { 
        name_brand: {
          name: plateData.name,
          brand: plateData.brand
        }
      },
      update: {},
      create: plateData,
    });
  }

  console.log(`✅ Successfully seeded ${platesData.length} plates`);
}

async function main() {
  try {
    await seedPlates();
  } catch (error) {
    console.error('❌ Error seeding plates:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedPlates };