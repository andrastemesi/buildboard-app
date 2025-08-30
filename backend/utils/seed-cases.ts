import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const casesData = [
  {
    "name": "DIY Full Size Skeleton Carbon Fiber Keyboard Kit",
    "brand": "1upkeyboards",
    "tags": [
      "Full-size / 100%",
      "Sandwich Mount",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Level60",
    "brand": "1upkeyboards",
    "tags": [
      "60%",
      "Acrylic",
      "ANSI Layout",
      "HHKB Layout",
      "Tsangan"
    ]
  },
  {
    "name": "pi40 Keyboard Kit",
    "brand": "1upkeyboards",
    "tags": [
      "40%",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "pi50 Keyboard Kit",
    "brand": "1upkeyboards",
    "tags": [
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Super 16 Acrylic Case",
    "brand": "1upkeyboards",
    "tags": [
      "Macropad",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Super 16 V3 3D Printed Case",
    "brand": "1upkeyboards",
    "tags": [
      "Macropad",
      "Tray Mount",
      "3D Printed"
    ]
  },
  {
    "name": "Super 16 V3 Macropad",
    "brand": "1upkeyboards",
    "tags": [
      "Macropad",
      "Tray Mount",
      "Acrylic",
      "3D Printed",
      "Hotswap",
      "Per-Key RGB",
      "RGB Underglow",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Basketweave-S Ergo 65% Kit",
    "brand": "42 Keebs",
    "tags": [
      "65%",
      "Sandwich Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Cantor Pro LP Low-profile Hotswap Split Ergo Kit",
    "brand": "42 Keebs",
    "tags": [
      "40%",
      "Split Keyboard",
      "Sandwich Mount",
      "Hotswap",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Cantor Pro MX Hotswap Split Ergo Kit",
    "brand": "42 Keebs",
    "tags": [
      "40%",
      "Split Keyboard",
      "Sandwich Mount",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Discipad Pro Hotswap Numpad Kit",
    "brand": "42 Keebs",
    "tags": [
      "Numpad",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Discipline 65% ANSI/ISO Kit",
    "brand": "42 Keebs",
    "tags": [
      "65%",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "ANSI Layout",
      "ISO Layout"
    ]
  },
  {
    "name": "Donegal-C 60% Keyboard Kit",
    "brand": "42 Keebs",
    "tags": [
      "60%",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Soldered",
      "ANSI Layout",
      "ISO Layout",
      "Tsangan"
    ]
  },
  {
    "name": "Fruitbar R2 40%+ Keyboard Kit",
    "brand": "42 Keebs",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lily58 Pro Hotswap Split Ergo 50% Kit",
    "brand": "42 Keebs",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Lumberjack Pro Hotswap 50% Ortho Kit",
    "brand": "42 Keebs",
    "tags": [
      "Ortholinear",
      "Tray Mount",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Mysteripad Hotswap Numpad Kit",
    "brand": "42 Keebs",
    "tags": [
      "Numpad",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Mysterium ANSI/ISO TKL Kit",
    "brand": "42 Keebs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "pISOlation 1-key ISO Macropad",
    "brand": "42 Keebs",
    "tags": [
      "Macropad",
      "ISO Layout"
    ]
  },
  {
    "name": "Plaid Pro Hotswap 40% Ortho Kit",
    "brand": "42 Keebs",
    "tags": [
      "40%",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Pteron36 V1.4 Split Ergo 30% Kit",
    "brand": "42 Keebs",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Rev57LP Low-profile Hotswap Ergo Kit",
    "brand": "42 Keebs",
    "tags": [
      "Sandwich Mount",
      "Acrylic",
      "Hotswap",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Reviung41 Hotswap Ergo 40% Kit",
    "brand": "42 Keebs",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Reviung5 Classic/Plus Ergo 5% Macropad Kit",
    "brand": "42 Keebs",
    "tags": [
      "Macropad",
      "Sandwich Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Romeo 40% Kit",
    "brand": "42 Keebs",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Sesame Ergo 60% Kit",
    "brand": "42 Keebs",
    "tags": [
      "60%",
      "Sandwich Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Sofle RGB V3 Hotswap Split Ergo 50% Kit",
    "brand": "42 Keebs",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Sweep 30% Low-profile Split Ergo Kit",
    "brand": "42 Keebs",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "FR4",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Sweep Bling LP Stacked Acrylic Case",
    "brand": "42 Keebs",
    "tags": [
      "Split Keyboard",
      "Acrylic",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Unix60 ANSI/ISO HHKB 60%",
    "brand": "42 Keebs",
    "tags": [
      "60%",
      "Sandwich Mount",
      "FR4",
      "Soldered",
      "ANSI Layout",
      "ISO Layout",
      "HHKB Layout"
    ]
  },
  {
    "name": "GAME 1989 PAD",
    "brand": "80 Retros",
    "tags": [
      "Numpad"
    ]
  },
  {
    "name": "Game 1989",
    "brand": "80 Retros",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Retro 18 Mechanical Numpad - C64 Edition",
    "brand": "8BitDo",
    "tags": [
      "Numpad",
      "Aluminum"
    ]
  },
  {
    "name": "Retro 18 Mechanical Numpad - Fami Edition",
    "brand": "8BitDo",
    "tags": [
      "Numpad",
      "Aluminum"
    ]
  },
  {
    "name": "Retro 18 Mechanical Numpad - M Edition",
    "brand": "8BitDo",
    "tags": [
      "Numpad",
      "Aluminum"
    ]
  },
  {
    "name": "Retro 18 Mechanical Numpad - N Edition",
    "brand": "8BitDo",
    "tags": [
      "Numpad",
      "Aluminum"
    ]
  },
  {
    "name": "Retro 87 Mechanical Keyboard - Xbox Edition",
    "brand": "8BitDo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Retro 87 S Edition",
    "brand": "8BitDo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Retro 87 Xbox Edition",
    "brand": "8BitDo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Retro 108 Mechanical Keyboard - Fami Edition",
    "brand": "8BitDo",
    "tags": [
      "Full-size / 100%",
      "Top Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Retro 108 Mechanical Keyboard - N Edition",
    "brand": "8BitDo",
    "tags": [
      "Full-size / 100%",
      "Top Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Retro Mechanical Keyboard",
    "brand": "8BitDo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Gentoo",
    "brand": "Abec13",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Mercury65",
    "brand": "Abec13",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "ACTTO B703 Typewriter Retro",
    "brand": "ACGAM",
    "tags": [
      "75%",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ACTTO B705 Typewriter Retro",
    "brand": "ACGAM",
    "tags": [
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ATK68 V2",
    "brand": "ACGAM",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "C68 Kawaii Cat",
    "brand": "ACGAM",
    "tags": [
      "65%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MF34 Macro Macro Pad",
    "brand": "ACGAM",
    "tags": [
      "Macropad",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "OMO65",
    "brand": "ACGAM",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "S99",
    "brand": "ACGAM",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT04 HE",
    "brand": "Ace Pad Tech",
    "tags": [
      "60%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "A67/A83 Electric Induction RT",
    "brand": "Aesco",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Crin Keyboard Kit",
    "brand": "Aeternus",
    "tags": [
      "Top Mount",
      "Aluminum",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Aeternus Case",
    "brand": "Aeternus x Ringer Keys",
    "tags": []
  },
  {
    "name": "Sentry",
    "brand": "AEON Gaming",
    "tags": [
      "65%",
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap"
    ]
  },
  {
    "name": "Striker",
    "brand": "AEON Gaming",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap"
    ]
  },
  {
    "name": "Andromeda",
    "brand": "ai03",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Contra 40%",
    "brand": "ai03",
    "tags": [
      "40%",
      "Ortholinear",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Equinox",
    "brand": "ai03",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Equinox XL",
    "brand": "ai03",
    "tags": [
      "40%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Meridian - R3",
    "brand": "ai03",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Soldered"
    ]
  },
  {
    "name": "Photon",
    "brand": "ai03",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded"
    ]
  },
  {
    "name": "Polaris",
    "brand": "ai03",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Soyuz Numpad/Macropad",
    "brand": "ai03",
    "tags": [
      "Numpad",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Vector",
    "brand": "ai03",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Aim60",
    "brand": "Aim",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Aimx Alu Case for Wooting 60HE",
    "brand": "Aim",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Aim60 GH60 Aluminium Case",
    "brand": "AIVA",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "AC067 Cheese Theme",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "AC100",
    "brand": "AJAZZ",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AC100 LCD",
    "brand": "AJAZZ",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK35i V3",
    "brand": "AJAZZ",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK35I V3 MAX Color",
    "brand": "AJAZZ",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK680 MAX",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Top Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK820",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "AK820 Max",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Gasket Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK820 Max Plus",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK820 Pro",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK832 Pro",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK870 Plus",
    "brand": "AJAZZ",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK870 Swappable",
    "brand": "AJAZZ",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK870 V2",
    "brand": "AJAZZ",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK992",
    "brand": "AJAZZ",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AKC087",
    "brand": "AJAZZ",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AKL680",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AKS068 Alice",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AKS068 Pro",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AKS075",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ALUX60 HE Series",
    "brand": "AJAZZ",
    "tags": [
      "60%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ALUX68 Series",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Douyu DKW500",
    "brand": "AJAZZ",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "5075B Plus VIA",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "5075B VIA",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "5075S Barebones Via",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "5075S VIA DIY Kit",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "ANSI Layout",
      "ISO Layout",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "5087S Midnight QMK",
    "brand": "Akko",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "5087S Via",
    "brand": "Akko",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "5098B",
    "brand": "Akko",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ACR Pro 68",
    "brand": "Akko",
    "tags": [
      "65%",
      "Gasket Mount",
      "Acrylic",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ACR Pro 75 Kit",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "ACR Pro Alice Plus",
    "brand": "Akko",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "ACR TOP 40",
    "brand": "Akko",
    "tags": [
      "40%",
      "Top Mount",
      "Acrylic"
    ]
  },
  {
    "name": "FUN60 PRO&Ultra HE",
    "brand": "Akko",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Hatsune Miku 5108B Plus",
    "brand": "Akko",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MOD 007 V3 VIA Kit",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MOD 007 v2",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "MOD 007B HE",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "MOD007BHE",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MOD007PC 7th Anniversary",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MonsGeek Fun60 Pro HE",
    "brand": "Akko",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MonsGeek M1W V3 SP-HE",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MonsGeek M3W",
    "brand": "Akko",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MU01 Mountain Seclusion",
    "brand": "Akko",
    "tags": [
      "65%",
      "Gasket Mount",
      "Wood",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MU02 Mountain Seclusion",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Wood",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Pompompurin 5108B Plus",
    "brand": "Akko",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Sakura Miku 5108B Plus",
    "brand": "Akko",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "SPR 67 Kit",
    "brand": "Akko",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "SPR 75 Kit",
    "brand": "Akko",
    "tags": [
      "75%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "TAC75 HE Magnetic Keyboard",
    "brand": "Akko",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "YU01 Resin",
    "brand": "Akko",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Caerdroia TKL",
    "brand": "AKB",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "OGR2",
    "brand": "AKB",
    "tags": [
      "60%",
      "HHKB Layout",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "AW510K",
    "brand": "Alienware",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Pro 75% Wireless",
    "brand": "Alienware",
    "tags": [
      "75%",
      "Tray Mount"
    ]
  },
  {
    "name": "AM AFA",
    "brand": "Angry Miao",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AM AFA R2 - Adjustable Flex Alice",
    "brand": "Angry Miao",
    "tags": [
      "Alice / Arisu",
      "Leaf Spring Mount",
      "Aluminum",
      "Steel / Stainless Steel",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AM Compact Touch Split Backspace Edition",
    "brand": "Angry Miao",
    "tags": [
      "Leaf Spring Mount",
      "Aluminum"
    ]
  },
  {
    "name": "AM Hatsu",
    "brand": "Angry Miao",
    "tags": [
      "Split Keyboard"
    ]
  },
  {
    "name": "AM Relic 80",
    "brand": "Angry Miao",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Black Diamond 75",
    "brand": "Angry Miao",
    "tags": [
      "75%",
      "Leaf Spring Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Cyberboard R2 Le Smoking",
    "brand": "Angry Miao",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Cyberboard R4",
    "brand": "Angry Miao",
    "tags": [
      "75%",
      "Leaf Spring Mount",
      "Aluminum",
      "OLED Screen",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Cyberboard Terminal",
    "brand": "Angry Miao",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "OLED Screen",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Pro 2",
    "brand": "Anne Pro",
    "tags": [
      "60%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Pro 2D",
    "brand": "Anne Pro",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AGK68",
    "brand": "AntGamer",
    "tags": [
      "65%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aalto",
    "brand": "Antipode",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "AKB Vero v2",
    "brand": "Antipode",
    "tags": [
      "HHKB Layout",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "FLX Virgo SE",
    "brand": "Antipode",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Split Keyboard",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "NIX Lilith",
    "brand": "Antipode",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "Pneuma Mk. 2/60",
    "brand": "Antipode",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "Community Micro 40%",
    "brand": "Apos",
    "tags": [
      "40%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Matt3o Luna Rossa",
    "brand": "Apos",
    "tags": [
      "Aluminum",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Frost x Keychron K8 Pro",
    "brand": "Arion",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum"
    ]
  },
  {
    "name": "Paragon",
    "brand": "Artemis Design Studios",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Rotary Knob / Encoder",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Asceny One",
    "brand": "Asceny",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ROG Strix Scope II 96",
    "brand": "ASUS",
    "tags": []
  },
  {
    "name": "ROG Strix Scope II RX",
    "brand": "ASUS",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "A87",
    "brand": "ATK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ATK68 Magnetic Switch Keyboard",
    "brand": "ATK",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "ATK68 v2",
    "brand": "ATK",
    "tags": [
      "65%",
      "Tray Mount",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Edge60 Master HE",
    "brand": "ATK",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "EDGE60/63HE Ultimate Esports LEVIATAN Collaboration",
    "brand": "ATK",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "RS6",
    "brand": "ATK",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Powder Coated"
    ]
  },
  {
    "name": "RS6 Ultra",
    "brand": "ATK",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Powder Coated"
    ]
  },
  {
    "name": "RS7 ESports",
    "brand": "ATK",
    "tags": [
      "75%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V75K",
    "brand": "ATK",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "V75K Aluminum Wireless Keyboard",
    "brand": "ATK",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "V75X/K",
    "brand": "ATK",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Z87 Pro",
    "brand": "ATK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Hex80 HE",
    "brand": "ATK x Hex80 HE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "EDGE 63 HE",
    "brand": "ATK x LEVIATAN",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "K85 RT",
    "brand": "ATTACK SHARK",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap"
    ]
  },
  {
    "name": "K86",
    "brand": "ATTACK SHARK",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X68 HE",
    "brand": "ATTACK SHARK",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "F65 PRO",
    "brand": "AULA",
    "tags": [
      "65%",
      "Gasket Mount"
    ]
  },
  {
    "name": "F75 Max",
    "brand": "AULA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F87",
    "brand": "AULA",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F87 Pro",
    "brand": "AULA",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F98",
    "brand": "AULA",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F108 Pro",
    "brand": "AULA",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "HERO 68 HE",
    "brand": "AULA",
    "tags": [
      "65%",
      "Sandwich Mount"
    ]
  },
  {
    "name": "HERO84 HE",
    "brand": "AULA",
    "tags": [
      "75%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HERO84 Polling Rate",
    "brand": "AULA",
    "tags": [
      "75%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "L99 3.98",
    "brand": "AULA",
    "tags": [
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "S75 Pro",
    "brand": "AULA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "WIN60",
    "brand": "AULA",
    "tags": [
      "60%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "98Pro",
    "brand": "AUSDOM",
    "tags": [
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Cascade Slim",
    "brand": "Azio",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RC Prestige",
    "brand": "Azio",
    "tags": [
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Crin",
    "brand": "Bachoo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "OASIS 65",
    "brand": "Backspace",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MD600 Alpha Split",
    "brand": "BAROCCOMISTEL",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Aquila Keyboard",
    "brand": "Basekeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Trifecta",
    "brand": "Basekeys",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Charybdis Mini (Pre-built)",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis Mini Kit",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis MK2 (Pre-built)",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis MK2 Kit",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis Nano (Pre-built)",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis Nano Kit",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis Nano Premium (Pre-built)",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Charybdis Nano Premium DIY Kit",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "3D Printed"
    ]
  },
  {
    "name": "Dilemma (Pre-built)",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "Acrylic",
      "3D Printed"
    ]
  },
  {
    "name": "Dilemma Kit",
    "brand": "Bastard Keyboards",
    "tags": [
      "Split Keyboard",
      "Acrylic",
      "3D Printed"
    ]
  },
  {
    "name": "BK75",
    "brand": "Bat Knight",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Dream 75HE",
    "brand": "Bat Knight",
    "tags": [
      "75%",
      "Gasket Mount",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Live100",
    "brand": "Bat Knight",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "BNK9 Macropad",
    "brand": "Binepad",
    "tags": [
      "Macropad",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Inductive RT",
    "brand": "Black Shark",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Blue Ridge",
    "brand": "Blue Ridge Keyboards",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Beiwagen",
    "brand": "Boardsource",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "Equals 48",
    "brand": "Boardsource",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lily Pad",
    "brand": "Boardsource",
    "tags": [
      "60%",
      "Split Keyboard",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "lulu",
    "brand": "Boardsource",
    "tags": [
      "Split Keyboard",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Microdox Bud",
    "brand": "Boardsource",
    "tags": [
      "Split Keyboard",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Rechteck",
    "brand": "Boardsource",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Reviung41 Kit",
    "brand": "Boardsource",
    "tags": [
      "40%",
      "Tray Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Unicorne",
    "brand": "Boardsource",
    "tags": [
      "40%",
      "Split Keyboard",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Uno",
    "brand": "Boardsource",
    "tags": [
      "Macropad",
      "Hotswap"
    ]
  },
  {
    "name": "Bolsalice",
    "brand": "Bolsa Supply",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Sandwich Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Damapad",
    "brand": "Bolsa Supply",
    "tags": [
      "Macropad",
      "Top Mount"
    ]
  },
  {
    "name": "Capy60",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Steel / Stainless Steel",
      "Hotswap"
    ]
  },
  {
    "name": "Capy60 R2",
    "brand": "Bowl Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Steel / Stainless Steel",
      "Anodized"
    ]
  },
  {
    "name": "Manta",
    "brand": "Bowl Keyboards",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Acrylic",
      "Steel / Stainless Steel",
      "Anodized"
    ]
  },
  {
    "name": "Hope75 S Keyboard Kit",
    "brand": "Bubble Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Hope75 X Keyboard Kit",
    "brand": "Bubble Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KIWIKEEBS MACROBOARD V2",
    "brand": "Cablecult",
    "tags": [
      "Macropad",
      "FR4"
    ]
  },
  {
    "name": "60% Stacked Acrylic",
    "brand": "Cafege",
    "tags": [
      "60%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "65% Stacked Acrylic",
    "brand": "Cafege",
    "tags": [
      "65%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Acrylic 1800 WK",
    "brand": "Cafege",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Brownbird Stacked Acrylic FRL 1800",
    "brand": "Cafege",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Gray Rat Stacked Acrylic Keyboard Kit",
    "brand": "Cafege",
    "tags": [
      "60%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Stacked Acrylic Jane TKL",
    "brand": "Cafege",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "TKL Stacked Acrylic",
    "brand": "Cafege",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Ad\u00e9lie",
    "brand": "CannonKeys",
    "tags": [
      "Gasket Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aella",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "Split Keyboard",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Bakeneko65",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Powder Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Bakeneko65 CNC",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Brutal V2 1800",
    "brand": "CannonKeys",
    "tags": [
      "1800-Compact",
      "Burger Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Brutal V2 65%",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Burger Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Brutal60",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "Burger Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "CannonKeys x Tamagotchi",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Powder Coated"
    ]
  },
  {
    "name": "Ellipse",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "HHKB Layout",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Malicious Ergo",
    "brand": "CannonKeys",
    "tags": [
      "Alice / Arisu",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Obliterated75",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Onyx FRL TKL Keyboard Kit",
    "brand": "CannonKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Ortho48 v2 Keyboard Kit",
    "brand": "CannonKeys",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4",
      "Ortholinear"
    ]
  },
  {
    "name": "Ortho60 v2 Keyboard Kit",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "Sandwich Mount",
      "FR4",
      "Ortholinear"
    ]
  },
  {
    "name": "Rekt1800",
    "brand": "CannonKeys",
    "tags": [
      "1800-Compact",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Sagittarius",
    "brand": "CannonKeys",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Sat75X Barebone Kit",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Satisfaction75",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Brass",
      "Anodized"
    ]
  },
  {
    "name": "Savage65",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Burger Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Stacked65 Keyboard Kit",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Sandwich Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Stacked75 Keyboard Kit",
    "brand": "CannonKeys",
    "tags": [
      "75%",
      "Sandwich Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Tsukuyomi",
    "brand": "CannonKeys",
    "tags": [
      "65%",
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Wood Bakeneko60, Live Edge Wood & Resin Edition",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Wood",
      "Hotswap"
    ]
  },
  {
    "name": "Cantor",
    "brand": "Cantor",
    "tags": [
      "40%",
      "Split Keyboard",
      "Plateless"
    ]
  },
  {
    "name": "Cantor Remix",
    "brand": "Cantor",
    "tags": [
      "40%",
      "Split Keyboard",
      "Plateless"
    ]
  },
  {
    "name": "Magnum65 Keyboard Kit",
    "brand": "Cary Works",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Bully",
    "brand": "CBKBD",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Plateless"
    ]
  },
  {
    "name": "Coffeevan Kits",
    "brand": "CBKBD",
    "tags": [
      "40%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "Knuqull Kit",
    "brand": "CBKBD",
    "tags": [
      "40%",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "QAZ Fold R2",
    "brand": "CBKBD",
    "tags": [
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "Nada 65 Panda Ceramic",
    "brand": "Cerakey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nada65 Panda Edition",
    "brand": "Cerakey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Mysterium Kit (V1)",
    "brand": "CFTKB",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Cupid65",
    "brand": "Chaosera",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Charon",
    "brand": "Charue Design",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Peachyuu",
    "brand": "Charue Design",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Sunsetter R2",
    "brand": "Charue Design",
    "tags": [
      "65%",
      "Macropad",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "MX8.0",
    "brand": "Cherry",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pulsar Xboard MS",
    "brand": "Cherry",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Foxy 65",
    "brand": "ChillKey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ND TKL",
    "brand": "ChillKey",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "ND65",
    "brand": "ChillKey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "ND65 CS HE",
    "brand": "ChillKey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "ND75",
    "brand": "ChillKey",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "ND75 Essential Edition ISO Barebone",
    "brand": "ChillKey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ND75 Flex Cut PCB",
    "brand": "ChillKey",
    "tags": [
      "75%",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ND75 Jet",
    "brand": "ChillKey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ND75 LP",
    "brand": "ChillKey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Paw65",
    "brand": "ChillKey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Slice75 HE",
    "brand": "ChillKey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "CF46 Keyboards",
    "brand": "Chosfox",
    "tags": [
      "40%",
      "Sandwich Mount",
      "3D Printed"
    ]
  },
  {
    "name": "CF81 Pro Custom 75% Keyboard Kit",
    "brand": "Chosfox",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Chosfox & Durgod DG60 KIT",
    "brand": "Chosfox",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Fox65 QMK/VIA Mechanical Keyboard Kit",
    "brand": "Chosfox",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Geonix48",
    "brand": "Chosfox",
    "tags": [
      "40%",
      "Ortholinear",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "L75 Custom Keyboard Kit",
    "brand": "Chosfox",
    "tags": [
      "75%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Leo80 QMK Mechanical Keyboard Kit",
    "brand": "Chosfox",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Minipeg48 & Kowgary16 Kit",
    "brand": "Chosfox",
    "tags": [
      "40%",
      "Macropad",
      "Ortholinear",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "ABM066 Barebones Kit",
    "brand": "CIDOO",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ABM081 Stellar",
    "brand": "CIDOO",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ABM084",
    "brand": "CIDOO",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ABM098",
    "brand": "CIDOO",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ABM648 Kit",
    "brand": "CIDOO",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "C60",
    "brand": "CIDOO",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "C75",
    "brand": "CIDOO",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nebula VIA Keyboard Kit",
    "brand": "CIDOO",
    "tags": [
      "65%",
      "Gasket Mount",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK61 V2",
    "brand": "CIDOO",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V65",
    "brand": "CIDOO",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V68 VIA Barebone Kit",
    "brand": "CIDOO",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V75 Plus",
    "brand": "CIDOO",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Powder Coated",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V87",
    "brand": "CIDOO",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Alice Ergonomics",
    "brand": "CK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CKW80",
    "brand": "CKW",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Simpler60",
    "brand": "CKW",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GameBuddy",
    "brand": "Clawsome Boards",
    "tags": [
      "Macropad",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "Los Numeros",
    "brand": "Clawsome Boards",
    "tags": [
      "Numpad",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "The Coupe",
    "brand": "Clawsome Boards",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "The Hatchback",
    "brand": "Clawsome Boards",
    "tags": [
      "75%",
      "Macropad",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "The Roadster",
    "brand": "Clawsome Boards",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "The Sedan",
    "brand": "Clawsome Boards",
    "tags": [
      "40%",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "The SUV",
    "brand": "Clawsome Boards",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "Hummingbird68 HE Keyboard",
    "brand": "ClickClack",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Parabolica60 Mechanical Keyboard Kit",
    "brand": "ClickClack",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Solar80 Mechanical Keyboard Kit",
    "brand": "ClickClack",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Leeloo v2.1",
    "brand": "Clickety Split",
    "tags": [
      "Split Keyboard",
      "FR4"
    ]
  },
  {
    "name": "Leeloo-Micro v1.1",
    "brand": "Clickety Split",
    "tags": [
      "Split Keyboard",
      "FR4"
    ]
  },
  {
    "name": "Pepito v1.13",
    "brand": "Clickety Split",
    "tags": [
      "Split Keyboard",
      "FR4"
    ]
  },
  {
    "name": "Choice65 Keyboard Kit",
    "brand": "CLS Tech",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "GMK67 Mechanical Keyboard Kit",
    "brand": "CLS Tech",
    "tags": [
      "65%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Flame60 Keyboard Kit",
    "brand": "CMM Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Coarse60 Keyboard Kit",
    "brand": "Coarse",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CK530 V2",
    "brand": "Cooler Master",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "CK550 V2",
    "brand": "Cooler Master",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "CK721",
    "brand": "Cooler Master",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "MasterKeys S",
    "brand": "Cooler Master",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "MK730",
    "brand": "Cooler Master",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "MK770",
    "brand": "Cooler Master",
    "tags": [
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "SK620",
    "brand": "Cooler Master",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "SK622",
    "brand": "Cooler Master",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "SK630",
    "brand": "Cooler Master",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "SK650",
    "brand": "Cooler Master",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Balloon84",
    "brand": "Coolkiller",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CK68 Polar Bear",
    "brand": "Coolkiller",
    "tags": [
      "65%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CK75",
    "brand": "Coolkiller",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CK98",
    "brand": "Coolkiller",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CK108",
    "brand": "Coolkiller",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Next75 Porcelain",
    "brand": "Coolkiller",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Rococo Series",
    "brand": "Coolkiller",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Spring Series",
    "brand": "Coolkiller",
    "tags": [
      "65%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VIVID67 Piano Lacquer",
    "brand": "Coolkiller",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VIVID67 Sound",
    "brand": "Coolkiller",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K55 CORE",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K55 CORE RGB",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K55 RGB Pro",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K60 PRO TKL",
    "brand": "Corsair",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K60 RGB PRO SE",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "K65 PLUS RGB",
    "brand": "Corsair",
    "tags": [
      "75%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "K65 PLUS WIRELESS",
    "brand": "Corsair",
    "tags": [
      "75%",
      "Top Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K65 PRO MINI",
    "brand": "Corsair",
    "tags": [
      "65%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K65 RGB Mini",
    "brand": "Corsair",
    "tags": [
      "60%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 CORE",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 CORE TKL",
    "brand": "Corsair",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 CORE TKL WIRELESS",
    "brand": "Corsair",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K70 MAX RGB",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 OPX",
    "brand": "Corsair",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 Pro",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 PRO MINI",
    "brand": "Corsair",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K70 PRO TKL",
    "brand": "Corsair",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum"
    ]
  },
  {
    "name": "K70 RGB PRO",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K70 RGB TKL CHAMPION SERIES",
    "brand": "Corsair",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K100 Air Wireless",
    "brand": "Corsair",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Gasket Mount",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "K100 RGB",
    "brand": "Corsair",
    "tags": [
      "Macropad",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MAKR 75",
    "brand": "Corsair",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "100% Keyboard Kit",
    "brand": "Cosmos x Seal",
    "tags": [
      "Full-size / 100%",
      "Hotswap"
    ]
  },
  {
    "name": "LuminKey80 WK",
    "brand": "Createkeebs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Thera75 V2",
    "brand": "Createkeebs",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Chalice Ergonomic Keyboard Kit",
    "brand": "Custom KBD",
    "tags": [
      "65%",
      "Alice / Arisu",
      "Acrylic",
      "Soldered",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Corne V3 Kit",
    "brand": "Custom KBD",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Dumbpad V2",
    "brand": "Custom KBD",
    "tags": [
      "Macropad",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lily 58 Pro Keyboard Kit",
    "brand": "Custom KBD",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Sofle V2 Kit",
    "brand": "Custom KBD",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Yampad Kit V2",
    "brand": "Custom KBD",
    "tags": [
      "Numpad",
      "Acrylic",
      "Hotswap",
      "Soldered",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KT68Z",
    "brand": "Darmoshark",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "TOP75",
    "brand": "Darmoshark",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TOP98",
    "brand": "Darmoshark",
    "tags": [
      "Top Mount",
      "OLED Screen",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "4 Professional",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "4 Professional for Mac",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "4 Ultimate",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "4C TKL",
    "brand": "Das Keyboard",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "5QS",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "5QS Mark II",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "6 Professional",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "DeltaForce 65",
    "brand": "Das Keyboard",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MacTigr",
    "brand": "Das Keyboard",
    "tags": [
      "Aluminum",
      "Steel / Stainless Steel",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Model S Professional",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Prime 13",
    "brand": "Das Keyboard",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Doys Pad Macro Macro Pad",
    "brand": "Deadline",
    "tags": [
      "Macropad",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MK7982D",
    "brand": "Dell",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RTS1 One Hand",
    "brand": "Delux",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Coder 66",
    "brand": "DeskTop Lab",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Balance 103 Sized",
    "brand": "Desktop Tribe",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DT60 Adapt to",
    "brand": "Desktop Tribe",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tess65",
    "brand": "Divinikey x Modokey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KB0301K Macro 1 Macro Pad",
    "brand": "DOIO",
    "tags": [
      "Macropad",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KB1601 Macro 3 Macro Pad",
    "brand": "DOIO",
    "tags": [
      "Macropad",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KB16B02 Macro Updated Macro Pad",
    "brand": "DOIO",
    "tags": [
      "Macropad",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KB64G01 Game64 withTriple Control",
    "brand": "DOIO",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DoubleShell DS84i",
    "brand": "Double shell",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DS102i",
    "brand": "Double shell",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F96",
    "brand": "Double shell",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DRK-601R",
    "brand": "DRK",
    "tags": [
      "60%",
      "Aluminum"
    ]
  },
  {
    "name": "ALT",
    "brand": "Drop",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ALT High-Profile",
    "brand": "Drop",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CTRL",
    "brand": "Drop",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CTRL High-Profile",
    "brand": "Drop",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CSTM80",
    "brand": "Drop",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Polycarbonate",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ENTR",
    "brand": "Drop",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Soldered"
    ]
  },
  {
    "name": "SHIFT V2",
    "brand": "Drop",
    "tags": [
      "1800-Compact",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "The Lord of the Rings TKL",
    "brand": "Drop",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum"
    ]
  },
  {
    "name": "Tokyo60 Keyboard Kit",
    "brand": "Drop",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "WOBKEY Rainy75 Mechanical Keyboard",
    "brand": "Drop",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "A75 Pro",
    "brand": "DrunkDeer",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G60",
    "brand": "DrunkDeer",
    "tags": [
      "60%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G65",
    "brand": "DrunkDeer",
    "tags": [
      "65%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Bethesda x Ducky Tinker 75",
    "brand": "Ducky",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Dimanche Peter Pan One 2 Pro",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Mecha Pro SF",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 2 Mini",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 2 Mini Pro Classic",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "One 2 Mini Pro Pure",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 2 Phantom",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "One 2 Phantom Black",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "One 2 Pro",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 2 Pro Classic",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 2 Pro Pudding Edition",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "One 2 SF",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 2 SF Pure",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 (60%)",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 (65%)",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 (Full-Size)",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 (TKL)",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Aura Clear",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Carbon",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Hotswap"
    ]
  },
  {
    "name": "One 3 Classic",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Daybreak",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Daybreak SF",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Gossamer",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap"
    ]
  },
  {
    "name": "One 3 Mini Mist",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Mini Pro Nazca Triple Shot",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Mist",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Pro (60%)",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Pro (Full-Size)",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Pro Nazca (60%)",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Pro Nazca (Full-Size)",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Pro Nazca Triple Shot",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Pure",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 SF Classic",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 SF Mist",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One 3 Yellow",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "One Mini",
    "brand": "Ducky",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "One X",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "One X Inductive",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "One X Mini",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Gasket Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "One X Mini Inductive",
    "brand": "Ducky",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Origin",
    "brand": "Ducky",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Origin Vintage",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Outlaw 65",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible",
      "Carbon Fiber"
    ]
  },
  {
    "name": "ProjectD Tinker 75",
    "brand": "Ducky",
    "tags": [
      "75%",
      "Hotswap"
    ]
  },
  {
    "name": "Tinker 65 POM Edition ProjectD",
    "brand": "Ducky",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Year of the Snake 2025 Limited Edition",
    "brand": "Ducky",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zero 6108",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Zero 6108 Classic",
    "brand": "Ducky",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Strawberry Frog One 3 Mini",
    "brand": "Ducky x MK",
    "tags": [
      "60%",
      "Hotswap"
    ]
  },
  {
    "name": "Miya Mac Pro Sakura",
    "brand": "Ducky x Varmilo",
    "tags": [
      "65%",
      "Tray Mount"
    ]
  },
  {
    "name": "DK6",
    "brand": "dumang",
    "tags": [
      "Split Keyboard",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hi Keys",
    "brand": "Durgod",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K310 Taurus",
    "brand": "Durgod",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "K320/K310",
    "brand": "Durgod",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "K330W",
    "brand": "Durgod",
    "tags": [
      "60%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K610W/K620W",
    "brand": "Durgod",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K610W/K620W Backlight",
    "brand": "Durgod",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K615W",
    "brand": "Durgod",
    "tags": [
      "Full-size / 100%",
      "Sandwich Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "S230",
    "brand": "Durgod",
    "tags": [
      "65%",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Taurus 310 Nebula",
    "brand": "Durgod",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GT75",
    "brand": "Dwarf Wangchuan",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GuangQi40",
    "brand": "Dwarf Wangchuan",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Defy",
    "brand": "Dygma",
    "tags": [
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Raise 2",
    "brand": "Dygma",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ESU67 HE Cover 2in1",
    "brand": "EAZSOO STUDIO",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Aluminum Sofle Kit",
    "brand": "EMK",
    "tags": [
      "60%",
      "Split Keyboard",
      "Aluminum",
      "Anodized",
      "Ortholinear"
    ]
  },
  {
    "name": "KB65HE HE",
    "brand": "Endgame Gear",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Delirium TKL",
    "brand": "Envious Designs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Cerakoted",
      "Hotswap"
    ]
  },
  {
    "name": "ATO87 HE Series",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Brick 87",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Carbon60",
    "brand": "Epomaker",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Cypher 81",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Cypher 96",
    "brand": "Epomaker",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DynaTab 75",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DynaTab 75X",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "EA75",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "EK21",
    "brand": "Epomaker",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "EK75",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Fighting68 HE Series",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G84",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Galaxy65",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Galaxy68",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Galaxy70",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Galaxy80",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Hack 59",
    "brand": "Epomaker",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "HE65 Mec",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "HE68",
    "brand": "Epomaker",
    "tags": [
      "Gasket Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HE68 Lite",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HE75 Mag",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "HE80",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Luma84",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Magcore 87",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Magforce 68",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "P65",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "P87",
    "brand": "Epomaker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK81",
    "brand": "Epomaker",
    "tags": [
      "75%",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "RT100",
    "brand": "Epomaker",
    "tags": [
      "Gasket Mount",
      "OLED Screen",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Shadow-X",
    "brand": "Epomaker",
    "tags": [
      "Gasket Mount"
    ]
  },
  {
    "name": "Split 65",
    "brand": "Epomaker",
    "tags": [
      "65%",
      "Top Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TH40",
    "brand": "Epomaker",
    "tags": [
      "40%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TH85",
    "brand": "Epomaker",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TH99",
    "brand": "Epomaker",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TH108",
    "brand": "Epomaker",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Tide Alice",
    "brand": "Epomaker",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tide49",
    "brand": "Epomaker",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "76 'Hot Dox' V2",
    "brand": "Ergodox",
    "tags": [
      "Split Keyboard",
      "Acrylic",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AE68",
    "brand": "Everglide",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SK68",
    "brand": "Everglide",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SK87",
    "brand": "Everglide",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SU64 HE Magnetic PCB Module",
    "brand": "Everglide",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "Evo75",
    "brand": "Evoworks",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Arisu Unibody",
    "brand": "FalbaTech",
    "tags": [
      "Alice / Arisu",
      "Wood"
    ]
  },
  {
    "name": "Atreus42 FT",
    "brand": "FalbaTech",
    "tags": [
      "Wood"
    ]
  },
  {
    "name": "Atreus62 FT",
    "brand": "FalbaTech",
    "tags": [
      "Wood"
    ]
  },
  {
    "name": "Corne",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Corne mini",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "Corne Wireless",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ErgoDash Wireless",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ErgoDox FT",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "Ergodox FT Low Profile",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Let's Split",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "MiniDox",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ReDOX",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ReDOX FT",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ReDOX FT Gaming Version RGB (one hand)",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ReDOX FT Low Profile Gaming RGB (one hand)",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ReDOX FT Wireless",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ReDOX Gaming Version (one hand)",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ReDOX Wireless",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "Redox Stone",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "Sofle",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "Sofle Wireless",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "YamPAD",
    "brand": "FalbaTech",
    "tags": [
      "Numpad",
      "Wood"
    ]
  },
  {
    "name": "NT Pad Keyboard Kit",
    "brand": "Fancy",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "V81 Plus",
    "brand": "Fancy",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MAXFIT81 MK910",
    "brand": "Fantech",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MAXFIT81 MK910 VIBE Edition",
    "brand": "Fantech",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Alice75",
    "brand": "Feker",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Alice80",
    "brand": "Feker",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Alice98",
    "brand": "Feker",
    "tags": [
      "Gasket Mount",
      "OLED Screen",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IK105/IK85 Series",
    "brand": "Feker",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "JEET65 HE",
    "brand": "Feker",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K75",
    "brand": "Feker",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "P\u00faca",
    "brand": "FFKeebs",
    "tags": [
      "Macropad",
      "Sandwich Mount",
      "FR4"
    ]
  },
  {
    "name": "MAD 60 HE Flagship Keyboard",
    "brand": "FGG",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "MAD 60 HE RGB Keyboard",
    "brand": "FGG",
    "tags": [
      "65%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "AmpliGame GK1 ANSI Keyboard",
    "brand": "Fifine",
    "tags": [
      "65%",
      "ANSI Layout"
    ]
  },
  {
    "name": "AmpliGame GK1W ANSI Keyboard",
    "brand": "Fifine",
    "tags": [
      "65%",
      "ANSI Layout",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Full Size Convertible KOBO Frame (Candy Cherry)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size Convertible KOBO Frame (Candy Lime)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size Convertible KOBO Frame (Galaxy Gold)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size Convertible KOBO Frame (Mother of Pearl)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size Convertible KOBO Frame (Wood Pink)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size KOBO Frame (Candy Lime)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size KOBO Frame (Mardi Gras Edition)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Full Size KOBO Frame (Wood Pink)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Majestouch 2",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Majestouch 2SC (Full-size)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 2SC (TKL)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 2SS Edition (Full-size)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 2SS Edition (TKL)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 3 (Full-size)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 3 (TKL)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 3 Convertible (Full-size)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Majestouch 3 Convertible (TKL)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Majestouch 3 Convertible 3X",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Majestouch 3 Ninja (Full-size)",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 3 Ninja (TKL)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch 3 Ninja Laser Engraved",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Majestouch Lumi S",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch Lumi S (TKL)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch Minila R Convertible",
    "brand": "Filco",
    "tags": [
      "60%",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Majestouch Minila R Convertible Asagi",
    "brand": "Filco",
    "tags": [
      "60%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Majestouch Minila R Convertible Sky",
    "brand": "Filco",
    "tags": [
      "60%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Majestouch Ninja",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Majestouch Stingray",
    "brand": "Filco",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Majestouch TKSP Combo",
    "brand": "Filco",
    "tags": []
  },
  {
    "name": "Majestouch Xacro M3A",
    "brand": "Filco",
    "tags": [
      "65%",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch Xacro M10S",
    "brand": "Filco",
    "tags": [
      "Split Keyboard",
      "Tray Mount"
    ]
  },
  {
    "name": "Majestouch Xacro M10SP",
    "brand": "Filco",
    "tags": [
      "65%",
      "Split Keyboard",
      "Tray Mount"
    ]
  },
  {
    "name": "TKL Convertible KOBO Frame (Candy Lime)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "TKL Convertible KOBO Frame (Liquid Blue)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "TKL Convertible KOBO Frame (Space City Edition)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "TKL Convertible KOBO Frame (Teal Lacquer)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "TKL Convertible KOBO Frame (Wood Pink)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "TKL KOBO Frame (Liquid Blue)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "TKL KOBO Frame (Mardi Gras Edition)",
    "brand": "Filco",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Phoenix Keyboard Kit",
    "brand": "Finder Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Sandwich Mount",
      "Aluminum",
      "Brass"
    ]
  },
  {
    "name": "KB3 HiFi Audio Mechanical Keyboard",
    "brand": "FiiO",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "B67 Mojito",
    "brand": "Firstblood",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B81",
    "brand": "Firstblood",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Blackhawk TKL Kit",
    "brand": "Flashquark",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Custom 75% Acrylic Kit",
    "brand": "Flashquark",
    "tags": [
      "75%",
      "Tray Mount",
      "Acrylic",
      "RGB Underglow"
    ]
  },
  {
    "name": "Falcon Elite TKL Kit",
    "brand": "Flashquark",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Horizon Z QMK Edition Kit",
    "brand": "Flashquark",
    "tags": [
      "60%",
      "Tray Mount",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CMK68",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CMK75",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CMK87",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CMK98",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CMK98 Candy",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CMK99",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F12 Box",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FL750",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FL100",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GP75",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GP87",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GP108",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MK870",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "OG87/OG104 Retro",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OG98 Retro",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Q75",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X80",
    "brand": "FL\u00b7ESPORTS",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Corne Cherry v3",
    "brand": "foostan",
    "tags": [
      "40%",
      "Split Keyboard",
      "FR4",
      "Acrylic",
      "RGB Underglow"
    ]
  },
  {
    "name": "Corne Choc Low Profile RGB",
    "brand": "foostan",
    "tags": [
      "40%",
      "Split Keyboard",
      "FR4",
      "Acrylic",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "D68",
    "brand": "Fopato",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "H98",
    "brand": "Fopato",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "P98",
    "brand": "Fopato",
    "tags": [
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "EK8870 Computer Mouse Combo",
    "brand": "FUDE",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TMO V2 Round 2",
    "brand": "Funderburker",
    "tags": [
      "Top Mount",
      "RGB Underglow",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "F75 S",
    "brand": "Furycube",
    "tags": [
      "75%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F75S",
    "brand": "Furycube",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "F75 Ultra",
    "brand": "Furycube",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "F75V2",
    "brand": "Furycube",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "F75V2 Pro",
    "brand": "Furycube",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "F75V2 Ultra",
    "brand": "Furycube",
    "tags": [
      "75%",
      "Gasket Mount",
      "Bottom Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "GT80",
    "brand": "Furycube",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Bottom Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Freewolf M88 Feeling",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Freewolf M96",
    "brand": "GamaKay",
    "tags": [
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K61 Pro",
    "brand": "GamaKay",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "LK75",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SN75",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TK68 TK68PD",
    "brand": "GamaKay",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TK75 HE 75% TK68 HE",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TK75 Pro",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TK75 V2 Silent",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TK75HE V2 Polling Rate RT Accuracy",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "HELLOGANSS HS75T",
    "brand": "Ganss",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "HELLOGANSS HS98T Pro",
    "brand": "Ganss",
    "tags": [
      "Sandwich Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "HELLOGANSS XS 75T LCD",
    "brand": "Ganss",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GT60 Pro HE",
    "brand": "Gateron",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "invictus iG 98 Bonanza",
    "brand": "Gateron",
    "tags": [
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "invictus iG 98 Mountain Top",
    "brand": "Gateron",
    "tags": [
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "invictus iG 98 Splashing",
    "brand": "Gateron",
    "tags": [
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "WLMOUSE Ying63 Forged Carbon Fiber HE",
    "brand": "Gateron",
    "tags": [
      "60%",
      "Gasket Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sakura Collab Limited Edition Set",
    "brand": "Gateron x Sikakeyb",
    "tags": []
  },
  {
    "name": "DK1-TKL",
    "brand": "GDK",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Lio87",
    "brand": "GeekElite",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Hajimari65",
    "brand": "Geeksdontpanic",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "60 Percent Aluminum Low Profile Case",
    "brand": "Generic",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "60 Percent Wood Case with Wrist Rest",
    "brand": "Generic",
    "tags": [
      "60%",
      "Tray Mount",
      "Wood"
    ]
  },
  {
    "name": "65 Percent Walnut Case with Wrist Rest",
    "brand": "Generic",
    "tags": [
      "65%",
      "Tray Mount",
      "Wood"
    ]
  },
  {
    "name": "Anode Case",
    "brand": "Generic",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "GH60 Compatible Aluminum Case",
    "brand": "Generic",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Powder Coated"
    ]
  },
  {
    "name": "GH60 Compatible Wood Case",
    "brand": "Generic",
    "tags": [
      "60%",
      "Tray Mount",
      "Wood"
    ]
  },
  {
    "name": "Plastic 60 Percent Keyboard Case",
    "brand": "Generic",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "F1 - 8X V2",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum"
    ]
  },
  {
    "name": "F1-40 722 Barebone Kit",
    "brand": "Geon Works",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "F1-8X V2 Classic",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "FROG TKL",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "FROG TKL 8K",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Frog Mini Pesante",
    "brand": "Geon Works",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Onyx",
    "brand": "Geon Works",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Brass",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GK6",
    "brand": "Gizmo Engineering",
    "tags": [
      "Ortholinear",
      "Tray Mount",
      "Aluminum",
      "Cerakoted"
    ]
  },
  {
    "name": "GK6 LT Keyboard Kit",
    "brand": "Gizmo Engineering",
    "tags": [
      "Ortholinear",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "GK21s Numpad Kit (Aluminum)",
    "brand": "GK",
    "tags": [
      "Numpad",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK21s Numpad Kit (Plastic)",
    "brand": "GK",
    "tags": [
      "Numpad",
      "Tray Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 (Pre-built)",
    "brand": "GK",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "GK61 - Barebone Kit",
    "brand": "GK",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "GK61 Aluminum Case Kit",
    "brand": "GK",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GK61xs Kit",
    "brand": "GK",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK64x Aluminum Case Kit",
    "brand": "GK",
    "tags": [
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GK64xs Kit",
    "brand": "GK",
    "tags": [
      "Tray Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GMMK (Compact)",
    "brand": "Glorious",
    "tags": [
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK (Full-Size)",
    "brand": "Glorious",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK (TKL)",
    "brand": "Glorious",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK 2 (65%)",
    "brand": "Glorious",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GMMK 2 (96%)",
    "brand": "Glorious",
    "tags": [
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GMMK 3 HE Prebuilt (100%)",
    "brand": "Glorious",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Badge / Logo",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK 3 HE Prebuilt (65%)",
    "brand": "Glorious",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Badge / Logo",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK 3 HE Prebuilt (75%)",
    "brand": "Glorious",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Badge / Logo",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK 3 PRO Barebones (100%)",
    "brand": "Glorious",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Badge / Logo",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK 3 PRO Barebones (65%)",
    "brand": "Glorious",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Badge / Logo",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK 3 PRO Barebones (75%)",
    "brand": "Glorious",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Badge / Logo",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK Numpad",
    "brand": "Glorious",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GMMK PRO 75%",
    "brand": "Glorious",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PC V2",
    "brand": "Glorious",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Alpha 61 Barebone Kit",
    "brand": "GoblinTechKeys",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Alpha 82 Barebone Kit",
    "brand": "GoblinTechKeys",
    "tags": [
      "75%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Alpha 87 Barebone Kit",
    "brand": "GoblinTechKeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Alpha 98 Barebone Kit",
    "brand": "GoblinTechKeys",
    "tags": [
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Alpha 108 Barebone Kit",
    "brand": "GoblinTechKeys",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Custom GMK67",
    "brand": "GoblinTechKeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Type K Keyboard Kit",
    "brand": "Gok's",
    "tags": [
      "60%",
      "Alice / Arisu",
      "Aluminum",
      "Polycarbonate"
    ]
  },
  {
    "name": "GG75 Gasket Kit",
    "brand": "Gopolar",
    "tags": [
      "75%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Tai-Chi GG86",
    "brand": "Gopolar",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "OLED Screen",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "TaiChi GG87",
    "brand": "Gopolar",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "OLED Screen",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Mercury K1",
    "brand": "GravaStar",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Macross65",
    "brand": "Gray Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "SPACE65:CyberVoyager",
    "brand": "Gray Studio",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Space65 \u2162",
    "brand": "Gray Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "SPACE80: Apollo",
    "brand": "Gray Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Space82%: Blade Runner",
    "brand": "Gray Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Think6.5 V1",
    "brand": "Gray Studio",
    "tags": [
      "65%",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "Think6.5 V2",
    "brand": "Gray Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "Think6.5 V3",
    "brand": "Gray Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Wraith 60",
    "brand": "Grit",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Studio",
    "brand": "HHKB",
    "tags": [
      "60%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL75 V2",
    "brand": "HJS",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Macaron65",
    "brand": "HMX Click Inc",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Barix87 Pro",
    "brand": "Heavy shell",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Kira96",
    "brand": "Heavy shell",
    "tags": [
      "Aluminum",
      "Polycarbonate",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Kira96 Three Mode Transparent",
    "brand": "HEAVY SHELL",
    "tags": [
      "Polycarbonate",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Baldr 60",
    "brand": "Helheim",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "Aaru Divine Egyptian Hieroglyphic Relievo",
    "brand": "Helix Lab",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Aaru TKL Egyptian Hieroglyphic Relievo Keyboard Kit",
    "brand": "Helix Lab",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Brass"
    ]
  },
  {
    "name": "Gemini Dawn",
    "brand": "Hexgears",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Gemini Dusk",
    "brand": "Hexgears",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Immersion A3 TKL Wireless Low-Profile",
    "brand": "Hexgears",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Impulse Hot-Swap RGB",
    "brand": "Hexgears",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Nova Laser Etched",
    "brand": "Hexgears",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Venture",
    "brand": "Hexgears",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "X-1",
    "brand": "Hexgears",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "CHOPPER",
    "brand": "HIBI",
    "tags": [
      "40%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "HIBIKI",
    "brand": "HIBI",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "JUNE R3",
    "brand": "HIBI",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "JUNIOR",
    "brand": "HIBI",
    "tags": [
      "Numpad",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MIA",
    "brand": "HIBI",
    "tags": [
      "Macropad",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "BLACKICE Base 65 Hotswap Gaming Keyboard",
    "brand": "Higround",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Hunter x Hunter Basecamp 65+",
    "brand": "Higround",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "LAVAROCK Base 65 Hotswap Gaming Keyboard",
    "brand": "Higround",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "SNOWSTONE Base 65 Hotswap Gaming Keyboard",
    "brand": "Higround",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "x Street Fighter Base 65 Keyboard - Akuma (Monochrome)",
    "brand": "Higround",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "PS5 TAC - Tactical Assault Commander",
    "brand": "Hori",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "Y Serial",
    "brand": "Hyeku",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Alloy Origins",
    "brand": "HyperX",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alloy Origins 60",
    "brand": "HyperX",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alloy Origins 65",
    "brand": "HyperX",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alloy Origins Core",
    "brand": "HyperX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alloy Origins PBT",
    "brand": "HyperX",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Alloy Rise",
    "brand": "HyperX",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alloy Rise 75",
    "brand": "HyperX",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alloy Rise 75 Wireless",
    "brand": "HyperX",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "YK75",
    "brand": "iBlancod",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ID67 V2 65% Barebones Kit",
    "brand": "IDOBAO",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "ID67plus Three Mode Assembled MX",
    "brand": "IDOBAO",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Acrylic",
      "Powder Coated",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ID80 LAVA 75% Hot Swap Assembled",
    "brand": "IDOBAO",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Acrylic",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IDOBAO ID80V2",
    "brand": "IDOBAO",
    "tags": [
      "75%",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Very Peri Series MX Mechanical Keyboard",
    "brand": "IDOBAO",
    "tags": [
      "65%",
      "75%",
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "C87/C200/C104/C210",
    "brand": "Ikbc",
    "tags": [
      "Full-size / 100%",
      "Aluminum"
    ]
  },
  {
    "name": "W200 2.4G BT",
    "brand": "Ikbc",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Aozora",
    "brand": "iLumKB",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Simpler60 V2",
    "brand": "iLumkb",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Infi75",
    "brand": "Infiverse",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Parabolica60",
    "brand": "iNN Studio",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "E-Starling",
    "brand": "Invokeys Co.",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "1+1 TKL",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "A80 / F80 Explorer",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Ardbeg 65",
    "brand": "IQUNIX",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "E-Coated"
    ]
  },
  {
    "name": "EZ60 / EZ63",
    "brand": "IQUNIX",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "EZ80 Dark Side RS",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "F65 Series",
    "brand": "IQUNIX",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "F97 Camping",
    "brand": "IQUNIX",
    "tags": [
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F97 Happy Ape",
    "brand": "IQUNIX",
    "tags": [
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F97 Series",
    "brand": "IQUNIX",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "F97 Wintertide",
    "brand": "IQUNIX",
    "tags": [
      "Per-Key RGB"
    ]
  },
  {
    "name": "L80 Christmas",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "L80 Formula Typing",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "L80 Series",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "M80 Purry Cat",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Magi65",
    "brand": "IQUNIX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MQ80",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Nature 65",
    "brand": "IQUNIX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Nature 80 Aura",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "OG80 Camping",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OG80 Hitchhiker",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OG80 Side",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OG80 Side RS Version",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OG80 Wintertide",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OG80 Wormhole",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Q66 Happy Ape",
    "brand": "IQUNIX",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Q66 Series",
    "brand": "IQUNIX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "SUPER 1+1 TKL",
    "brand": "IQUNIX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TILLY 60",
    "brand": "IQUNIX",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "ZONEX 75",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ZX75 Camping",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ZX75 Gravity Wave",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ZX75 Happy Ape",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ZX75 Series",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "ZX75 Side RS Version",
    "brand": "IQUNIX",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "IYX MU68/MU68 Pro",
    "brand": "Irok",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "IYX POLAR75 75%",
    "brand": "Irok",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MG68 Series",
    "brand": "Irok",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MG75 Pro MG75MAX",
    "brand": "Irok",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ND63 Pro",
    "brand": "Irok",
    "tags": [
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "A3",
    "brand": "Jamesdonkey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "A3 3.0",
    "brand": "Jamesdonkey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "A3 Cyan",
    "brand": "Jamesdonkey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "A3 HE",
    "brand": "Jamesdonkey",
    "tags": [
      "75%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "R2",
    "brand": "Jamesdonkey",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "R2 2.0",
    "brand": "Jamesdonkey",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "R3 TMR",
    "brand": "Jamesdonkey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "R4",
    "brand": "Jamesdonkey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "RS2 4.0",
    "brand": "Jamesdonkey",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "January Keyboard Kit",
    "brand": "January",
    "tags": []
  },
  {
    "name": "Cloudline",
    "brand": "JJW",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Cornix",
    "brand": "JZF",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Pulsar Xboard QS",
    "brand": "Kailh",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Model VI",
    "brand": "Kataaa",
    "tags": [
      "65%",
      "Tray Mount",
      "Steel / Stainless Steel",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Israfel",
    "brand": "KBDcraft",
    "tags": [
      "Split Keyboard",
      "Gasket Mount",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Kit Adam",
    "brand": "KBDcraft",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Kit Lilith Q",
    "brand": "KBDcraft",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Sachiel",
    "brand": "KBDcraft",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount"
    ]
  },
  {
    "name": "5 Degree Frosted Acrylic 60% Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "5\u00b0 60% Anodized Aluminum Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "60% Anodized Aluminum Keyboard Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "60% Plastic Mechanical Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "Agar Mini MX",
    "brand": "KBDFans",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Athena 1800",
    "brand": "KBDFans",
    "tags": [
      "Top Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Blade 60 Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Acrylic",
      "Anodized"
    ]
  },
  {
    "name": "Blade60 / D60",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Blade65 / D65",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "BOOP REDUX Hot-Swappable Gasket Top 67keys Kit",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Boop redux Count Dracula Latin Base",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Boop redux crosshair",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Command 65 R2",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Corgi Fairlady Alice",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Corgi Fairlady Alice Beach Coconut",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "D60Lite X EPBT 6085",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Dusk 67 Corporate Beige",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Dusk 67 Inkdrop",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Dusk 67 Pastel",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Dusk 67 Wood",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Tray Mount",
      "Wood",
      "Hotswap"
    ]
  },
  {
    "name": "DUSK67",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "DUSK67 Walnut",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Wood",
      "Hotswap"
    ]
  },
  {
    "name": "Dusk67 Keyboard",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Wood",
      "Hotswap"
    ]
  },
  {
    "name": "DZ60",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "Holy60 MM HE Barking team",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Holy60 no signal",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Holy60 Powder Transparent",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD67 Lite",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "KBD67 Lite R3",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD67 MKIII",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "KBD67 V3 65% Aluminum Case",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "KBD68 Wood",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Tray Mount",
      "Wood"
    ]
  },
  {
    "name": "KBD75 V2 75% Anodized Aluminum Case",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "KBD75 v3.1 Barebones 75% DIY Kit",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "KBD75v2 Case",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "KBD75v2 Wireless Hotswap Kit",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "KBD8X MKIII",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "KBD8X MKIII Crosshair",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD8X MKIII Emma",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD8X MKIII Inkdrop",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBD8X MKIII Mischief",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBDPAD MKII Numpad Kit",
    "brand": "KBDFans",
    "tags": [
      "Numpad",
      "Top Mount"
    ]
  },
  {
    "name": "Kunlun",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Margo 65% Keyboard",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Margo Emma",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Margo no signal",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Margo Tape Radio",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MM HE",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Odin 75",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Odin 75 Courage",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Odin V2",
    "brand": "KBDFans",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "PAVLOV crosshair",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PAVLOV Emma",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Pavlov",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "PBTfans Klein",
    "brand": "KBDFans",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Taco-75",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tachyon",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tiger 80",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tiger Lite",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "Tiger Lite Gaming TKL Keyboard",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tiger Lite Neon R2 Base glitter",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tofu 60% Acrylic Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Tofu 60% Aluminum Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tofu 60% Plastic Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "TOFU 60% Redux",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Gasket Mount",
      "Tray Mount",
      "Aluminum",
      "Acrylic",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tofu60 2.0",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tofu60 Case (Acrylic)",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Tofu60 Case (Aluminum)",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "TOFU60 Redux Case",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Acrylic",
      "Anodized",
      "E-Coated",
      "Powder Coated"
    ]
  },
  {
    "name": "Tofu60 Redux Count Dracula",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tofu65 2.0",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Tofu65 Acrylic Case",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Tofu65 Aluminum Case",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tofu65 Case (Acrylic)",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Tofu65 Case (Aluminum)",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tofu84",
    "brand": "KBDFans",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "TofuTKL",
    "brand": "KBDFans",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TofuJR",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Flat60",
    "brand": "KBParadise",
    "tags": [
      "65%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "V60 Standard",
    "brand": "KBParadise",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "V60 Type R Polestar Vintage",
    "brand": "KBParadise",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V80 Front Print",
    "brand": "KBParadise",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "V80 V2 Crystal Polycarbonate",
    "brand": "KBParadise",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap"
    ]
  },
  {
    "name": "V80 Vintage",
    "brand": "KBParadise",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "KBN65",
    "brand": "KBNordic",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "KBNT-80",
    "brand": "KBNordic",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "KL-90 PC",
    "brand": "KDS",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "CorneV4ProMicroEdition",
    "brand": "Kea Workshop",
    "tags": [
      "40%",
      "Split Keyboard",
      "Plateless",
      "3D Printed"
    ]
  },
  {
    "name": "Kiwi36-Split",
    "brand": "Kea Workshop",
    "tags": [
      "40%",
      "Split Keyboard",
      "Plateless",
      "3D Printed"
    ]
  },
  {
    "name": "SeagullMacropad",
    "brand": "Kea Workshop",
    "tags": [
      "Numpad",
      "Macropad"
    ]
  },
  {
    "name": "therhinopad",
    "brand": "Kea Workshop",
    "tags": [
      "Numpad",
      "Macropad"
    ]
  },
  {
    "name": "BFO-9000",
    "brand": "Keeb.io",
    "tags": [
      "Full-size / 100%",
      "Split Keyboard",
      "FR4",
      "Acrylic",
      "Ortholinear"
    ]
  },
  {
    "name": "Chiri CE",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Split Keyboard",
      "Aluminum",
      "Hotswap",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Choconum",
    "brand": "Keeb.io",
    "tags": [
      "Numpad",
      "Macropad",
      "Tray Mount"
    ]
  },
  {
    "name": "Convolution",
    "brand": "Keeb.io",
    "tags": [
      "65%",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "DSP40",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Tray Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "FoldKB",
    "brand": "Keeb.io",
    "tags": [
      "60%",
      "Ortholinear",
      "FR4",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Fourier v1.3 Split Staggered",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Hotswap"
    ]
  },
  {
    "name": "Iris",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Aluminum",
      "FR4",
      "Acrylic",
      "RGB Underglow"
    ]
  },
  {
    "name": "KBO-5000",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Nyquist/Levinson",
    "brand": "Keeb.io",
    "tags": [
      "60%",
      "40%",
      "Split Keyboard",
      "FR4",
      "Acrylic",
      "Ortholinear"
    ]
  },
  {
    "name": "Quefrency",
    "brand": "Keeb.io",
    "tags": [
      "65%",
      "Split Keyboard",
      "Aluminum",
      "FR4",
      "Acrylic",
      "Anodized"
    ]
  },
  {
    "name": "Reverb",
    "brand": "Keeb.io",
    "tags": [
      "60%",
      "Split Keyboard",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Sinc",
    "brand": "Keeb.io",
    "tags": [
      "75%",
      "Split Keyboard",
      "FR4",
      "Acrylic",
      "Hotswap"
    ]
  },
  {
    "name": "Viterbi",
    "brand": "Keeb.io",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "FR4",
      "Acrylic",
      "Ortholinear"
    ]
  },
  {
    "name": "Waterfowl",
    "brand": "Keeb.io",
    "tags": [
      "40%",
      "Split Keyboard",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "WTF60",
    "brand": "Keeb.io",
    "tags": [
      "60%",
      "Tray Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Basketweave",
    "brand": "KEEBD",
    "tags": [
      "Alice / Arisu",
      "Rotary Knob / Encoder",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Choc V",
    "brand": "KEEBD",
    "tags": [
      "40%"
    ]
  },
  {
    "name": "Contra",
    "brand": "KEEBD",
    "tags": [
      "40%"
    ]
  },
  {
    "name": "Corne Choc",
    "brand": "KEEBD",
    "tags": [
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Corne MX",
    "brand": "KEEBD",
    "tags": [
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Corne v3",
    "brand": "KEEBD",
    "tags": [
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lily58 LP",
    "brand": "KEEBD",
    "tags": [
      "Hotswap",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Lily58 MX",
    "brand": "KEEBD",
    "tags": [
      "Hotswap"
    ]
  },
  {
    "name": "Lily58 Pro",
    "brand": "KEEBD",
    "tags": [
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap"
    ]
  },
  {
    "name": "Lumberjack 5x12 Ortholinear",
    "brand": "KEEBD",
    "tags": [
      "60%",
      "Ortholinear",
      "Tray Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Mt. Choc",
    "brand": "KEEBD",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "Plain60-C",
    "brand": "KEEBD",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Reviung 41",
    "brand": "KEEBD",
    "tags": [
      "40%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Rhymestone Split",
    "brand": "KEEBD",
    "tags": [
      "40%",
      "Split Keyboard",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Sofle v1.1",
    "brand": "KEEBD",
    "tags": [
      "Hotswap"
    ]
  },
  {
    "name": "Sofle v2",
    "brand": "KEEBD",
    "tags": [
      "OLED Screen",
      "Hotswap"
    ]
  },
  {
    "name": "Sofle v2.1",
    "brand": "KEEBD",
    "tags": [
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "The Mark: 65",
    "brand": "KEEBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Treadstone48",
    "brand": "KEEBD",
    "tags": [
      "OLED Screen"
    ]
  },
  {
    "name": "Ciel 60",
    "brand": "KEEBERIA",
    "tags": [
      "60%",
      "Gasket Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "Tiramisuit",
    "brand": "KEEBERIA",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Freebird TKL",
    "brand": "KeebsForAll",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Freebird60",
    "brand": "KeebsForAll",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Kronos 60%",
    "brand": "Keebscape.co",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "Mega",
    "brand": "Keebwerk",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nano Slider Macropad",
    "brand": "Keebwerk",
    "tags": [
      "Macropad",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Swiss Cheeseboard",
    "brand": "Keebwerk",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "1980 Series K87/K98",
    "brand": "Kemove",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B1 Pro",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B2 Pro",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B33",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B36",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B6 Pro",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "C1 Pro",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "C2",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "C2 Pro",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "C3 Pro",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "DayZ",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K0 Max Numpad",
    "brand": "Keychron",
    "tags": [
      "Numpad",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K1 Version 6",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K1 Max",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K1 Pro",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K2 (V2)",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Injection Molded"
    ]
  },
  {
    "name": "K2 HE",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Wood",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K2 Max",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K2 Pro",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K3 Max",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K3 Pro",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K3 V3",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K4 HE",
    "brand": "Keychron",
    "tags": [
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K4 Max",
    "brand": "Keychron",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K4 Pro",
    "brand": "Keychron",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K4 Version 3",
    "brand": "Keychron",
    "tags": [
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K5 Max",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K5 Pro",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K5 V2",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K6 HE",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K6 Pro",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K7 Max",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K7 Pro",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K8 HE",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K8 Max",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K8 Pro",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K9 Max",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K9 Pro",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K10 HE",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K10 Max",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K10 Pro",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K10 V2",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K11 Max",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K12",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K13 Max",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K13 Pro",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K14 Pro",
    "brand": "Keychron",
    "tags": [
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K15 Max Alice",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K17 Max",
    "brand": "Keychron",
    "tags": [
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Myth Wukong",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "OnePlus Pro Winter Bonfire",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Q0",
    "brand": "Keychron",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Q0 Max Numpad",
    "brand": "Keychron",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q1",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q1 HE",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q1 Max",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q1 Pro",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q1 V1",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Q1 V2",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q2",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q2 HE",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q2 Max",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q3",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q3 HE",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q3 Max",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q3 Pro",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q4",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q4 HE",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q4 Pro",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q5",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q5 HE",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q5 Max",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q5 Pro",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q6",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q6 HE",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q6 Max",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q7",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q8 Alice",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q8 Max Alice",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q8 Pro Alice",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q9",
    "brand": "Keychron",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q10 Alice",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q10 Max Alice",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q10 Pro Alice",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q11",
    "brand": "Keychron",
    "tags": [
      "Tray Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q12",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q12 Max",
    "brand": "Keychron",
    "tags": [
      "Southpaw",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q13 Max Alice",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q13 Pro Alice",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q14 Pro Alice",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q15 Max",
    "brand": "Keychron",
    "tags": [
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q65",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Q65 Max",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V1",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V1 Max",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V2",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Tray Mount",
      "Injection Molded",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V2 Max",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V3",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Injection Molded",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V3 Max",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V4",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V4 Max",
    "brand": "Keychron",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V5",
    "brand": "Keychron",
    "tags": [
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V5 Max",
    "brand": "Keychron",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V6",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V6 Max",
    "brand": "Keychron",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V7",
    "brand": "Keychron",
    "tags": [
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V8",
    "brand": "Keychron",
    "tags": [
      "Alice / Arisu",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V8 Max Alice",
    "brand": "Keychron",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V10 Alice",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "V10 Max Alice",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bone 80",
    "brand": "KeyboardMan x GameZone",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "No. 2/65",
    "brand": "Keycult",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Hotswap"
    ]
  },
  {
    "name": "AJ68CP Metal HE",
    "brand": "Keydous",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "AJ68 Silent",
    "brand": "Keydous",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NJ68CP RT",
    "brand": "Keydous",
    "tags": [
      "65%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ68 ProCP HE",
    "brand": "Keydous",
    "tags": [
      "65%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ80",
    "brand": "Keydous",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ80AP",
    "brand": "Keydous",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ80 Pro",
    "brand": "Keydous",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ81",
    "brand": "Keydous",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ81CP V2",
    "brand": "Keydous",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NJ87 Pro",
    "brand": "Keydous",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ98",
    "brand": "Keydous",
    "tags": [
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NJ98CP V3 HE",
    "brand": "Keydous",
    "tags": [
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Lunar 01",
    "brand": "KeysMe",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Breeze 75",
    "brand": "Kiiboom",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Jade75",
    "brand": "Kiiboom",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Moonshadow 81",
    "brand": "Kiiboom",
    "tags": [
      "75%",
      "Gasket Mount",
      "Acrylic",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Phantom 21",
    "brand": "Kiiboom",
    "tags": [
      "Numpad",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Phantom 81 V2",
    "brand": "Kiiboom",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Phantom 98",
    "brand": "Kiiboom",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TKO Barebone Kit",
    "brand": "Kinesis",
    "tags": [
      "60%",
      "Aluminum"
    ]
  },
  {
    "name": "Keyboard Kit",
    "brand": "Kitsune",
    "tags": []
  },
  {
    "name": "Dolphins75",
    "brand": "Knife Lab",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "67\u00b0 Mechanical Keyboard",
    "brand": "Kono",
    "tags": [
      "65%",
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Discord TKL Mechanical Keyboard",
    "brand": "Kono",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Titan65 Keyboard Kit",
    "brand": "Kono",
    "tags": [
      "65%",
      "Burger Mount",
      "Aluminum",
      "Brass",
      "E-Coated",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Felice",
    "brand": "Kotte & Better Club",
    "tags": [
      "40%",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GMMK2 65%",
    "brand": "ktechs",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "iG98",
    "brand": "ktechs",
    "tags": []
  },
  {
    "name": "K81 Pro",
    "brand": "ktechs",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "Snake60 R2",
    "brand": "ktechs",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "KL-90",
    "brand": "Kul",
    "tags": [
      "75%",
      "Polycarbonate"
    ]
  },
  {
    "name": "Clacker65HE",
    "brand": "LandingPad",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Lucky65v2",
    "brand": "LandingPad",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Molly60",
    "brand": "LandingPad",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Decent 65",
    "brand": "Langelandia",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted",
      "Soldered"
    ]
  },
  {
    "name": "Jet75 Magnetic Gaming Keyboard",
    "brand": "Lamzu",
    "tags": [
      "75%",
      "Aluminum"
    ]
  },
  {
    "name": "Cycle7",
    "brand": "LatamKeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Clavier Pomme 60",
    "brand": "Le Clavier",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "Clavier Y96S",
    "brand": "Le Clavier",
    "tags": []
  },
  {
    "name": "Kit 96%",
    "brand": "Le Clavier",
    "tags": [
      "Tray Mount"
    ]
  },
  {
    "name": "Lelepad Numpad/Macropad",
    "brand": "Lelelab",
    "tags": [
      "Numpad",
      "OLED Screen",
      "Hotswap"
    ]
  },
  {
    "name": "Matra Alice 90 Retro",
    "brand": "Lelelab",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Powder Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Maxum 65 R2",
    "brand": "Lelelab",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Acrylic",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Y2K 76",
    "brand": "Lelelab",
    "tags": [
      "75%",
      "Acrylic",
      "FR4",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Y2K 76 (Pre-built)",
    "brand": "Lelelab",
    "tags": [
      "75%",
      "Acrylic",
      "FR4",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Hi75",
    "brand": "Leobog",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Powder Coated",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Hi86",
    "brand": "Leobog",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Hi8SE",
    "brand": "Leobog",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "K21",
    "brand": "Leobog",
    "tags": [
      "Numpad",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "FC660C",
    "brand": "Leopold",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "FC660M / FC660MBT",
    "brand": "Leopold",
    "tags": [
      "65%",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC660MBT Ash",
    "brand": "Leopold",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC660MBT Vapor",
    "brand": "Leopold",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC630MBT",
    "brand": "Leopold",
    "tags": [
      "60%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC650MDS",
    "brand": "Leopold",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "FC650MDSBT",
    "brand": "Leopold",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC730MBT V2 Coral",
    "brand": "Leopold",
    "tags": [
      "75%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC750R / FC750RBT",
    "brand": "Leopold",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC750RBT Mint",
    "brand": "Leopold",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC750RBT V2",
    "brand": "Leopold",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC900R",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "FC900RBT",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC900RBT Two Tone",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC900RBT V2",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC980M / FC980MBT",
    "brand": "Leopold",
    "tags": [
      "1800-Compact",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FC980MBT Two Tone",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NP900RBT Charcoal",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NP900RBT Two Tone",
    "brand": "Leopold",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Box75 Keyboard Kit",
    "brand": "Lin Design",
    "tags": [
      "75%",
      "Burger Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K87/K87 Pro",
    "brand": "LingBao",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "0xC.pad",
    "brand": "Little Keyboards",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "DracuLad Kit",
    "brand": "Little Keyboards",
    "tags": [
      "Split Keyboard",
      "Sandwich Mount",
      "Acrylic"
    ]
  },
  {
    "name": "1% Misty",
    "brand": "Lofree",
    "tags": [
      "65%",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "1970s",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Block",
    "brand": "Lofree",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Block 98",
    "brand": "Lofree",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Cyberpunk100",
    "brand": "Lofree",
    "tags": [
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DOT Liquid Foundation",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Edge",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Flow",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Flow Lite",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Flow Lite84 Low Profile",
    "brand": "Lofree",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Flow Lite100 Low Profile",
    "brand": "Lofree",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Flow100 Low Profile",
    "brand": "Lofree",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Flow84 Low Profile",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Foundation",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Gift Box",
    "brand": "Lofree",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Lipstick",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Liquid Foundation Numpad",
    "brand": "Lofree",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Loflick100/68 Theme Version",
    "brand": "Lofree",
    "tags": [
      "65%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Loflick100/Loflick68 Connection",
    "brand": "Lofree",
    "tags": [
      "65%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Return",
    "brand": "Lofree",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TOFU68",
    "brand": "Lofree",
    "tags": [
      "65%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TOFU100",
    "brand": "Lofree",
    "tags": [
      "Full-size / 100%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G PRO X 60",
    "brand": "Logitech",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "G PRO X TKL LIGHTSPEED",
    "brand": "Logitech",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Steel / Stainless Steel",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G512",
    "brand": "Logitech",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G515",
    "brand": "Logitech",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "G715 TKL",
    "brand": "Logitech",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G915 LIGHTSPEED (Full-size)",
    "brand": "Logitech",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "G915 LIGHTSPEED (TKL)",
    "brand": "Logitech",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "G915 X TKL",
    "brand": "Logitech",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "K845",
    "brand": "Logitech",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "MX Mechanical (75%)",
    "brand": "Logitech",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "MX Mechanical (Full-size)",
    "brand": "Logitech",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "POP Keys",
    "brand": "Logitech",
    "tags": [
      "75%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Lucky65",
    "brand": "Lucky65",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "60 Pro",
    "brand": "LuminKey",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "E-Coated",
      "External Weight",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "LUMINKEY65",
    "brand": "LuminKey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "External Weight",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "75V2",
    "brand": "LuminKey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "LUMINKEY80",
    "brand": "LuminKey",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "External Weight",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "LUMINKEY98",
    "brand": "LuminKey",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "LUMINO75",
    "brand": "LuminKey",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "LX60",
    "brand": "LuminKey",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Magger 68 HE",
    "brand": "LuminKey",
    "tags": [
      "65%",
      "Sandwich Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Magger68 PlusUltra HE",
    "brand": "LuminKey",
    "tags": [
      "65%",
      "Sandwich Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NOVA Mini Keys",
    "brand": "LuminKey",
    "tags": [
      "Numpad"
    ]
  },
  {
    "name": "Ginkgo65 Keyboard Kit",
    "brand": "M\u2022ONE",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AIR50",
    "brand": "Machenike",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "KT68",
    "brand": "Machenike",
    "tags": [
      "65%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "KT68 Pro",
    "brand": "Machenike",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "Mad60 HE Ultimate",
    "brand": "Madlions",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "Mad68 HE",
    "brand": "Madlions",
    "tags": [
      "65%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Mechrylic 60",
    "brand": "Malvix Studio",
    "tags": [
      "60%",
      "Top Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Mechrylic TKL",
    "brand": "Malvix Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Saturn-60",
    "brand": "Malvix Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Steel / Stainless Steel"
    ]
  },
  {
    "name": "dracuLad",
    "brand": "MangoIV",
    "tags": [
      "40%",
      "Split Keyboard",
      "Plateless",
      "FR4",
      "Acrylic",
      "RGB Underglow"
    ]
  },
  {
    "name": "FK302 Tactile One",
    "brand": "Matias",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "8XV 3 \u2153",
    "brand": "MatrixLab",
    "tags": []
  },
  {
    "name": "Faukwaa",
    "brand": "MatrixLab",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Faukwaa MY-2K",
    "brand": "MatrixLab",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "NOOS",
    "brand": "MatrixLab",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Macro Pad Kit",
    "brand": "MBUK",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "Ace 60",
    "brand": "MCHOSE",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ACE 60 Pro",
    "brand": "MCHOSE",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ace 68",
    "brand": "MCHOSE",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Ace 68 Air",
    "brand": "MCHOSE",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G75 Pro",
    "brand": "MCHOSE",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G87",
    "brand": "MCHOSE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G98",
    "brand": "MCHOSE",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G98 Pro",
    "brand": "MCHOSE",
    "tags": [
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "G98 V2",
    "brand": "MCHOSE",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GX87",
    "brand": "MCHOSE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GX87 Lite",
    "brand": "MCHOSE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "GX87S",
    "brand": "MCHOSE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "GX87 Ultra",
    "brand": "MCHOSE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Jet 75",
    "brand": "MCHOSE",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K99",
    "brand": "MCHOSE",
    "tags": [
      "Gasket Mount"
    ]
  },
  {
    "name": "K99 V2",
    "brand": "MCHOSE",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Mix 87",
    "brand": "MCHOSE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "X75 V2 Office",
    "brand": "MCHOSE",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Z75",
    "brand": "MCHOSE",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Zero75",
    "brand": "MCHOSE",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "LowKey70",
    "brand": "MK",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MK61",
    "brand": "MK",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Point65",
    "brand": "MK",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pulsar PCMK 2 HE",
    "brand": "MK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Pulsar PCMK 3 HE 60",
    "brand": "MK",
    "tags": [
      "60%",
      "Hotswap"
    ]
  },
  {
    "name": "TK101 Number Pad",
    "brand": "MK",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Typist Frozen Llama",
    "brand": "MK",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WLMOUSE Ying75 Forged Carbon Fiber HE",
    "brand": "MK",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K812 Macro Defined",
    "brand": "MKESPN",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "W909 Macro Defined",
    "brand": "MKESPN",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KM16",
    "brand": "MMD",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "KM16 Pro Macropad Numpad",
    "brand": "MMD",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Class65 V3 Keyboard",
    "brand": "MM Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Plateless",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "Envoy",
    "brand": "Mode Designs",
    "tags": [
      "65%",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Loop",
    "brand": "Mode Designs",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "SixtyFive",
    "brand": "Mode Designs",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Sonnet",
    "brand": "Mode Designs",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tempo",
    "brand": "Mode Designs",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Divinikey Tess65 Burgundy",
    "brand": "Modokey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Divinikey Tess65 Sage",
    "brand": "Modokey",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Glove80",
    "brand": "MoErgo",
    "tags": [
      "Split Keyboard"
    ]
  },
  {
    "name": "ERGO",
    "brand": "Momoka",
    "tags": [
      "Split Keyboard"
    ]
  },
  {
    "name": "Hiexa V Series",
    "brand": "Monaco Keys",
    "tags": []
  },
  {
    "name": "Niuniu Tumbler40",
    "brand": "Monaco Keys",
    "tags": [
      "40%"
    ]
  },
  {
    "name": "6067 Aluminium Alloy Keyboard Kit",
    "brand": "MONKA",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "6075Pro Aluminum Mechanical Keyboard Kit",
    "brand": "MONKA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "6087 Aluminium Alloy 80% Keyboard Kit",
    "brand": "MONKA",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "A75 MAX",
    "brand": "MONKA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Kage SE",
    "brand": "Monokei",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "Kei v2 (60%)",
    "brand": "Monokei",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Kei v2 (65%)",
    "brand": "Monokei",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Standard",
    "brand": "Monokei",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Standard - Jujutsu Kaisen Edition",
    "brand": "Monokei",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Standard - Megumi Edition",
    "brand": "Monokei",
    "tags": [
      "65%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Standard - Yuji Edition",
    "brand": "Monokei",
    "tags": [
      "65%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Systems",
    "brand": "Monokei",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Kage TKL",
    "brand": "Monokei x Hand Engineering",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Tomo 75%",
    "brand": "Monokei x TGR",
    "tags": [
      "75%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "FUN60 Max",
    "brand": "MonsGeek",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "FUN60 Ultra",
    "brand": "MonsGeek",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "M1",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M1 HE",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "M1 V3",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M1 V5",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M1 V5 VIA",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M1W",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M1W SP - Pre-built Keyboard Kit",
    "brand": "MonsGeek",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "M1W-SP HE",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "M2 QMK",
    "brand": "MonsGeek",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M3",
    "brand": "MonsGeek",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M3 QMK",
    "brand": "MonsGeek",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M3 TKL - Barebones Keyboard Kit",
    "brand": "MonsGeek",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "M3W",
    "brand": "MonsGeek",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M5 QMK",
    "brand": "MonsGeek",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M5W",
    "brand": "MonsGeek",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M7 VIA DIY Kit",
    "brand": "MonsGeek",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M7W",
    "brand": "MonsGeek",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M7W - Barebones Keyboard Kit",
    "brand": "MonsGeek",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "MG75S HE",
    "brand": "MonsGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Alu XO v3",
    "brand": "Monstargear",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Classic TKL Acrylic",
    "brand": "Monstargear",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Acrylic"
    ]
  },
  {
    "name": "Ninja87Pro",
    "brand": "Monstargear",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Ninja87PRO ALU",
    "brand": "Monstargear",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "stella87",
    "brand": "Monstargear",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum"
    ]
  },
  {
    "name": "Box75",
    "brand": "MtnKbd",
    "tags": [
      "75%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Dropbear60",
    "brand": "MtnKbd",
    "tags": [
      "60%",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap"
    ]
  },
  {
    "name": "Let's Tango",
    "brand": "MtnKbd",
    "tags": [
      "40%",
      "Split Keyboard",
      "Top Mount",
      "Aluminum",
      "Ortholinear"
    ]
  },
  {
    "name": "Split60",
    "brand": "MtnKbd",
    "tags": [
      "60%",
      "Split Keyboard",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Vanguard65",
    "brand": "MtnKbd",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Solar80",
    "brand": "MVKB",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "CK210 Keyboard Kit",
    "brand": "MXRSKEY",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "CK650",
    "brand": "MXRSKEY",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CK820 Aluminum Kit",
    "brand": "MXRSKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "TMOv2 R2",
    "brand": "Mykeyclub",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "JRIS75",
    "brand": "Mykeyclub x IRISLab",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Luck68 Ballcatched",
    "brand": "NE Key",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "OE93 Retro Style",
    "brand": "NE Key",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo-Ergo",
    "brand": "Neo Studio",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Z1 Keyboard",
    "brand": "Neson Studio",
    "tags": []
  },
  {
    "name": "GM560 Pro",
    "brand": "Newmen",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Aluminum"
    ]
  },
  {
    "name": "GM840 Pro",
    "brand": "Newmen",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GM980",
    "brand": "Newmen",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GM1000",
    "brand": "Newmen",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NT19 Numpad",
    "brand": "NextTime",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "@40",
    "brand": "Niuniu",
    "tags": [
      "40%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "@40 Low Profile",
    "brand": "Niuniu",
    "tags": [
      "40%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Low Profile / Choc",
      "Carbon Fiber"
    ]
  },
  {
    "name": "ORTHO Roly-poly 40 R3",
    "brand": "Niuniu",
    "tags": [
      "40%",
      "Ortholinear",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "STAGGERED Roly-poly 40 R3",
    "brand": "Niuniu",
    "tags": [
      "40%",
      "Top Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "ATOM68 ElectroCapacitive",
    "brand": "NIZ",
    "tags": [
      "65%",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Micro 82",
    "brand": "NIZ",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "Plum Atom 68",
    "brand": "NIZ / kprepublic",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "NK65 - Olivia Edition",
    "brand": "NK",
    "tags": [
      "65%",
      "Top Mount",
      "Polycarbonate",
      "Injection Molded"
    ]
  },
  {
    "name": "CP01 60% Mechanical Keyboard Kit",
    "brand": "NOOIR",
    "tags": [
      "60%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "C75 Pro",
    "brand": "Noppoo",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Classic-TKL",
    "brand": "Novelkeys",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "CLASSIC-GLO",
    "brand": "Novelkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "Gingham Keyboard Kit - Picnic Edition",
    "brand": "Novelkeys",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "NK65 - Awaken Edition",
    "brand": "Novelkeys",
    "tags": [
      "65%",
      "Top Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK65 - Entry Edition x Mictl\u00e1n",
    "brand": "Novelkeys",
    "tags": [
      "65%",
      "Top Mount",
      "Polycarbonate",
      "Injection Molded"
    ]
  },
  {
    "name": "NK65 - Mictlan Edition",
    "brand": "Novelkeys",
    "tags": [
      "65%",
      "Top Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK65 - Superuser Edition",
    "brand": "Novelkeys",
    "tags": [
      "65%",
      "Top Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK65 v2 - Aluminum Edition",
    "brand": "Novelkeys",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK87 - Aluminum Edition",
    "brand": "Novelkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NK87 Darkshake Edition",
    "brand": "Novelkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Seigaiha Keyboard Kit",
    "brand": "Novelkeys",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "Skelett 40",
    "brand": "Novelkeys",
    "tags": [
      "40%"
    ]
  },
  {
    "name": "Skelett 60",
    "brand": "Novelkeys",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "RO75",
    "brand": "NPK Club",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Air60 HE",
    "brand": "NuPhy",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "Air60 V2",
    "brand": "NuPhy",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Air75 HE",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Air75 V2",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Air96 V2",
    "brand": "NuPhy",
    "tags": [
      "Aluminum"
    ]
  },
  {
    "name": "BH65",
    "brand": "NuPhy",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Field75",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Field75 HE",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Gem80",
    "brand": "NuPhy",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Halo65 HE",
    "brand": "NuPhy",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Halo65 V2",
    "brand": "NuPhy",
    "tags": [
      "65%",
      "Gasket Mount"
    ]
  },
  {
    "name": "Halo75 V2",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Halo96 V2",
    "brand": "NuPhy",
    "tags": [
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Kick75",
    "brand": "NuPhy",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "2",
    "brand": "Obinslab",
    "tags": [
      "60%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Aurora Input Series 65",
    "brand": "Oblotzky.Industries",
    "tags": [
      "65%",
      "Top Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Aurora Input Series 80",
    "brand": "Oblotzky.Industries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Bauer Lite",
    "brand": "Oblotzky.Industries",
    "tags": [
      "65%",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Berceste",
    "brand": "Oblotzky.Industries",
    "tags": [
      "65%",
      "Plateless",
      "Leaf Spring Mount",
      "Aluminum",
      "Powder Coated"
    ]
  },
  {
    "name": "Aurora65",
    "brand": "Odin Gaming",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Aurora65 LITE",
    "brand": "Odin Gaming",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nova 65",
    "brand": "Odin Gaming",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Botanical MIA",
    "brand": "Omnitype",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "DUALSHOT M6-C",
    "brand": "Omnitype",
    "tags": [
      "Macropad",
      "Aluminum"
    ]
  },
  {
    "name": "Onyx Keyboard",
    "brand": "Onyx",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Dymium 65",
    "brand": "Ordinary Labs",
    "tags": [
      "65%",
      "Gasket Mount",
      "Burger Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "nemui barebones keyboard",
    "brand": "Osume",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "nemui keyboard",
    "brand": "Osume",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "play75",
    "brand": "Osume",
    "tags": [
      "75%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Boop redux Count Dracula",
    "brand": "PBTfans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "VOLT 2.0",
    "brand": "Percent Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Volt Plus+",
    "brand": "Percent Studio",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "FRL 1800 Premium Keyboard",
    "brand": "Phidias",
    "tags": [
      "1800-Compact",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Powder Coated"
    ]
  },
  {
    "name": "ER95",
    "brand": "Piifox",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Walker75",
    "brand": "Piifox",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Command 65 R2 Vintage",
    "brand": "PK x BIOI",
    "tags": [
      "65%",
      "Top Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Through Hole Kit",
    "brand": "Planck",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "PK BIOI Command 65 R2 Vintage",
    "brand": "Play Keyboard",
    "tags": [
      "65%",
      "Top Mount",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "21XX",
    "brand": "Pontus",
    "tags": [
      "1800-Compact",
      "Full-size / 100%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Cerakoted",
      "Soldered"
    ]
  },
  {
    "name": "Prime_E Rev 2 Acrylic Case",
    "brand": "Prime Keyboards",
    "tags": [
      "Tray Mount",
      "Acrylic",
      "Split Spacebar"
    ]
  },
  {
    "name": "Tengu Keyboard Kit",
    "brand": "Project Keyboard",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Angel",
    "brand": "Prophet",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Argyle 60",
    "brand": "proto Keyboards",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Soldered"
    ]
  },
  {
    "name": "J-02 Raw Aluminium",
    "brand": "proto Keyboards",
    "tags": [
      "60%",
      "Top Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Loki65",
    "brand": "proto Keyboards",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Oceanographer",
    "brand": "proto Keyboards",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Soldered"
    ]
  },
  {
    "name": "Mochi40",
    "brand": "Protozoa",
    "tags": [
      "40%",
      "Ortholinear",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Strata TKL",
    "brand": "Protozoa",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Sandwich Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Soldered"
    ]
  },
  {
    "name": "PCMK 2 HE",
    "brand": "Pulsar",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "XBOARD MS",
    "brand": "Pulsar",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "XBOARD QS",
    "brand": "Pulsar",
    "tags": []
  },
  {
    "name": "Ultra",
    "brand": "Pwnage",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Zenblade 65",
    "brand": "Pwnage",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "i101",
    "brand": "Qelec.Studio",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Delta",
    "brand": "Quadrum Labs",
    "tags": [
      "60%",
      "HHKB Layout",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Neo Ergo",
    "brand": "Qwertykeys",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo60 Core",
    "brand": "Qwertykeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo60 Cu",
    "brand": "Qwertykeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo65",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo65 Cu",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo70",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo75 CU",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Bottom Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Neo80",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK Alice Duo",
    "brand": "Qwertykeys",
    "tags": [
      "Alice / Arisu",
      "Split Keyboard",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK65",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "QK65 V2 Classic",
    "brand": "Qwertykeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK75N",
    "brand": "Qwertykeys",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "QK80 Mk2",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Soldered",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "QK80 MK2 Limited Edition",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum"
    ]
  },
  {
    "name": "QK100",
    "brand": "Qwertykeys",
    "tags": [
      "1800-Compact",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "QK101",
    "brand": "Qwertykeys",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Qwertice Kit",
    "brand": "QwertyQop",
    "tags": [
      "65%",
      "Gasket Mount",
      "Acrylic"
    ]
  },
  {
    "name": "75 Keyboard",
    "brand": "Rainy",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "Jules",
    "brand": "Rama Works",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KARA SEQ2",
    "brand": "Rama Works",
    "tags": [
      "60%",
      "HHKB Layout",
      "Gasket Mount",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "KOYU",
    "brand": "Rama Works",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "M10-C",
    "brand": "Rama Works",
    "tags": [
      "Macropad",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zenith",
    "brand": "Rama Works x ION Keyboards",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Blackwidow V3 Mini Hyperspeed",
    "brand": "Razer",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BlackWidow V3 Tenkeyless",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "BlackWidow V4",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "BlackWidow V4 75%",
    "brand": "Razer",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap"
    ]
  },
  {
    "name": "BlackWidow V4 Mini HyperSpeed",
    "brand": "Razer",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BlackWidow V4 Pro",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "BlackWidow V4 Pro 75%",
    "brand": "Razer",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BlackWidow V4 Tenkeyless HyperSpeed",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BlackWidow V4 X",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "DeathStalker V2",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "DeathStalker V2 Pro",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "DeathStalker V2 Pro Tenkeyless",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Huntsman Mini",
    "brand": "Razer",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Huntsman V2 TKL",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Huntsman V3 Pro",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "Huntsman V3 Pro Mini",
    "brand": "Razer",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Huntsman V3 Pro TKL",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Ornata V3",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Ornata V3 Tenkeyless",
    "brand": "Razer",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Pro Type Ultra",
    "brand": "Razer",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Tartarus Pro",
    "brand": "Razer",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "KW75S",
    "brand": "Reccazr",
    "tags": [
      "75%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Plane66",
    "brand": "Reccazr",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K100J",
    "brand": "REDMAGIC",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AETHER K706 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Bottom Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ALCOR K717 Pro",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ANTONIUM K728 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ANTONIUM K728 Pro SE Anime",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ANTONIUM K743 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ANTONIUM K745 Pro",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ARGO K670",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ARTEMIS K719 Pro Anime",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AZURE K652",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Bottom Mount",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BEHEMOTH K724 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BK7114 Scissor Low Profile Slim",
    "brand": "Redragon",
    "tags": [
      "Bottom Mount",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "BLUESIREN K654",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CAESURA K718",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CASTOR K631",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "CASTOR K631 Pro",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CASTOR K631 Pro SE",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DEVARAJAS K556",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DEVARAJAS K556 SE",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DHARMA K556",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DHARMA Pro K556 Pro",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DITI K585 Keypad",
    "brand": "Redragon",
    "tags": [
      "40%",
      "Bottom Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "DRACONIC K530 Pro",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DRACONIC Pro K530 Quiet",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "DRAGONBORN K630",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "ECLIPSE K720 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "EISA K686 Pro",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "EISA MAX K686",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ELF Pro K649",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FAYE K685 Pro",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FIDD K683 M61",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FINKE K715 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FIZZ K617 60",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FIZZ K617DE Mini Wei\u00df Grau",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "FIZZ K617ES Teclado Mec\u00e1nico Mini 60% Blanco y Gris",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GALATIN Pro K719",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GAREN K656 Pro",
    "brand": "Redragon",
    "tags": [
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GHOSTBLADE K735",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "HORUS K618 Ultraslim",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "HORUS K619",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "IRONGUARD K722",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "IRONGUARD K722 Pro",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K633CGO-RGB",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "K681",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K708 Series",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "KUMARA K552 Rainbow",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "LANDSHAKER K714",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Per-Key RGB"
    ]
  },
  {
    "name": "M61",
    "brand": "Redragon",
    "tags": [
      "60%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "M68",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MAGICWAND K587 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MAGICWAND SE K655",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Bottom Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NEPHRITE K736 Pro",
    "brand": "Redragon",
    "tags": [
      "Gasket Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "NOVA K709",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NOVA K709 Pro",
    "brand": "Redragon",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "OTIIM K729",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "OTIIM K729 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "PENUMBRA K687",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "PENUMBRA K687 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "POLLUX K628",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "POLLUX K628 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SHIVA K516",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SHIVA K516 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "STAR BLADE K707",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "STAR BLADE K707 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SURARA K582 Quiet",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SURARA K582 SE",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "TL84",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TRUNDLE K668",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "UCAL K673 Pro",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "UCAL MAX K673",
    "brand": "Redragon",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "URANUS K737 Pro",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VATA K580",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "VATA K580 Pro",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VISHNU K596",
    "brand": "Redragon",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "WYVERN K689",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "WYVERN K689 Pro",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "YAMA K550",
    "brand": "Redragon",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "hololive GX1 La Darknesss",
    "brand": "Realforce",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "hololive GX1 Shishiro Botan",
    "brand": "Realforce",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Topre GX1",
    "brand": "Realforce",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Topre R2",
    "brand": "Realforce",
    "tags": [
      "Full-size / 100%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Topre R3",
    "brand": "Realforce",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Topre R3S",
    "brand": "Realforce",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Topre RT1 Numpad",
    "brand": "Realforce",
    "tags": [
      "Numpad"
    ]
  },
  {
    "name": "Aluminium Kit",
    "brand": "RE65",
    "tags": [
      "65%",
      "Aluminum"
    ]
  },
  {
    "name": "0xCB New Horizons",
    "brand": "Ringerkeys",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "0xCB Static",
    "brand": "Ringerkeys",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "3D-Printed Boston 120%",
    "brand": "RNDKBD",
    "tags": [
      "Southpaw",
      "Top Mount",
      "3D Printed",
      "Hotswap"
    ]
  },
  {
    "name": "ADK64 60% Case",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Tray Mount",
      "3D Printed"
    ]
  },
  {
    "name": "Aluminum Boston 120%",
    "brand": "RNDKBD",
    "tags": [
      "Southpaw",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Detour 40% QAZ",
    "brand": "RNDKBD",
    "tags": [
      "40%",
      "Top Mount",
      "Bottom Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Keychron Q1 Pro - Gazzew Special Edition",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "PLA60",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "3D Printed",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PLA65",
    "brand": "RNDKBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "3D Printed",
      "Hotswap"
    ]
  },
  {
    "name": "PLA75",
    "brand": "RNDKBD",
    "tags": [
      "75%",
      "Gasket Mount",
      "3D Printed",
      "Hotswap"
    ]
  },
  {
    "name": "PLAneko60",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "3D Printed",
      "Hotswap"
    ]
  },
  {
    "name": "PLAneko60 Case",
    "brand": "RNDKBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "3D Printed"
    ]
  },
  {
    "name": "PLAPad",
    "brand": "RNDKBD",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "3D Printed",
      "Hotswap"
    ]
  },
  {
    "name": "PLATKL",
    "brand": "RNDKBD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "3D Printed",
      "Hotswap"
    ]
  },
  {
    "name": "Spell40",
    "brand": "RNDKBD",
    "tags": [
      "40%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Azoth OLED",
    "brand": "Rog",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RX",
    "brand": "Rog",
    "tags": [
      "65%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Macropad Kit",
    "brand": "RoMac",
    "tags": [
      "Macropad"
    ]
  },
  {
    "name": "Chapter 1 Keyboard Kit",
    "brand": "Rooke Design",
    "tags": [
      "65%",
      "Gasket Mount",
      "Leaf Spring Mount",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "F68 Foldable",
    "brand": "Royal Kludge",
    "tags": [
      "60%",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "L98",
    "brand": "Royal Kludge",
    "tags": [
      "Southpaw",
      "Gasket Mount"
    ]
  },
  {
    "name": "M87",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "N80 Low Profile",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "R65",
    "brand": "Royal Kludge",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "R75",
    "brand": "Royal Kludge",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "R87",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "R87 Pro",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "RK61",
    "brand": "Royal Kludge",
    "tags": [
      "60%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK61DE QWERTZ",
    "brand": "Royal Kludge",
    "tags": [
      "60%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK61 Single Color",
    "brand": "Royal Kludge",
    "tags": [
      "60%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK68",
    "brand": "Royal Kludge",
    "tags": [
      "65%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK68 Single Color",
    "brand": "Royal Kludge",
    "tags": [
      "65%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK84",
    "brand": "Royal Kludge",
    "tags": [
      "75%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK84 Pro",
    "brand": "Royal Kludge",
    "tags": [
      "75%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK87",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RK89",
    "brand": "Royal Kludge",
    "tags": [
      "Tray Mount"
    ]
  },
  {
    "name": "RK920",
    "brand": "Royal Kludge",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "RK96",
    "brand": "Royal Kludge",
    "tags": [
      "Tray Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "RKN80",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Low Profile / Choc"
    ]
  },
  {
    "name": "RKS98",
    "brand": "Royal Kludge",
    "tags": [
      "Top Mount"
    ]
  },
  {
    "name": "S85",
    "brand": "Royal Kludge",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "S98",
    "brand": "Royal Kludge",
    "tags": [
      "Top Mount",
      "Gasket Mount",
      "OLED Screen",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Karina 65%",
    "brand": "Russ.Works",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "External Weight"
    ]
  },
  {
    "name": "Duality TKL - Raven",
    "brand": "saevus",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized"
    ]
  },
  {
    "name": "Fuji75",
    "brand": "Sakura Workshop",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Steel / Stainless Steel",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible",
      "External Weight"
    ]
  },
  {
    "name": "Sakura83",
    "brand": "Sakura Workshop",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "EXT65v2",
    "brand": "Salvun",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted",
      "Soldered"
    ]
  },
  {
    "name": "Redemption",
    "brand": "Salvun",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted",
      "Soldered"
    ]
  },
  {
    "name": "STELLAR65 - NIGHT RUNNER EDITION",
    "brand": "Salvun",
    "tags": [
      "65%",
      "Tray Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted",
      "Hotswap"
    ]
  },
  {
    "name": "NotfromSam S65 V2",
    "brand": "sam",
    "tags": [
      "65%",
      "Top Mount",
      "Aluminum",
      "OLED Screen",
      "Hotswap"
    ]
  },
  {
    "name": "Trigon Keyboard Kit",
    "brand": "Sam's Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Bridge75",
    "brand": "Shortcut Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bridge75 Max",
    "brand": "Shortcut Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bridge75 Plus",
    "brand": "Shortcut Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Hanzo 001",
    "brand": "Shurikey",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Hanzo 003",
    "brand": "Shurikey",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Castle Ck75",
    "brand": "Sikakeyb",
    "tags": [
      "75%",
      "Gasket Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Castle HM66",
    "brand": "Sikakeyb",
    "tags": [
      "65%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SK1 Mountain City",
    "brand": "Sikakeyb",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SK1 Series1",
    "brand": "Sikakeyb",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SK3 Mountain City 68keys Kit",
    "brand": "Sikakeyb",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "SK5 Mountain City",
    "brand": "Sikakeyb",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "SK6",
    "brand": "Sikakeyb",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "SK8 Gasket Keyboard Kit",
    "brand": "Sikakeyb",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Kohaku R2",
    "brand": "SingaKBD",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Ocelot",
    "brand": "SingaKBD",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "DT80",
    "brand": "Skyloong",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GK61",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 Classic",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 Coral Sea",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 DRUM",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 HE - Aluminum",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GK61 Lite",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61 Pro",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GK61 Titannium",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK61X/XS",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "GK61X Lite",
    "brand": "Skyloong",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "GK68",
    "brand": "Skyloong",
    "tags": [
      "65%",
      "Gasket Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK68 Coral Sea",
    "brand": "Skyloong",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK68 HE - Aluminum",
    "brand": "Skyloong",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "GK68 Lite",
    "brand": "Skyloong",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75 BluePink",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75 GreyWhite",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75 HE",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap"
    ]
  },
  {
    "name": "GK75 Jellyfish",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75 Miami Night",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GK75 Rainbow",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75 TALE",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75 TiGrey",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK84",
    "brand": "Skyloong",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK84 Lite",
    "brand": "Skyloong",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK87 Pro",
    "brand": "Skyloong",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK96",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK980",
    "brand": "Skyloong",
    "tags": [
      "1800-Compact",
      "Tray Mount",
      "Gasket Mount",
      "Steel / Stainless Steel",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "GK980 BluePink",
    "brand": "Skyloong",
    "tags": [
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GK980 Dual Memphis",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK980 GreyWhite",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "GK980 Jellyfish",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK980 JIUWEI",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK980 Rainbow",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK980 TALE",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK980 TiGrey",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "SK61",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "SK96 Coral Sea",
    "brand": "Skyloong",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "IRON Alice",
    "brand": "Smith + Rune",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "E-Coated",
      "Anodized",
      "Soldered"
    ]
  },
  {
    "name": "IRON120",
    "brand": "Smith + Rune",
    "tags": [
      "Numpad"
    ]
  },
  {
    "name": "IRON165",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated",
      "Cerakoted",
      "Soldered"
    ]
  },
  {
    "name": "IRON165 Bordeaux Edition",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "IRON165 CE",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "IRON165 PC",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "IRON165 SE",
    "brand": "Smith + Rune",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "IRON180 AEgir Edition",
    "brand": "Smith + Rune",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized"
    ]
  },
  {
    "name": "IRON180 Mictl\u00e1n Edition",
    "brand": "Smith + Rune",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Cerakoted"
    ]
  },
  {
    "name": "MAGNUS175",
    "brand": "Smith + Rune",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "D82 Pro 2.4 IPS",
    "brand": "Sp-star",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Aurora Corne",
    "brand": "splitkb.com",
    "tags": [
      "40%",
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Aurora Helix PCB Kit",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Aurora Lily58",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Aurora Sofle v2 PCB Kit",
    "brand": "splitkb.com",
    "tags": [
      "60%",
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Aurora Sweep",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Elora",
    "brand": "splitkb.com",
    "tags": [
      "Hotswap"
    ]
  },
  {
    "name": "Ferris",
    "brand": "splitkb.com",
    "tags": [
      "Hotswap"
    ]
  },
  {
    "name": "Halcyon Corne",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Halcyon Elora",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Halcyon Ferris",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Halcyon Kyria",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Halcyon Lily58",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "keeb.io Quefrency",
    "brand": "splitkb.com",
    "tags": [
      "65%",
      "Split Keyboard",
      "Tray Mount",
      "FR4",
      "Hotswap"
    ]
  },
  {
    "name": "Kyria rev3",
    "brand": "splitkb.com",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Ortholinear",
      "FR4",
      "Soldered"
    ]
  },
  {
    "name": "Chavdai40 DIY Keyboard Kit",
    "brand": "StacksKB",
    "tags": [
      "40%",
      "Tray Mount",
      "FR4",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Model M SSK DIY Keyboard Kit",
    "brand": "StacksKB",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PCRack 40% Case",
    "brand": "StacksKB",
    "tags": [
      "40%",
      "Tray Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "Soyuz DIY Numpad Kit",
    "brand": "StacksKB",
    "tags": [
      "Numpad",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "Apex 100 US",
    "brand": "SteelSeries",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Apex 3",
    "brand": "SteelSeries",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Apex 3 TKL",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Apex 3 TKL White",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Apex 5",
    "brand": "SteelSeries",
    "tags": [
      "Full-size / 100%",
      "Aluminum"
    ]
  },
  {
    "name": "Apex 7",
    "brand": "SteelSeries",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex 7 TKL",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex 9 Mini",
    "brand": "SteelSeries",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Apex 9 Mini FaZe Clan Edition",
    "brand": "SteelSeries",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Apex 9 TKL",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "Apex Pro (2023)",
    "brand": "SteelSeries",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex Pro Gen 3",
    "brand": "SteelSeries",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex Pro Mini Gen 3",
    "brand": "SteelSeries",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex Pro Mini Wireless",
    "brand": "SteelSeries",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Apex Pro TKL (2023)",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex Pro TKL Gen 3",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex Pro TKL Gen 3 (White)",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Apex Pro TKL Wireless (2023)",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Apex Pro TKL Wireless Gen 3",
    "brand": "SteelSeries",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "SW Eave65 Plus",
    "brand": "Swagkeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Shelby65",
    "brand": "Swagkeys",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Cycle8",
    "brand": "TKD",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "PT.1/75",
    "brand": "TKD",
    "tags": [
      "75%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "910",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "910 v2 ME",
    "brand": "TGR",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Alice",
    "brand": "TGR",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Dolice",
    "brand": "TGR",
    "tags": [
      "Alice / Arisu",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Jane v2 CE",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Jane v2 ME",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Lena",
    "brand": "TGR",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "TAC-K1",
    "brand": "TacWorks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted"
    ]
  },
  {
    "name": "Gherkin",
    "brand": "Talpkeyboard",
    "tags": [
      "40%",
      "Ortholinear"
    ]
  },
  {
    "name": "Planck Through Hole Kit",
    "brand": "Talpkeyboard",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "FR4"
    ]
  },
  {
    "name": "Mechanical Calculator",
    "brand": "Tentaku",
    "tags": [
      "Numpad"
    ]
  },
  {
    "name": "Shura",
    "brand": "Tex",
    "tags": [
      "65%",
      "Hotswap"
    ]
  },
  {
    "name": "Shinobi Hotswap DIY Keyboard Kit",
    "brand": "Tex",
    "tags": [
      "Hotswap"
    ]
  },
  {
    "name": "Constance TKL",
    "brand": "Thera",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Thera75 v2",
    "brand": "Thera",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Portico 65%",
    "brand": "TheKey.Company",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "Portico 75%",
    "brand": "TheKey.Company",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "TKC1800",
    "brand": "TheKey.Company",
    "tags": [
      "1800-Compact",
      "Tray Mount"
    ]
  },
  {
    "name": "Green Blade 60 Kit",
    "brand": "Thocc Supply",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "XOX70 FRL TKL",
    "brand": "Thocc Supply",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Thockey\u2122 Keyboard",
    "brand": "Thockey",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "K104",
    "brand": "THUNDEROBOT",
    "tags": [
      "Full-size / 100%",
      "Hotswap"
    ]
  },
  {
    "name": "EVOWORKS Evo80 Batch 3",
    "brand": "TickType",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "TITAN60",
    "brand": "TITAN",
    "tags": [
      "60%",
      "Aluminum"
    ]
  },
  {
    "name": "HM66",
    "brand": "Titan Nation",
    "tags": [
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "IPOK NA87 Pro",
    "brand": "Titan Nation",
    "tags": [
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MADLIONS Fire68/fire68 Ultra Game",
    "brand": "Titan Nation",
    "tags": [
      "65%",
      "Aluminum"
    ]
  },
  {
    "name": "MADLIONS MAD60HE/MAD68HE Game machinery",
    "brand": "Titan Nation",
    "tags": [
      "60%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MADLIONS MAD68 Pro",
    "brand": "Titan Nation",
    "tags": [
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "NANO68 Pro",
    "brand": "Titan Nation",
    "tags": [
      "Per-Key RGB"
    ]
  },
  {
    "name": "Vulcan II Mini Air",
    "brand": "Turtle Beach",
    "tags": [
      "65%",
      "Tray Mount"
    ]
  },
  {
    "name": "Vulcan II TKL Pro",
    "brand": "Turtle Beach",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Vulcan TKL",
    "brand": "Turtle Beach",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Corne Case",
    "brand": "Typeractive",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "3D Printed"
    ]
  },
  {
    "name": "Corne Wireless Premium Aluminum Case",
    "brand": "Typeractive",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Lily58 Case",
    "brand": "Typeractive",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "3D Printed"
    ]
  },
  {
    "name": "Dune65",
    "brand": "Typo.Works",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Fun KU101",
    "brand": "UGREEN",
    "tags": [
      "75%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MAG 75 MAX",
    "brand": "VALKYRIE",
    "tags": [
      "75%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "VK MAG 75 8Khz",
    "brand": "VALKYRIE",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "VK75",
    "brand": "VALKYRIE",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Per-Key RGB"
    ]
  },
  {
    "name": "VK87 Zhao Yun",
    "brand": "VALKYRIE",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VK99",
    "brand": "VALKYRIE",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT87 Beijing Opera",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT87 Moonlight",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT87 Panda R2",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT87 Yakumo",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT108 Beijing Opera",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT108 Chang'e",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT108 Moonlight",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT108 Sakura R2",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "APT108 Sea Melody",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "APT108 Yakumo",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "APT109 ISONordic",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Aurora",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Beijing Opera",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Chang'e (VA Series) (Full-size)",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Chang'e (VA Series) (TKL)",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Chang'e Prestige",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap"
    ]
  },
  {
    "name": "CMYK",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "CMYK V2",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Crane of Lure",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "FK2",
    "brand": "Varmilo",
    "tags": []
  },
  {
    "name": "Goddess LuoShen VA100",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Hygge VA80",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Leaf Spring Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KASSAI",
    "brand": "Varmilo",
    "tags": []
  },
  {
    "name": "MA Series V2 Aurora (Full-size)",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "MA Series V2 Aurora (TKL)",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "MA Series V2 Love Birds Yang (I)",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "Minilo",
    "brand": "Varmilo",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Minilo VXB67 Mendozae",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Minilo VXH67 Eucalyptus",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Minilo VXH81 Retro",
    "brand": "Varmilo",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Minilo VXT67 Latte",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Minilo VXT67 Mendozae",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Minilo75",
    "brand": "Varmilo",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Minilo75 HE",
    "brand": "Varmilo",
    "tags": [
      "75%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Minilo75 Pro",
    "brand": "Varmilo",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Minilo75 Pro Eucalyptus",
    "brand": "Varmilo",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Minilo98 Pro",
    "brand": "Varmilo",
    "tags": [
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Minilo98 Pro Star Sand",
    "brand": "Varmilo",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Moonlight",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Muse65 HE",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Panda",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Sakura R2",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Top Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Sea Melody",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Sword 2-68 Ariel",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Sword 2-68 Classic",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Sword 2-68 Flying Tigers",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-68 Moonlight",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-68 Pacific Blue",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-68 Sakura",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Sword 2-68 Twilight",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-87 Flying Tigers",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-87 Moonlight",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-108 Flying Tigers",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-108 Pacific",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-108 Twilight",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-108 Warrior Soar",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Aluminum"
    ]
  },
  {
    "name": "Sword 2-16 Numpad",
    "brand": "Varmilo",
    "tags": [
      "Numpad",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Sword68",
    "brand": "Varmilo",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "VA Series (Multiple Themes) (Full-size)",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "VA Series (Multiple Themes) (TKL)",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "VA Series V2 Aurora (Full-size)",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "VA Series V2 Aurora (TKL)",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "VA Series V2 Beijing Opera",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VA Series V2 Koi",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VA Series V2 Moonlight",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VA Series V2 Summit R2",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VA Series V2 Warrior Soar",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "VA80 Goddess Luo",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Full-size / 100%",
      "Tray Mount"
    ]
  },
  {
    "name": "Victory 67 HE",
    "brand": "Varmilo",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "VPE87 Chang'e",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount"
    ]
  },
  {
    "name": "VPE108 Aurora",
    "brand": "Varmilo",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "VPM87 CMYK",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "VPT87",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Yakumo",
    "brand": "Varmilo",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Bottom Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Glintstone Minilo VXT67",
    "brand": "Varmilo x MK",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Miya Pro Flare Star",
    "brand": "Varmilo x MK x Ducky",
    "tags": [
      "65%",
      "Tray Mount"
    ]
  },
  {
    "name": "Bubble 75 Premium",
    "brand": "Velocifire",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "FLASH 75HE",
    "brand": "Vgn",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Neon Esports",
    "brand": "Vgn",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "VGN98 Pro",
    "brand": "Vgn",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "8L Keyboard Kit",
    "brand": "Viendi",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Southpaw",
      "Sandwich Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "60% Silver CNC Case",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Aluminum"
    ]
  },
  {
    "name": "10 10th Anniversary Edition",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Core Plus",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Cypher 6.25u US1",
    "brand": "Vortex",
    "tags": [
      "60%"
    ]
  },
  {
    "name": "Cypher Split Spacebar US2",
    "brand": "Vortex",
    "tags": [
      "65%",
      "Split Spacebar"
    ]
  },
  {
    "name": "Hellcat",
    "brand": "Vortex",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "M0110 6.25u",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M0110 7u",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Model M SSK Kit",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Model M SSK WK",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Model M SSK WK 7u",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "MultiX TKL",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Multix 87 Dolch",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap"
    ]
  },
  {
    "name": "Multix 87 Summer",
    "brand": "Vortex",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap"
    ]
  },
  {
    "name": "Multix 104 Autumn",
    "brand": "Vortex",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Multix 104 Summer",
    "brand": "Vortex",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "PC66 (66 Keys)",
    "brand": "Vortex",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "PC66 (68 Keys)",
    "brand": "Vortex",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "POK3R",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "POK3R LE Frosted Border",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Race 3",
    "brand": "Vortex",
    "tags": [
      "75%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Tab 60",
    "brand": "Vortex",
    "tags": [
      "60%",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Tab 90",
    "brand": "Vortex",
    "tags": [
      "Full-size / 100%",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "TYPE",
    "brand": "Vortex",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ATO87",
    "brand": "VTER",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Fighting68",
    "brand": "VTER",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Galaxy 100",
    "brand": "VTER",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "Jeet65",
    "brand": "VTER",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KBT:Re 65% Barebones",
    "brand": "VTK",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "KBT:Re 68 Key",
    "brand": "VTK",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Multix TKL",
    "brand": "VTK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Multix TKL Barebones",
    "brand": "VTK",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "PC66 65% Barebones",
    "brand": "VTK",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap"
    ]
  },
  {
    "name": "Snake R2 Keyboard Kit",
    "brand": "Wangus",
    "tags": [
      "60%",
      "HHKB Layout",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "WK Kinesis 360 Split",
    "brand": "Weekin",
    "tags": [
      "Numpad",
      "Split Keyboard",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "D75 Ballcatch Structure",
    "brand": "Weikav",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "D75 Paper Plane",
    "brand": "Weikav",
    "tags": [
      "75%",
      "Aluminum",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Lucky65 V2",
    "brand": "Weikav",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Powder Coated",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lucky80",
    "brand": "Weikav",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lucky80 BallCatched",
    "brand": "Weikav",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "NUT65",
    "brand": "Weikav",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Record Alice V2",
    "brand": "Weikav",
    "tags": [
      "Alice / Arisu",
      "Leaf Spring Mount",
      "Aluminum",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Stars75",
    "brand": "Weikav",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Stars80",
    "brand": "Weikav",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "STARS80 V2",
    "brand": "Weikav",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WK102",
    "brand": "Weikav",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "K87 Pro",
    "brand": "WhatGeek",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K98 Anime Ellinia",
    "brand": "WhatGeek",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "PMO Aurora 80",
    "brand": "WhatGeek",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "SKN Bluebird75",
    "brand": "WhatGeek",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "SKN Thunder 3.0",
    "brand": "WhatGeek",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Vany Alice Keyboard",
    "brand": "Whatever Studio",
    "tags": [
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Salvation",
    "brand": "Wilba.tech",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Cerakoted",
      "Hotswap",
      "Soldered",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Salvation x Cosmos",
    "brand": "Wilba.tech",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Thermal V2",
    "brand": "Wilba.tech",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Hola",
    "brand": "Wind Studio",
    "tags": [
      "40%",
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Hola Hola Mini",
    "brand": "Wind Studio",
    "tags": [
      "40%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap"
    ]
  },
  {
    "name": "New Wind X80 Classic",
    "brand": "Wind Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "WIND SIN65",
    "brand": "Wind Studio",
    "tags": [
      "65%",
      "Top Mount",
      "Gasket Mount",
      "Plateless",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "WIND X R2 (Normal)",
    "brand": "Wind Studio",
    "tags": [
      "1800-Compact",
      "Numpad",
      "65%",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "WIND X R2 (Southpaw)",
    "brand": "Wind Studio",
    "tags": [
      "1800-Compact",
      "Numpad",
      "65%",
      "Southpaw",
      "Gasket Mount",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "WIND X65",
    "brand": "Wind Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "WIND X80",
    "brand": "Wind Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Sandwich Mount",
      "Aluminum",
      "Brass",
      "Steel / Stainless Steel",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "WIND X98",
    "brand": "Wind Studio",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "WIND Z75",
    "brand": "Wind Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Xlice",
    "brand": "Wind Studio",
    "tags": [
      "Alice / Arisu",
      "Top Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "XLICE",
    "brand": "Wind Studio",
    "tags": [
      "Alice / Arisu",
      "Numpad",
      "Top Mount",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Protagonist",
    "brand": "Wired In Store",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Brass",
      "Steel / Stainless Steel",
      "Anodized",
      "E-Coated",
      "Cerakoted",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Protagonist - X-Ray Edition",
    "brand": "Wired In Store",
    "tags": [
      "60%",
      "Leaf Spring Mount",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Sonoma",
    "brand": "Wired In Store",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Steel / Stainless Steel",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "YING75",
    "brand": "WLMOUSE",
    "tags": [
      "75%",
      "Gasket Mount",
      "Carbon Fiber"
    ]
  },
  {
    "name": "Crush 80",
    "brand": "WOBKEY",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Crush80",
    "brand": "WOBKEY",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "Crush80 Reboot",
    "brand": "WOBKEY",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Crush 80 Reboot Lite",
    "brand": "WOBKEY",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Crush 80 Reboot Pro",
    "brand": "WOBKEY",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy 75",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy 75 HE Lite",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Rainy 75 HE Pro",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Rainy 75 HE/RT",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Rainy 75 Lite",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy 75 Pro",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy 75 Pro A",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy 75 Standard",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy 75 Standard A",
    "brand": "WOBKEY",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Rainy75RT",
    "brand": "WOBKEY",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "K61/K61 Pro Compact",
    "brand": "Womier",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K66 USB",
    "brand": "Womier",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K68",
    "brand": "Womier",
    "tags": [
      "65%",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "RD75 Pro",
    "brand": "Womier",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Powder Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "60HE",
    "brand": "Wooting",
    "tags": [
      "60%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "60HE+",
    "brand": "Wooting",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "60HE+ Module",
    "brand": "Wooting",
    "tags": [
      "60%",
      "Tray Mount",
      "Hotswap"
    ]
  },
  {
    "name": "60HE+ RGB Barebone",
    "brand": "Wooting",
    "tags": [
      "60%",
      "Tray Mount"
    ]
  },
  {
    "name": "80HE",
    "brand": "Wooting",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Alumaze60",
    "brand": "Wooting",
    "tags": [
      "60%",
      "Tray Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Two HE",
    "brand": "Wooting",
    "tags": [
      "Full-size / 100%",
      "Tray Mount",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "UwU",
    "brand": "Wooting",
    "tags": [
      "Macropad",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "Aurora x Camping",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "Aurora x Mizu AE",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap"
    ]
  },
  {
    "name": "Aurora x PnC",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded",
      "Hotswap"
    ]
  },
  {
    "name": "BOOG75",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Freya",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Freya Ultra",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Macropad",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Freya Ultra x Valhalla Collaboration Edition",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Macropad",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Ginkgo65 Pro Kit",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Ikki68 Aurora R2",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Polycarbonate",
      "Injection Molded",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Ikki68 Aurora x Dreamscape",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Macropad",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap",
      "RGB Underglow",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Ikki68 Aurora x Stargaze",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Macropad",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap",
      "RGB Underglow",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "IKKI68 MIZU",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Hotswap"
    ]
  },
  {
    "name": "Mammoth20",
    "brand": "Wuque Studio",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Mammoth75",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Promise87",
    "brand": "Wuque Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Steel / Stainless Steel",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Promise87 Colored Titanium Alloy Edition",
    "brand": "Wuque Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Titanium",
      "Steel / Stainless Steel",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Vany Alice \u00d7 Whatever Bakeneko60",
    "brand": "Wuque Studio",
    "tags": [
      "60%",
      "Alice / Arisu",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Yamanote Line Theme Keyboard Kit",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded"
    ]
  },
  {
    "name": "Zoom TKL",
    "brand": "Wuque Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zoom TKL DYNA",
    "brand": "Wuque Studio",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "Zoom65 V3",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Zoom65 V3 Cupid Edition",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "E-Coated",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Zoom65 x Yamanote Line",
    "brand": "Wuque Studio",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Zoom75",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zoom75 Assembled Edition HE",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Zoom75 LCD Screen",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Zoom75 TIGA",
    "brand": "Wuque Studio",
    "tags": [
      "75%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "OLED Screen",
      "Rotary Knob / Encoder",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Zoom98",
    "brand": "Wuque Studio",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ZoomPad",
    "brand": "Wuque Studio",
    "tags": [
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ZoomPad TIGA",
    "brand": "Wuque Studio",
    "tags": [
      "Numpad",
      "Top Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Crystal",
    "brand": "X-Bows",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Crystal Wireless Ergonomic Keyboard",
    "brand": "X-Bows",
    "tags": [
      "65%",
      "Tray Mount",
      "Acrylic",
      "Polycarbonate",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Knight Ergonomic Keyboard",
    "brand": "X-Bows",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Knight Plus Ergonomic Keyboard",
    "brand": "X-Bows",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Knight Plus IV",
    "brand": "X-Bows",
    "tags": [
      "Numpad",
      "Aluminum",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Lite",
    "brand": "X-Bows",
    "tags": [
      "Tray Mount",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nature Carpal Tunnel",
    "brand": "X-Bows",
    "tags": [
      "75%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Nature Ergonomic Keyboard",
    "brand": "X-Bows",
    "tags": [
      "65%",
      "Tray Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Surfing Split Ergonomic Keyboard",
    "brand": "X-Bows",
    "tags": [
      "Split Keyboard"
    ]
  },
  {
    "name": "Surfing Split I",
    "brand": "X-Bows",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "A66",
    "brand": "XINMENG",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M71 V2",
    "brand": "XINMENG",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M75/M75 Pro",
    "brand": "XINMENG",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X98 ProV2",
    "brand": "XINMENG",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "XOX70 TKL FRL",
    "brand": "XOX",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "XOX70",
    "brand": "XOX70",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "H61 Kanagawa",
    "brand": "XVX",
    "tags": [
      "60%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "K75 Pro Flex Cuts PCB",
    "brand": "XVX",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Bluetooth / Wireless",
      "Flex Cuts"
    ]
  },
  {
    "name": "L75 Pro",
    "brand": "XVX",
    "tags": [
      "75%",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M61 Pro Topographic",
    "brand": "XVX",
    "tags": [
      "60%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M67 JadeStone IMDTech Interstellar",
    "brand": "XVX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M67 JadeStone IMDTech SPIDER WEB Version Pattern",
    "brand": "XVX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M67 JadeStone IMDTech Stellar",
    "brand": "XVX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M67 Miami IMDTech",
    "brand": "XVX",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "M75 Lumina",
    "brand": "XVX",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Hot-Swap 96 Wooden Case Kit",
    "brand": "YMDk",
    "tags": [
      "Wood",
      "Hotswap"
    ]
  },
  {
    "name": "Split36",
    "brand": "YMDk",
    "tags": [
      "Split Keyboard"
    ]
  },
  {
    "name": "Katana Edition 65% HE",
    "brand": "Yuki Aim",
    "tags": [
      "65%",
      "Aluminum"
    ]
  },
  {
    "name": "AK687",
    "brand": "Yunzii",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL66",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL68",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AL71",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL75",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL75 Pro",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL80",
    "brand": "Yunzii",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum"
    ]
  },
  {
    "name": "AL80 LCD",
    "brand": "Yunzii",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AL98",
    "brand": "Yunzii",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ALUX60",
    "brand": "Yunzii",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "B68",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B75",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "B75 Pro",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "B87",
    "brand": "Yunzii",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "C68",
    "brand": "Yunzii",
    "tags": [
      "65%"
    ]
  },
  {
    "name": "C68 Cat",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "C68 Panda",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "C75 Cake Meow",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "IF99 LCD",
    "brand": "Yunzii",
    "tags": [
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "KC68 / YZ68",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "MADLIONS MAD68 HE",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "MADLIONS NANO68",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "QL75 Retro Typewriter",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "RT68",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "RT75",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Per-Key RGB"
    ]
  },
  {
    "name": "RT80 Line",
    "brand": "Yunzii",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X71",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X75 Pro",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X98",
    "brand": "Yunzii",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "YZ19 Numpad",
    "brand": "Yunzii",
    "tags": [
      "Numpad",
      "Gasket Mount"
    ]
  },
  {
    "name": "YZ75",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "YZ75 Pro",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "YZ87",
    "brand": "Yunzii",
    "tags": [
      "TKL / Tenkeyless / 80%"
    ]
  },
  {
    "name": "YZ98",
    "brand": "Yunzii",
    "tags": [
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Keyball61",
    "brand": "Yushakobo",
    "tags": [
      "60%",
      "Split Keyboard",
      "Acrylic",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Primer79 Kit",
    "brand": "Yushakobo",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "Self-made keyboard introductory set",
    "brand": "Yushakobo",
    "tags": [
      "60%",
      "Tray Mount",
      "Acrylic"
    ]
  },
  {
    "name": "Shotgun",
    "brand": "Yushakobo",
    "tags": [
      "Macropad",
      "Acrylic",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ASCII-F Keyboard",
    "brand": "Zen Clack",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "ASCII-F Keyboard Limited Edition",
    "brand": "Zen Clack",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Waves 60 Custom Keyboard kit",
    "brand": "Zer Studio",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "K61",
    "brand": "Zerodate",
    "tags": [
      "60%",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K87",
    "brand": "Zerodate",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K98",
    "brand": "Zerodate",
    "tags": [
      "Rotary Knob / Encoder",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Y2K 76 MT3",
    "brand": "zFrontier",
    "tags": [
      "75%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "QMK/VIA Compatible",
      "MT3 Profile"
    ]
  },
  {
    "name": "Y2K 76 Terror Below",
    "brand": "zFrontier",
    "tags": [
      "75%",
      "Top Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "ErgoDox EZ",
    "brand": "ZSA Technology",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Moonlander Mark I",
    "brand": "ZSA Technology",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Planck EZ",
    "brand": "ZSA Technology",
    "tags": [
      "40%",
      "Ortholinear",
      "Tray Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Voyager",
    "brand": "ZSA Technology",
    "tags": [
      "Split Keyboard",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GMK67",
    "brand": "Zuoya",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GMK81",
    "brand": "Zuoya",
    "tags": [
      "75%",
      "Gasket Mount",
      "Polycarbonate",
      "OLED Screen",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GMK87",
    "brand": "Zuoya",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Polycarbonate",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GMK108",
    "brand": "Zuoya",
    "tags": [
      "Full-size / 100%"
    ]
  },
  {
    "name": "HE65",
    "brand": "Zuoya",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "LMK81",
    "brand": "Zuoya",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "LS02",
    "brand": "Zuoya",
    "tags": []
  },
  {
    "name": "LT84",
    "brand": "ACGAM",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Sandwich Mount",
      "OLED Screen",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "LT84",
    "brand": "LANGTU",
    "tags": [
      "75%",
      "Sandwich Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Praxis IM",
    "brand": "AEBoards",
    "tags": [
      "Alice / Arisu",
      "Top Mount",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AK650",
    "brand": "AJAZZ",
    "tags": [
      "65%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AK980",
    "brand": "AJAZZ",
    "tags": [
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Rotary Knob / Encoder"
    ]
  },
  {
    "name": "Angle65",
    "brand": "Angle",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Angle65",
    "brand": "Bowl Keyboards",
    "tags": [
      "65%",
      "Leaf Spring Mount",
      "Aluminum",
      "Brass",
      "Steel / Stainless Steel",
      "Anodized"
    ]
  },
  {
    "name": "RO75 Compact",
    "brand": "IDOBAO",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "WhiteFox Eclipse",
    "brand": "Project Eclipse / Alpaca Keyboards",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible",
      "Anodized"
    ]
  },
  {
    "name": "F65",
    "brand": "AULA",
    "tags": [
      "65%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F75",
    "brand": "AULA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "OLED Screen",
      "Aluminum",
      "Anodized",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "F99",
    "brand": "AULA",
    "tags": [
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F99",
    "brand": "Royal Kludge",
    "tags": [
      "Tray Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F99 Pro",
    "brand": "AULA",
    "tags": [
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "F108",
    "brand": "AULA",
    "tags": [
      "Full-size / 100%",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M75",
    "brand": "AULA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "M75",
    "brand": "Royal Kludge",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Injection Molded",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Corne Kit",
    "brand": "Boardsource",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Corne Kit",
    "brand": "Typeractive",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount"
    ]
  },
  {
    "name": "Lily58 Kit",
    "brand": "Boardsource",
    "tags": [
      "Split Keyboard",
      "Tray Mount",
      "FR4",
      "Acrylic"
    ]
  },
  {
    "name": "Lily58 Kit",
    "brand": "Typeractive",
    "tags": [
      "Split Keyboard",
      "Ortholinear",
      "Sandwich Mount"
    ]
  },
  {
    "name": "Bubble75",
    "brand": "Bubble Studio",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Bubble75",
    "brand": "Velocifire",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Bakeneko60",
    "brand": "CannonKeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Powder Coated",
      "Hotswap"
    ]
  },
  {
    "name": "Bakeneko60",
    "brand": "TofuKeys",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "K8",
    "brand": "Darmoshark",
    "tags": [
      "75%",
      "Gasket Mount",
      "OLED Screen",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K8",
    "brand": "Keychron",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Tray Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "A75",
    "brand": "DrunkDeer",
    "tags": [
      "75%",
      "Per-Key RGB"
    ]
  },
  {
    "name": "A75",
    "brand": "MONKA",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "A75",
    "brand": "Vgn",
    "tags": [
      "75%",
      "Gasket Mount"
    ]
  },
  {
    "name": "G75",
    "brand": "DrunkDeer",
    "tags": [
      "75%",
      "Tray Mount",
      "Per-Key RGB"
    ]
  },
  {
    "name": "G75",
    "brand": "OHY",
    "tags": [
      "75%"
    ]
  },
  {
    "name": "K100",
    "brand": "Durgod",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "K100",
    "brand": "MONKA",
    "tags": [
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Galaxy100",
    "brand": "Feker",
    "tags": [
      "Full-size / 100%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "GK61 HE",
    "brand": "Skyloong",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "Anodized"
    ]
  },
  {
    "name": "GK68 HE",
    "brand": "Skyloong",
    "tags": [
      "65%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Gasket Mount"
    ]
  },
  {
    "name": "Hi75C Pro",
    "brand": "Leobog",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Evo80",
    "brand": "Evoworks",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Evo80",
    "brand": "Qwertykeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "ErgoDash",
    "brand": "FalbaTech",
    "tags": [
      "Split Keyboard",
      "Wood"
    ]
  },
  {
    "name": "ErgoDash",
    "brand": "KEEBD",
    "tags": [
      "Per-Key RGB"
    ]
  },
  {
    "name": "GK75",
    "brand": "GamaKay",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "GK75",
    "brand": "Skyloong",
    "tags": [
      "75%",
      "Gasket Mount",
      "Steel / Stainless Steel",
      "Rotary Knob / Encoder",
      "Injection Molded",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Grid 100 Ver.Flash",
    "brand": "Grid",
    "tags": [
      "Macropad",
      "Numpad",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "AL65",
    "brand": "HJS",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "AL65",
    "brand": "Velocifire",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "AL65",
    "brand": "Yunzii",
    "tags": [
      "65%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Anodized",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Holy80",
    "brand": "Holy",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "Nazaré 1-60 Wave 1 (W1)",
    "brand": "ION",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Brass",
      "Anodized"
    ]
  },
  {
    "name": "S1",
    "brand": "Jamesdonkey",
    "tags": [
      "75%",
      "Aluminum",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "S1",
    "brand": "Keychron",
    "tags": [
      "75%",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Boomerang",
    "brand": "KBDFans x ai03",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "QMK/VIA Compatible",
      "Anodized",
      "E-Coated",
      "Soldered"
    ]
  },
  {
    "name": "D60 Lite x EPBT Camo",
    "brand": "KBDFans",
    "tags": [
      "60%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Holy60",
    "brand": "KeyboardMan",
    "tags": [
      "60%",
      "Aluminum"
    ]
  },
  {
    "name": "KBD67 Lite R2 x EPBT Simple Hangul",
    "brand": "KBDFans",
    "tags": [
      "65%",
      "Gasket Mount",
      "Injection Molded"
    ]
  },
  {
    "name": "Freebird75",
    "brand": "KeebsForAll",
    "tags": [
      "75%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Anodized",
      "E-Coated"
    ]
  },
  {
    "name": "Ellora 65 Aluminum",
    "brand": "Kiko's Lab",
    "tags": [
      "65%",
      "Macropad",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Anodized",
      "E-Coated",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Ellora 65 BRASS Edition",
    "brand": "Kiko's Lab",
    "tags": [
      "65%",
      "Macropad",
      "Gasket Mount",
      "Brass",
      "Rotary Knob / Encoder",
      "OLED Screen",
      "Hotswap",
      "Soldered"
    ]
  },
  {
    "name": "Transition Lite",
    "brand": "Swagkeys",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Gasket Mount",
      "Polycarbonate",
      "Injection Molded",
      "QMK/VIA Compatible",
      "Hotswap",
      "Top Mount"
    ]
  },
  {
    "name": "X75",
    "brand": "MCHOSE",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "X75",
    "brand": "NextTime",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "X75",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap",
      "Per-Key RGB"
    ]
  },
  {
    "name": "Mont60 R2",
    "brand": "Mont60",
    "tags": [
      "60%",
      "Tray Mount",
      "Polycarbonate"
    ]
  },
  {
    "name": "STELLAR12",
    "brand": "Salvun",
    "tags": [
      "Macropad",
      "Acrylic",
      "Hotswap",
      "QMK/VIA Compatible",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted"
    ]
  },
  {
    "name": "STELLAR65",
    "brand": "Salvun",
    "tags": [
      "65%",
      "Acrylic",
      "QMK/VIA Compatible",
      "Tray Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Cerakoted",
      "Hotswap"
    ]
  },
  {
    "name": "PT750",
    "brand": "OwLab",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "PT750",
    "brand": "Percent Studio",
    "tags": [
      "75%",
      "Leaf Spring Mount",
      "Aluminum",
      "Anodized",
      "Hotswap",
      "QMK/VIA Compatible"
    ]
  },
  {
    "name": "Duality TKL",
    "brand": "saevus",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Gasket Mount",
      "Aluminum",
      "Anodized"
    ]
  },
  {
    "name": "FOUNDATION",
    "brand": "Protozoa",
    "tags": [
      "TKL / Tenkeyless / 80%",
      "Top Mount",
      "Aluminum",
      "E-Coated",
      "Powder Coated",
      "Hotswap",
      "RGB Underglow"
    ]
  },
  {
    "name": "FOUNDATION",
    "brand": "Rama Works",
    "tags": [
      "75%",
      "Gasket Mount",
      "Hotswap"
    ]
  },
  {
    "name": "Alpha Keyboard",
    "brand": "PyroL",
    "tags": [
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "3D Printed"
    ]
  },
  {
    "name": "Alpha Keyboard",
    "brand": "Talpkeyboard",
    "tags": [
      "Ortholinear",
      "Sandwich Mount",
      "FR4",
      "3D Printed"
    ]
  },
  {
    "name": "L75",
    "brand": "Royal Kludge",
    "tags": [
      "75%",
      "Gasket Mount",
      "Rotary Knob / Encoder",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "L75",
    "brand": "Yunzii",
    "tags": [
      "75%",
      "Gasket Mount",
      "Aluminum",
      "Hotswap",
      "Per-Key RGB",
      "Bluetooth / Wireless"
    ]
  },
  {
    "name": "Unikorn R2.2",
    "brand": "TGR & SingaKBD",
    "tags": [
      "60%",
      "Gasket Mount",
      "Aluminum",
      "Anodized",
      "Soldered"
    ]
  },
  {
    "name": "TB-65F",
    "brand": "TB Lab",
    "tags": [
      "65%",
      "Aluminum",
      "Steel / Stainless Steel",
      "Gasket Mount",
      "Bottom Mount",
      "Anodized"
    ]
  },
  {
    "name": "TITAN68HE",
    "brand": "TITAN",
    "tags": [
      "65%",
      "Aluminum"
    ]
  }
];

async function seedCases() {
  console.log('🌱 Seeding cases...');

  for (const caseData of casesData) {
    await prisma.case.upsert({
      where: { 
        name_brand: {
          name: caseData.name,
          brand: caseData.brand
        }
      },
      update: {},
      create: caseData,
    });
  }

  console.log(`✅ Successfully seeded ${casesData.length} cases`);
}

async function main() {
  try {
    await seedCases();
  } catch (error) {
    console.error('❌ Error seeding cases:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main();
}

export { seedCases };
