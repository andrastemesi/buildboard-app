import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const pcbsData = [
  {
    "name": "1UP RGB 60% HTE",
    "brand": "1UpKeyboards",
    "tags": [
      "60%",
      "HHKB Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "pi60",
    "brand": "1UpKeyboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "ISO Layout",
      "Tsangan",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Split Spacebar"
    ]
  },
  {
    "name": "pi60 HSE",
    "brand": "1UpKeyboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible",
      "RGB Underglow"
    ]
  },
  {
    "name": "pi60 RGB V2",
    "brand": "1UpKeyboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB",
      "RGB Underglow"
    ]
  },
  {
    "name": "Zlant",
    "brand": "1UpKeyboards",
    "tags": [
      "40%",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KeebsRGB",
    "brand": "Acheron Project",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Constellation EC",
    "brand": "AEBoards",
    "tags": [
      "65%",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Constellation (rev. 3)",
    "brand": "AEBoards",
    "tags": [
      "65%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "EXT65 V2",
    "brand": "AEBoards",
    "tags": [
      "65%",
      "Southpaw",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "OLED Screen",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Satellite EC Upgrade Kit",
    "brand": "AEBoards",
    "tags": [
      "65%",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Satellite",
    "brand": "AEBoards",
    "tags": [
      "65%",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Valor",
    "brand": "AEBoards",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Kangaroo",
    "brand": "AEBoards / Impulse Boards",
    "tags": [
      "Southpaw",
      "Full-size / 100%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Breeze",
    "brand": "Afternoon Labs",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Lily",
    "brand": "Ai03",
    "tags": [
      "60%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ACR Pro Alice Plus Extra",
    "brand": "Akko",
    "tags": [
      "Alice / Arisu",
      "Hotswap"
    ]
  },
  {
    "name": "MOD007 Flex-Cut",
    "brand": "Akko",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Flex Cuts"
    ]
  },
  {
    "name": "CYBERBOARD R2 Hotswap",
    "brand": "Angry Miao",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Bluetooth / Wireless",
      "Cyberpunk"
    ]
  },
  {
    "name": "Aalto",
    "brand": "Antipode Studio",
    "tags": [
      "65%",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AKB Vero r1 - Extra",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AKB Vero v2",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Pneuma",
    "brand": "Antipode Studio",
    "tags": [
      "60%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Haven65",
    "brand": "Atelier Haven",
    "tags": [
      "65%",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Charybdis Set",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Dilemma Set",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bolsalice Replacement",
    "brand": "Bolsa Supply",
    "tags": [
      "Alice / Arisu",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Midway60 Replacement",
    "brand": "Bolsa Supply",
    "tags": [
      "60%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Capy60 R2",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Compact Ergo",
    "brand": "Bowl Keyboards",
    "tags": [
      "Alice / Arisu",
      "Southpaw",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Candy87 Hotswap ISO",
    "brand": "CandyKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CK60i Solder",
    "brand": "CandyKeys",
    "tags": [
      "60%",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AN-C v2 60%",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Altair & Altair-X",
    "brand": "CannonKeys",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bakeneko60 Extra",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bakeneko65 Extra",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BakenekoGO",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Bastion 60%",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bastion 65%",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bastion 75%",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bastion TKL",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Brutal V2 1800",
    "brand": "CannonKeys",
    "tags": [
      "1800-Compact",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Brutal V2 65%",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DevastatingTKL",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Instant60",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Malicious Ergo",
    "brand": "CannonKeys",
    "tags": [
      "Alice / Arisu",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Obliterated75",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Promise87 P1 (WKL)",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Promise87 P2 (WK)",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Promise87 P3 (Solder)",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Promise87 P4 (Wireless)",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Rekt1800",
    "brand": "CannonKeys",
    "tags": [
      "1800-Compact",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Savage65",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Vicious40",
    "brand": "CannonKeys",
    "tags": [
      "40%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "JD40 Mk. II",
    "brand": "Carpe Keyboards",
    "tags": [
      "40%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Acai",
    "brand": "cbkbd",
    "tags": [
      "40%",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BaulT",
    "brand": "cbkbd",
    "tags": [
      "40%",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Coffeevan",
    "brand": "cbkbd",
    "tags": [
      "40%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QAZ",
    "brand": "cbkbd",
    "tags": [
      "40%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Discipline",
    "brand": "CFTKB",
    "tags": [
      "65%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Mysterium",
    "brand": "CFTKB",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Custom",
    "brand": "Clawsome Boards",
    "tags": [
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Axe 60 Extra Hotswap",
    "brand": "ClickClack",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DZ60 rev. 3.0",
    "brand": "DZTech",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ASCII-F",
    "brand": "Enomooshiki",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Su64 HE Module",
    "brand": "Everglide",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "ErgoDox FT",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "REDOX",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "REDOX Wireless",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Fancy60 RGB Hot Swap",
    "brand": "Fancy Customs",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hotswap Kyuu/Vega",
    "brand": "FJLabs",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Split Spacebar",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GT60 Pro",
    "brand": "Gateron",
    "tags": [
      "60%",
      "ANSI Layout"
    ]
  },
  {
    "name": "ApolloH Hotswap",
    "brand": "Geonworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "F2-60",
    "brand": "Geonworks",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "FM60",
    "brand": "Geonworks",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Fuyu 8k Solderable",
    "brand": "Geonworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Galatea TKL",
    "brand": "Geonworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Glare 65",
    "brand": "Geonworks",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Venom 60 HE",
    "brand": "Geonworks",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "Venom 80 MX",
    "brand": "Geonworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Venom TKL HE",
    "brand": "Geonworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "VENOM MX",
    "brand": "Geonworks",
    "tags": [
      "60%",
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GMMK Numpad South-Facing",
    "brand": "Glorious",
    "tags": [
      "Numpad",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "NerD TKL",
    "brand": "GON",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Soldered"
    ]
  },
  {
    "name": "Think6.5 v3",
    "brand": "Graystudio",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CHOPPER - WT40-H1 HIBI",
    "brand": "Hibi MX",
    "tags": [
      "40%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h60 JST",
    "brand": "Hineybush",
    "tags": [
      "60%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h60 USB",
    "brand": "Hineybush",
    "tags": [
      "60%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h87a North",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h87a South",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h87c North",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h87c South",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "H87nu",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h88",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h88 Thin",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h88c North",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "h88c South",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "H88nu",
    "brand": "Hineybush",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tilly 60 Tri-mode Hotswap ANSI",
    "brand": "IQUNIX",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Tilly 60 Wired Hotswap",
    "brand": "IQUNIX",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Cloudline V2",
    "brand": "JJW",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Paladin64 60% ALPS",
    "brand": "KapCave",
    "tags": [
      "60%",
      "Soldered"
    ]
  },
  {
    "name": "PaladinPad Numpad",
    "brand": "KapCave",
    "tags": [
      "Numpad",
      "Soldered"
    ]
  },
  {
    "name": "DZ60 V2 Flex-Cut",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "DZ60 V3",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DZ60RGB V2 Hotswap",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DZ60RGB-ANSI V2",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DZ60RGB-WKL",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DZ65 RGB V2 Hotswap",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DZ65 RGB V3",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "KBD67 rev. 2",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD75 rev. 2.0",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD75 Hotswap",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD8X MKIII",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Odin R4",
    "brand": "KBDFans",
    "tags": [
      "1800-Compact",
      "Hotswap",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "PAVLOV",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Redux 60 RGB ANSI",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "TACO",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tofu60 2.0",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "ISO Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tofu65 2.0",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible",
      "Per-Key RGB",
      "RGB Underglow"
    ]
  },
  {
    "name": "NORDIC60",
    "brand": "KBnordic",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rhino Pad",
    "brand": "Kea Workshop",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Amoeba Single-Switch",
    "brand": "Keeb.io",
    "tags": [
      "Macropad",
      "Soldered"
    ]
  },
  {
    "name": "BAMFK-1",
    "brand": "Keeb.io",
    "tags": [
      "Macropad",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BDN9 Rev. 2",
    "brand": "Keeb.io",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BFO-9000",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Full-size / 100%",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Big Switch",
    "brand": "Keeb.io",
    "tags": [
      "Macropad",
      "Soldered"
    ]
  },
  {
    "name": "Chocopad Rev. 2",
    "brand": "Keeb.io",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DSP40",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Iris CE",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Iris Rev. 8",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nyquist/Levinson Rev. 5",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "60%",
      "Split Keyboard",
      "Ortholinear",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Quefrency Rev. 5",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "65%",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Sinc Rev. 4",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "75%",
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WTF60",
    "brand": "Keeb.io",
    "tags": [
      "60%",
      "Southpaw",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Denis 60%",
    "brand": "KeebCats x CutieClub",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Dougal 65%",
    "brand": "KeebCats x CutieClub",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Freebird 60% Hot-Swap (Rev2)",
    "brand": "KeebsForAll",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Freebird Numpad Pro",
    "brand": "KeebsForAll",
    "tags": [
      "Numpad",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Freebird TKL",
    "brand": "KeebsForAll",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "nano. slider",
    "brand": "Keebwerk",
    "tags": [
      "Macropad",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Paragon",
    "brand": "Keebwerk",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Swiss Cheeseboard",
    "brand": "Keebwerk",
    "tags": [
      "60%",
      "HHKB Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Blank Slate",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CRKBD (Corne) Choc Hotswap",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CRKBD (Corne) MX Hotswap",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DASBOB Split",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Draculad Split",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ErgoDash Split",
    "brand": "Keycapsss",
    "tags": [
      "75%",
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "FAW36 Ortholinear Split",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Gherkin",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Hummingbird",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Soldered",
      "Low Profile / Choc",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Kimiko Rev2 Split",
    "brand": "Keycapsss",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "LeChiffre STM32",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Ortholinear",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lily58L Split",
    "brand": "Keycapsss",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Piantor Split",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Sweep (Ferris Fork) Split",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Soldered",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Urchin (Sweep Fork) Split",
    "brand": "Keycapsss",
    "tags": [
      "40%",
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "No. 1 / 60",
    "brand": "Keycult",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba Graphite (60%)",
    "brand": "Keycult",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba Graphite (65%)",
    "brand": "Keycult",
    "tags": [
      "65%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba Graphite (TKL)",
    "brand": "Keycult",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT60-A",
    "brand": "Keycult",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT60-H1",
    "brand": "Keycult",
    "tags": [
      "60%",
      "HHKB Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT80-A",
    "brand": "Keycult",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zero",
    "brand": "Keycult",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "WT65-A",
    "brand": "Keycult x Wilba.tech",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
  ]
  },
  {
    "name": "WT65-H1",
    "brand": "Keycult x Wilba.tech",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT80-BC",
    "brand": "Keycult x Wilba.tech",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KEYGEM 60% ANSI with ISO Enter",
    "brand": "Keygem",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KEYGEM 65% ANSI with ISO Enter",
    "brand": "Keygem",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PORTICO75",
    "brand": "Keygem",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TF60 RGB v1",
    "brand": "Keygem",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "May Pad",
    "brand": "Keyhive",
    "tags": [
      "Macropad",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nightmare",
    "brand": "Keyhive",
    "tags": [
      "40%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Ayleen TKL",
    "brand": "Keyspensory",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BIOI Quad Flexcut",
    "brand": "Keyspresso",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "Sebas (Nuxros)",
    "brand": "Kezewa",
    "tags": [
      "60%",
      "HHKB Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Snake R2 (Wangus)",
    "brand": "Kezewa",
    "tags": [
      "60%",
      "HHKB Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Cinque 60%",
    "brand": "Kibou",
    "tags": [
      "60%",
      "HHKB Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Join65 Hotswap",
    "brand": "Knife Lab",
    "tags": [
      "65%",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Join65 Solder",
    "brand": "Knife Lab",
    "tags": [
      "65%",
      "ISO Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "bm16a",
    "brand": "KPrepublic",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "bm40 rgb",
    "brand": "KPrepublic",
    "tags": [
      "40%",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "bm43 RGB",
    "brand": "KPrepublic",
    "tags": [
      "40%",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "bm60 rgb",
    "brand": "KPrepublic",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "bm60ec",
    "brand": "KPrepublic",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "bm68rgb",
    "brand": "KPrepublic",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "bm80rgb",
    "brand": "KPrepublic",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "bm980rgb",
    "brand": "KPrepublic",
    "tags": [
      "1800-Compact",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Cospad XD24",
    "brand": "KPrepublic",
    "tags": [
      "Numpad",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Daisy 40%",
    "brand": "KPrepublic",
    "tags": [
      "40%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "JJ50 50%",
    "brand": "KPrepublic",
    "tags": [
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "XD68 (Xiudi)",
    "brand": "KPrepublic",
    "tags": [
      "65%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "XD84 Pro",
    "brand": "KPrepublic",
    "tags": [
      "75%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "XD87",
    "brand": "KPrepublic",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "XD96",
    "brand": "KPrepublic",
    "tags": [
      "Full-size / 100%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Riva V2 Hotswap",
    "brand": "langerhans / Manzel",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Riva V2 Solder",
    "brand": "langerhans / Manzel",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BM60 RGB (Poker)",
    "brand": "Le Clavier",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Corne MX Hotswap v3.0.1",
    "brand": "Little Keyboards",
    "tags": [
      "40%",
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lily58 Pro",
    "brand": "Little Keyboards",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tri-mode for LUMINKEY75",
    "brand": "LUMINKEY",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Moonlight 60",
    "brand": "Malvix Studio",
    "tags": [
      "60%",
      "Split Spacebar",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rescuetruck",
    "brand": "matthewdias",
    "tags": [
      "40%",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DK61 Flex-Cut",
    "brand": "Mechboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "HS60 Hotswap V3",
    "brand": "Mechboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "ISO Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Duality TKL Hotswap",
    "brand": "Mechlovin",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Duality TKL Solder",
    "brand": "Mechlovin",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zoom65 V3",
    "brand": "Meletrix",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "merro60",
    "brand": "Merro",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible",
      "Gasket Mount"
    ]
  },
  {
    "name": "MK61 Hotswap",
    "brand": "MK",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MK ErgoDox",
    "brand": "MK",
    "tags": [
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MK Point65",
    "brand": "MK",
    "tags": [
      "65%",
      "Soldered"
    ]
  },
  {
    "name": "Class 1800",
    "brand": "MM Studio",
    "tags": [
      "1800-Compact",
      "HHKB Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "65% (Envoy)",
    "brand": "Mode Designs",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "SixtyFive (2021)",
    "brand": "Mode Designs",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Sonnet",
    "brand": "Mode Designs",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tempo",
    "brand": "Mode Designs",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TKL",
    "brand": "Mode Designs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK65",
    "brand": "Novelkeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK87",
    "brand": "Novelkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Aftermarket MonstarGear TKL",
    "brand": "Omega Keys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bauer Extra (WT65-G2-BAUER)",
    "brand": "Omnitype",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bauer Extra (WT65-H2-BAUERLITE)",
    "brand": "Omnitype",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Link65",
    "brand": "Owlab",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Jelly Evolv",
    "brand": "Owlabs",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "Lumberjack",
    "brand": "Peej",
    "tags": [
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lumberjack R2",
    "brand": "Peej",
    "tags": [
      "60%",
      "Ortholinear",
      "Soldered",
      "Low Profile / Choc",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BT60 v2",
    "brand": "Polarity Works",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT65 v2",
    "brand": "Polarity Works",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT75 v2",
    "brand": "Polarity Works",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Prime_E Rev 2 RGB",
    "brand": "Prime Keyboards",
    "tags": [
      "40%",
      "Alice / Arisu",
      "Soldered",
      "QMK/VIA Compatible",
      "Per-Key RGB"
    ]
  },
  {
    "name": "PW88 H88 Compatible Hotswap",
    "brand": "Project W",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap"
    ]
  },
  {
    "name": "Gentoo Hotswap",
    "brand": "Prototypist",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Gentoo Solder",
    "brand": "Prototypist",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible",
      "Split Spacebar"
    ]
  },
  {
    "name": "Matrix Labs 8xV3.0 Universal Solder",
    "brand": "Prototypist",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "OLED Screen"
    ]
  },
  {
    "name": "Matrix Labs MAGIC3 60% Hotswap ANSI",
    "brand": "Prototypist",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "Hotswap"
    ]
  },
  {
    "name": "Matrix Labs MAGIC3 80% Hotswap ANSI",
    "brand": "Prototypist",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "PT60 Solder",
    "brand": "Prototypist",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PT80 Solder",
    "brand": "Prototypist",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo Ergo",
    "brand": "Qwertykeys",
    "tags": [
      "Alice / Arisu",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Neo60 Core",
    "brand": "Qwertykeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo60 Cu",
    "brand": "Qwertykeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo65 Cu",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo65",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo75 Cu",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo80",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo80 Tri-mode Hotswap",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Neo80 Wired Hotswap",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap"
    ]
  },
  {
    "name": "Neo80 Wired Solder",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered"
    ]
  },
  {
    "name": "QK Alice Duo",
    "brand": "Qwertykeys",
    "tags": [
      "Alice / Arisu",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "QK100",
    "brand": "Qwertykeys",
    "tags": [
      "Full-size / 100%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK101",
    "brand": "Qwertykeys",
    "tags": [
      "Full-size / 100%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK60",
    "brand": "Qwertykeys",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK65 Hotswap (R1)",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "QK65 Hotswap (R2)",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ISO Layout",
      "Hotswap"
    ]
  },
  {
    "name": "QK65 R2 Hotswap",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK65 R2 Solderable",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK65 Solder",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered"
    ]
  },
  {
    "name": "QK65 Tri-mode Hotswap (R2)",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "QK75 Tri-Mode Hotswap",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "QK75 Wired Hotswap",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK75 Wired Solder",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK75N Tri-Mode Hotswap",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "QK80 Mk2 Tri-mode Flex-cut Hotswap (No RGB)",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Flex Cuts",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK80 Mk2 Tri-mode Flex-cut Hotswap (Per-key RGB)",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Flex Cuts",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK80 Mk2 Tri-mode Non-flex cut Hotswap (No RGB)",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK80",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Jules (WT65-F)",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Jules (WT65-FX)",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M65-B",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "THERMAL+ (WT65-C)",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "THERMAL+ (WT65-CX)",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ZENITH (WT65-XT)",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ZENITH (WT65-XTX)",
    "brand": "RAMA WORKS",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "60% Solder",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "65% Solder",
    "brand": "RNDKBD",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "75% Solder",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Boston 120% Hotswap",
    "brand": "RNDKBD",
    "tags": [
      "Full-size / 100%",
      "Southpaw",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Boston 120% Solder",
    "brand": "RNDKBD",
    "tags": [
      "Full-size / 100%",
      "Southpaw",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bourgeau Hotswap 75%",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Cascade Hotswap 60%",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Detour/Syndrome",
    "brand": "RNDKBD",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DZ60 Solder",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Galatea TKL Hotswap",
    "brand": "RNDKBD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD67 Solder",
    "brand": "RNDKBD",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD75 Solder",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Spell40 Solder",
    "brand": "RNDKBD",
    "tags": [
      "40%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba.Tech Graphite (WT60-G)",
    "brand": "Salvun",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba.Tech Graphite (WT60-H1)",
    "brand": "Salvun",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba.Tech Graphite (WT65-G)",
    "brand": "Salvun",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba.Tech Graphite (WT80-G)",
    "brand": "Salvun",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba.Tech Graphite (WT80-H1)",
    "brand": "Salvun",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wilba.Tech WT60",
    "brand": "Salvun",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bridge75",
    "brand": "Shortcut Studio",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Kohaku R1 Hotswap",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap"
    ]
  },
  {
    "name": "Kohaku R2 Hotswap 7U",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "Tsangan",
      "Hotswap"
    ]
  },
  {
    "name": "Kohaku R2 RGB Underglow Hotswap 7U",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "Tsangan",
      "Hotswap",
      "RGB Underglow"
    ]
  },
  {
    "name": "Kohaku R2 RGB Underglow Solder",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "Soldered",
      "RGB Underglow"
    ]
  },
  {
    "name": "Kohaku R2 Solder",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "Soldered"
    ]
  },
  {
    "name": "Kyohaku Solder",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "Soldered"
    ]
  },
  {
    "name": "Neko Hotswap",
    "brand": "SingaKBD",
    "tags": [
      "40%",
      "Alice / Arisu",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "SK64S Wireless",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 Pro",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON160 Hotswap",
    "brand": "Smith + Rune",
    "tags": [
      "60%",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON160 Solderable",
    "brand": "Smith + Rune",
    "tags": [
      "60%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON165 Hotswap (v2)",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON165 Runic Edition Hotswap",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON165 Runic Edition Solderable",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON165 Solderable (v2)",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON180 Hotswap",
    "brand": "Smith + Rune",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IRON180 Solderable",
    "brand": "Smith + Rune",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Aurora Lily58 Kit",
    "brand": "Splitkb",
    "tags": [
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Elora rev1.0",
    "brand": "Splitkb",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Soldered",
      "Low Profile / Choc",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Kyria rev3 Kit",
    "brand": "Splitkb",
    "tags": [
      "40%",
      "Split Keyboard",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Alpha",
    "brand": "StacksKB",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "For Science",
    "brand": "StacksKB",
    "tags": [
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Kolibri",
    "brand": "StacksKB",
    "tags": [
      "40%",
      "Split Keyboard",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Reviung39",
    "brand": "StacksKB",
    "tags": [
      "40%",
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Reviung41",
    "brand": "StacksKB",
    "tags": [
      "40%",
      "Split Keyboard",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Reviung5",
    "brand": "StacksKB",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Galatea TKL (Hotswap)",
    "brand": "Studio Kestra",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible",
      "RGB Underglow"
    ]
  },
  {
    "name": "Galatea TKL (Solder)",
    "brand": "Studio Kestra",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Transition Lite 6.25u Flex Cut",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "Transition Lite 6.25u Non Flex Cut",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Transition Lite 7u Non Flex Cut",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tsangan",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Transition Lite 8K Non Flex Cut",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Split Spacebar",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Frog TKL Compatible \"Topre\" EC8X",
    "brand": "Thocc Exchange",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Corne Wireless Partially Assembled",
    "brand": "Typeractive.xyz",
    "tags": [
      "40%",
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Lily58 Wireless Partially Assembled",
    "brand": "Typeractive.xyz",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT60v2 - Wireless Hotswap",
    "brand": "Upgrade Keyboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT60v2 - Wireless Soldered",
    "brand": "Upgrade Keyboards",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT65 - Wireless Hotswap",
    "brand": "Upgrade Keyboards",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT65 - Wireless Soldered",
    "brand": "Upgrade Keyboards",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT75 - Wireless Hotswap",
    "brand": "Upgrade Keyboards",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BT75 - Wireless Soldered",
    "brand": "Upgrade Keyboards",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Model M SSK Hotswap",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Model M SSK Soldered",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT60-C (Kate)",
    "brand": "Wilba.tech",
    "tags": [
      "60%",
      "HHKB Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT60-D WEIRDFLEX (Salvation)",
    "brand": "Wilba.tech",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible",
      "Flex Cuts"
    ]
  },
  {
    "name": "WT60-H1 AVOCADO (Salvation)",
    "brand": "Wilba.tech",
    "tags": [
      "60%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT65-G3-HIBI",
    "brand": "Wilba.tech",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WT65-H3-HIBI",
    "brand": "Wilba.tech",
    "tags": [
      "65%",
      "ANSI Layout",
      "Hotswap",
      "QMK/VIA Compatible",
      "Split Spacebar"
    ]
  },
  {
    "name": "Wind X R1",
    "brand": "Wind Studio",
    "tags": [
      "Full-size / 100%",
      "Soldered"
    ]
  },
  {
    "name": "Wind X65 Hot-swap",
    "brand": "Wind Studio",
    "tags": [
      "65%",
      "Hotswap"
    ]
  },
  {
    "name": "Wind X65 Soldered",
    "brand": "Wind Studio",
    "tags": [
      "65%",
      "Soldered"
    ]
  },
  {
    "name": "MK x Womier Non Flex-cut RGB for RD75 Pro",
    "brand": "Womier",
    "tags": [
      "75%",
      "ANSI Layout",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "60HE+ Module",
    "brand": "Wooting",
    "tags": [
      "60%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap"
    ]
  },
  {
    "name": "BOOG75 HE Module",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "ANSI Layout",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "Ikki68 Aurora (Bluetooth)",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "ANSI Layout",
      "Soldered",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Ikki68 Aurora (Wired QMK)",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "ANSI Layout",
      "ISO Layout",
      "Split Spacebar",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zoom75 Tri-mode",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Rotary Knob / Encoder",
      "Flex Cuts",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "W1-AT",
    "brand": "Yiancar Design",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible",
      "Retro / Vintage"
    ]
  },
  {
    "name": "YMD62 60% ISO",
    "brand": "YMDK",
    "tags": [
      "60%",
      "ISO Layout",
      "Hotswap"
    ]
  },
  {
    "name": "Homebrew keyboard open source",
    "brand": "Yushakobo",
    "tags": [
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "JP60",
    "brand": "Yushakobo",
    "tags": [
      "60%",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Keyball61",
    "brand": "Yushakobo",
    "tags": [
      "60%",
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nomu30",
    "brand": "Yushakobo",
    "tags": [
      "40%",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Shotgun",
    "brand": "Yushakobo",
    "tags": [
      "Macropad",
      "Ortholinear",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zeal60 RGB LED Rev 4",
    "brand": "ZealPC",
    "tags": [
      "60%",
      "ANSI Layout",
      "HHKB Layout",
      "ISO Layout",
      "Soldered",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "FOUNDATION",
    "brand": "zFrontier",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "Tsangan",
      "Hotswap",
      "Soldered",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "FUYU",
    "brand": "Zykrah",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "ANSI Layout",
      "ISO Layout",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  }
];

async function seedPcbs() {
  console.log('🌱 Seeding PCBs...');

  for (const pcbData of pcbsData) {
    await prisma.pcb.upsert({
      where: { 
        name_brand: {
          name: pcbData.name,
          brand: pcbData.brand
        }
      },
      update: {},
      create: pcbData,
    });
  }

  console.log(`✅ Successfully seeded ${pcbsData.length} PCBs`);
}

async function main() {
  try {
    await seedPcbs();
  } catch (error) {
    console.error('❌ Error seeding PCBs:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedPcbs };