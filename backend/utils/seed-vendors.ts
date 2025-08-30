import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const VENDOR_DATA = [
  {
    "name": "1Up Keyboards",
    "location": "USA",
    "description": "A well-known US store for DIY keyboard kits, custom PCBs, plates, and various accessories.",
    "website": "https://1upkeyboards.com/"
  },
  {
    "name": "3DKeebs",
    "location": "USA",
    "description": "US vendor stocking popular switches, keyboard lube, and their own 'Thic Thock' spring line.",
    "website": "https://3dkeebs.com/"
  },
  {
    "name": "42 Keebs",
    "location": "Czechia",
    "description": "European shop focused on DIY kits for ergonomic, ortholinear, and small form factor keyboards.",
    "website": "https://42keebs.eu/"
  },
  {
    "name": "Aiglatson Studio",
    "location": "Thailand",
    "description": "Studio/vendor offering artisan keycaps, curated keyboard parts, and group-buys.",
    "website": "https://aiglatsonstudio.com/"
  },
  {
    "name": "Akko",
    "location": "China",
    "description": "Offers affordable pre-built keyboards, custom keycaps, and their own popular line of switches.",
    "website": "https://en.akkogear.com/"
  },
  {
    "name": "American Haptics",
    "location": "USA",
    "description": "Maker of unique thermoplastic keyboard cases, artisan trays, and other polymer accessories.",
    "website": "https://american-haptics.com/"
  },
  {
    "name": "Antipode",
    "location": "Australia",
    "description": "Australian vendor for in-stock keyboard kits, switches, keycaps, and group buy extras.",
    "website": "https://antipode.studio/"
  },
  {
    "name": "ApexKeyboards",
    "location": "Canada",
    "description": "Major Canadian vendor for switches, lubricants, films, keyboard parts, and build tools.",
    "website": "https://www.apexkeyboards.com/"
  },
  {
    "name": "Apos Audio",
    "location": "USA",
    "description": "An audio gear vendor that also stocks a curated selection of high-end pre-built keyboards.",
    "website": "https://apos.audio/"
  },
  {
    "name": "Artkey Universe",
    "location": "Vietnam",
    "description": "Creates highly sought-after artisan keycaps with unique and incredibly detailed sculpts.",
    "website": "https://artkeyuniverse.com/"
  },
  {
    "name": "Asceny",
    "location": "USA",
    "description": "Sells mainstream gaming-focused 60% keyboards, coiled cables, and other popular accessories.",
    "website": "https://asceny.com/"
  },
  {
    "name": "Ashkeebs",
    "location": "Canada",
    "description": "A major Canadian hub for a wide variety of switches, stabilizers, lube, and build accessories.",
    "website": "https://www.ashkeebs.com/"
  },
  {
    "name": "ASUS ROG",
    "location": "Taiwan",
    "description": "Mainstream gaming brand with a line of enthusiast-grade keyboards like the ROG Azoth.",
    "website": "https://rog.asus.com/"
  },
  {
    "name": "Aula",
    "location": "China",
    "description": "A gaming-focused brand offering feature-packed, ultra-responsive mechanical and magnetic-switch keyboards.",
    "website": "https://aulagaming.com/"
  },
  {
    "name": "Azio",
    "location": "USA",
    "description": "Stylish retro-inspired keyboards and workspace accessories emphasizing vintage aesthetics and robust, design-forward builds.",
    "website": "https://aziocorp.com/"
  },
  {
    "name": "Basekeys",
    "location": "Japan",
    "description": "Japanese vendor offering custom mechanical keyboard kits, PCBs, plates, and components.",
    "website": "https://basekeys.jp/"
  },
  {
    "name": "Bastard Keyboards",
    "location": "Germany",
    "description": "Designs and sells 3D printed, open-source split ergonomic keyboards like the Charybdis.",
    "website": "https://bastardkb.com/"
  },
  {
    "name": "BeaverKeys",
    "location": "Canada",
    "description": "A small Canadian vendor that specializes in providing a curated selection of lubricants.",
    "website": "https://beaverkeys.com/"
  },
  {
    "name": "BerserKeys",
    "location": "Australia",
    "description": "Australian retailer selling keyboards, switches, keycaps, and accessories with local shipping.",
    "website": "https://berserkeys.com.au/"
  },
  {
    "name": "Best Buy",
    "location": "USA",
    "description": "Major electronics retailer stocking mainstream gaming keyboards from Razer, Corsair, and Logitech.",
    "website": "https://www.bestbuy.com/"
  },
  {
    "name": "Boardsource",
    "location": "USA",
    "description": "A specialist vendor for ortholinear and ergonomic keyboard kits, PCBs, cases, and parts.",
    "website": "https://boardsource.xyz/"
  },
  {
    "name": "Bolsa Supply",
    "location": "USA",
    "description": "Carries switches, keycaps, and deskmats, and is well-known for their 'Bolsa' switch line.",
    "website": "https://bolsakeyboardsupply.com/"
  },
  {
    "name": "Bowl Keyboards",
    "location": "USA",
    "description": "Sells a curated selection of high-quality switches, keycaps, and various keyboard accessories.",
    "website": "https://bowlkeyboards.com/"
  },
  {
    "name": "Bro Caps",
    "location": "USA",
    "description": "Legendary 'OG' artisan keycap maker. Sells highly influential and sought-after sculpts.",
    "website": "https://brocaps.gg/"
  },
  {
    "name": "Cable Hero",
    "location": "USA",
    "description": "Creates custom, coiled, and themed detachable USB cables for mechanical keyboard setups.",
    "website": "https://cableshero.com/"
  },
  {
    "name": "CableMod EU",
    "location": "Germany",
    "description": "German creator of high-quality, custom-made, and themed coiled keyboard cablesa and keycaps.",
    "website": "https://eustore.cablemod.com"
  },
  {
    "name": "Cafege",
    "location": "Australia",
    "description": "A small Australian vendor that offers ergonomic keyboards, kits and parts.",
    "website": "https://cafege.com.au/"
  },
  {
    "name": "CandyKeys",
    "location": "Germany",
    "description": "One of the largest European vendors for keyboards, keycaps, switches, and group buy extras.",
    "website": "https://candykeys.com/"
  },
  {
    "name": "Cannon Keys",
    "location": "USA",
    "description": "Major US vendor for keyboard kits, keycaps, switches, and extras from popular group buys.",
    "website": "https://cannonkeys.com/"
  },
  {
    "name": "cbkbd",
    "location": "China",
    "description": "Designer and seller of small, custom, and niche keyboard PCBs, kits, and macropads.",
    "website": "https://cbkbd.com/"
  },
  {
    "name": "Cherry",
    "location": "Germany",
    "description": "The original creators of the MX switch; they manufacture switches and their own keyboards.",
    "website": "https://www.cherrymx.de/en"
  },
  {
    "name": "ChilKey",
    "location": "USA",
    "description": "Online store 'Chilkey' selling keyboards, keycaps, switches and accessories with fast shipping.",
    "website": "https://chilkey.com/"
  },
  {
    "name": "Chosfox",
    "location": "China",
    "description": "Vendor for unique switches, low-profile keycaps, encoders, and other niche keyboard parts.",
    "website": "https://chosfox.com/"
  },
  {
    "name": "Clackify",
    "location": "USA",
    "description": "A vendor specializing in various types of keyboard foam for case and plate sound modification.",
    "website": "https://clackify.com/"
  },
  {
    "name": "Clawsome Boards",
    "location": "Germany",
    "description": "Sells DIY kits for custom split, ergonomic, and often wireless mechanical keyboards.",
    "website": "https://www.clawboards.xyz/"
  },
  {
    "name": "Clickety Split",
    "location": "Canada",
    "description": "A store focusing on providing DIY kits and parts for split and ergonomic keyboards in Canada.",
    "website": "https://clicketysplit.ca/"
  },
  {
    "name": "CLS Tech",
    "location": "Canada",
    "description": "A Canadian retailer of keyboard parts, switches, keycaps, and other keyboard build accessories.",
    "website": "https://clstech.ca/"
  },
  {
    "name": "Cookie Atom",
    "location": "USA",
    "description": "Creator of unique and playful novelty deskmats and other various keyboard accessories.",
    "website": "https://cookieatom.com/"
  },
  {
    "name": "Cooler Master",
    "location": "Taiwan",
    "description": "A mainstream brand that produces well-regarded mechanical keyboards like the MasterKeys series.",
    "website": "https://www.coolermaster.com/"
  },
  {
    "name": "Corsair",
    "location": "USA",
    "description": "A major gaming peripheral brand that offers a very wide range of mechanical keyboards.",
    "website": "https://www.corsair.com/"
  },
  {
    "name": "CtrlShiftEsc",
    "location": "South Africa",
    "description": "Key vendor for the South African community, offering parts, keyboard kits, and build services.",
    "website": "https://www.ctrlshiftesc.co.za/"
  },
  {
    "name": "Custom KBD",
    "location": "Bulgaria",
    "description": "European source for keyboard parts, DIY kits, and various custom build components.",
    "website": "https://customkbd.com/"
  },
  {
    "name": "CYSM",
    "location": "Malaysia",
    "description": "Malaysian artisan keycap maker known for colorful, creative 'Keyby' sculptures and small runs.",
    "website": "https://www.cysm.store/"
  },
  {
    "name": "Dangkeebs",
    "location": "USA",
    "description": "A major US hub that specializes in offering a huge and diverse variety of keyboard switches.",
    "website": "https://dangkeebs.com/"
  },
  {
    "name": "Das Keyboard",
    "location": "USA",
    "description": "Long-standing brand known for high-quality, professional pre-built mechanical keyboards.",
    "website": "https://www.daskeyboard.com/"
  },
  {
    "name": "Delta Key Co",
    "location": "Canada",
    "description": "Canadian vendor for group buy keyboards, keycaps, switches, and other in-stock parts.",
    "website": "https://deltakeyco.com/"
  },
  {
    "name": "Deskhero",
    "location": "Canada",
    "description": "Large Canadian vendor for group buys, keyboards, keycaps, switches, and themed deskmats.",
    "website": "https://www.deskhero.ca/"
  },
  {
    "name": "Divinikey",
    "location": "USA",
    "description": "Major US vendor for switches, stabilizers, lube, tools, and in-stock keyboard kits.",
    "website": "https://divinikey.com/"
  },
  {
    "name": "DROP",
    "location": "USA",
    "description": "Large community-driven site for keyboards, keycaps (MT3 profile), switches, and audio gear.",
    "website": "https://drop.com/"
  },
  {
    "name": "Ducky",
    "location": "Taiwan",
    "description": "A highly respected brand known for its high-quality, well-built pre-built keyboards.",
    "website": "https://ducky.global/"
  },
  {
    "name": "Durock / JWK",
    "location": "China",
    "description": "Chinese switch manufacturer (JWK/Durock), maker of popular tactile and linear mechanical switches.",
    "website": "https://durock.en.alibaba.com/"
  },
  {
    "name": "Dygma",
    "location": "Spain",
    "description": "Specializes in ergonomic split-layout mechanical keyboards designed to enhance comfort, reduce strain, and boost performance for long typing sessions.",
    "website": "https://dygma.com/"
  },
  {
    "name": "EliteKeyboards",
    "location": "USA",
    "description": "Established US retailer selling artisan keycaps, stabilizers, lube, tools, and niche mechanical keyboard gear.",
    "website": "https://www.elitekeyboards.com/"
  },
  {
    "name": "Eloquent Clicks",
    "location": "Germany",
    "description": "A key vendor for the DACH region, specializing in switches, parts, tools, and accessories.",
    "website": "https://eloquentclicks.com/"
  },
  {
    "name": "Epomaker",
    "location": "China",
    "description": "Brand and vendor for accessible, feature-rich pre-built mechanical keyboards and DIY kits.",
    "website": "https://epomaker.com/"
  },
  {
    "name": "FalbaTech",
    "location": "Poland",
    "description": "European specialist for wooden keyboard cases and parts, focusing on ergonomic/split designs.",
    "website": "https://falba.tech/"
  },
  {
    "name": "Fancy Customs",
    "location": "USA",
    "description": "Designer of unique keyboard cases and accessories, often using acrylic and other plastics.",
    "website": "https://fancycustoms.com/"
  },
  {
    "name": "Filco",
    "location": "Japan",
    "description": "Legendary brand known for exceptionally well-built, no-frills mechanical keyboards.",
    "website": "https://www.diatec.co.jp/en/"
  },
  {
    "name": "Flashquark",
    "location": "USA",
    "description": "US vendor for a wide variety of keyboard parts, known for carrying odd and niche components.",
    "website": "https://flashquark.com/"
  },
  {
    "name": "GamaKay",
    "location": "China",
    "description": "Offers affordable, high-performance triple-mode mechanical keyboards (including Hall Effect and silent models), kits, switches, and accessories to customize your setup.",
    "website": "https://gamakay.com/"
  },
  {
    "name": "Gateron",
    "location": "China",
    "description": "A leading switch manufacturer, known for smooth linears and other new switch designs.",
    "website": "https://www.gateron.co/"
  },
  {
    "name": "Geekboards",
    "location": "Ukraine",
    "description": "Ukrainian and EU vendor for a wide range of keyboard parts, custom kits, and accessories.",
    "website": "https://geekboards.de/"
  },
  {
    "name": "Geon Works",
    "location": "South Korea",
    "description": "High-end keyboard designer from Korea, well known for the popular 'FROG TKL' keyboard.",
    "website": "https://geon.works/"
  },
  {
    "name": "Gizmo Engineering",
    "location": "USA",
    "description": "Maker of the GK6 ortholinear keyboard plus machined parts trays, soldering mats, and gear.",
    "website": "https://gizmo.engineering/"
  },
  {
    "name": "Glorious",
    "location": "USA",
    "description": "Popularized the 'barebones' modular keyboard with their GMMK line, also sells mice and pads.",
    "website": "https://www.gloriousgaming.com/"
  },
  {
    "name": "GoblinTechKeys",
    "location": "USA",
    "description": "A vendor that specializes in offering a variety of in-stock PBT keycaps and accessories.",
    "website": "https://goblintechkeys.com/"
  },
  {
    "name": "Graystudio",
    "location": "China",
    "description": "Design studio behind popular keyboards like the Space65, selling through its own storefront.",
    "website": "https://graystudio.club/"
  },
  {
    "name": "Hex Keyboards",
    "location": "Singapore",
    "description": "A design house that also runs a store for its own popular keyboard products and collaborations.",
    "website": "https://hexkeyboards.com/"
  },
  {
    "name": "Hibi MX",
    "location": "Australia",
    "description": "Designer of high-end, aesthetic metal artisan keycaps, knobs, and keyboard accessories.",
    "website": "https://hibi.mx/"
  },
  {
    "name": "Hippokeys",
    "location": "USA",
    "description": "US-based vendor for a curated selection of switches, keycaps, and keyboard accessories.",
    "website": "https://hippokeys.com/"
  },
  {
    "name": "HypeKeyboards",
    "location": "USA",
    "description": "A vendor for in-stock keycaps, a variety of popular switches, and build accessories.",
    "website": "https://hypekeyboards.com/"
  },
  {
    "name": "HyperX",
    "location": "USA",
    "description": "Mainstream gaming peripheral brand, known for their Alloy line of keyboards and switches.",
    "website": "https://hyperx.com/"
  },
  {
    "name": "IKASAYA",
    "location": "Philippines",
    "description": "A small vendor from the Philippines selling a curated selection of keyboard parts.",
    "website": "https://ikasaya.com/"
  },
  {
    "name": "iLumKB",
    "location": "Singapore",
    "description": "Major vendor in SEA for keyboards, group buys, switches, keycaps, and build accessories.",
    "website": "https://ilumkb.com/"
  },
  {
    "name": "Invokeys Co.",
    "location": "USA",
    "description": "Designs and sells their own line of switches, like the Matcha Lattes, as well as stabilizers.",
    "website": "https://invokeys.com/"
  },
  {
    "name": "IQUNIX",
    "location": "China",
    "description": "A brand focused on creating premium, aluminum-cased pre-built mechanical keyboards.",
    "website": "https://iqunix.store/"
  },
  {
    "name": "KBDfans",
    "location": "China",
    "description": "One of the largest and most influential global vendors for all mechanical keyboard parts.",
    "website": "https://kbdfans.com/"
  },
  {
    "name": "KBnordic",
    "location": "Sweden",
    "description": "A key Nordic vendor for keyboard parts and kits, and also acts as a proxy for group buys.",
    "website": "https://kbnordic.eu/"
  },
  {
    "name": "Keeb.io",
    "location": "USA",
    "description": "A well-known specialist in DIY split keyboard kits, PCBs, microcontrollers, and parts.",
    "website": "https://keeb.io/"
  },
  {
    "name": "Keebcats",
    "location": "UK",
    "description": "A UK vendor that focuses on providing switches, lube, films, and other modding supplies.",
    "website": "https://keebcats.co.uk/"
  },
  {
    "name": "Keebd",
    "location": "Australia",
    "description": "Australian store for DIY keyboard components, including a variety of split and ortho kits.",
    "website": "https://keebd.com/"
  },
  {
    "name": "Keebfront",
    "location": "USA",
    "description": "A niche vendor that focuses on providing keyboard cleaning supplies, tools, and accessories.",
    "website": "https://keebfront.com/"
  },
  {
    "name": "Keebhut",
    "location": "USA",
    "description": "US-based vendor for a good selection of switches, keycaps, stabilizers, and accessories.",
    "website": "https://keebhut.com/"
  },
  {
    "name": "KeebMat",
    "location": "Germany",
    "description": "A specialist vendor that focuses on high-quality, custom-designed gaming and desk mats.",
    "website": "https://keebmat.com/"
  },
  {
    "name": "KeebsForAll",
    "location": "USA",
    "description": "Sells in-stock keyboards, parts, and their own line of 'KFA' switches and keycaps.",
    "website": "https://keebsforall.com/"
  },
  {
    "name": "Keebstuff",
    "location": "Germany",
    "description": "Sells high-quality custom coiled cables, keyboard bags, sleeves, and other accessories.",
    "website": "https://keebstuff.com/"
  },
  {
    "name": "Keebwerk",
    "location": "Germany",
    "description": "Designer and vendor known for the 'Nasu' keyboard and other high-end keyboard kits.",
    "website": "https://keebwerk.com/"
  },
  {
    "name": "Keebz N Cables",
    "location": "Australia",
    "description": "Australian mechanical keyboard store; stocks keyboards, switches, keycaps, and custom cables, plus preorders/group-buys.",
    "website": "https://www.keebzncables.com/"
  },
  {
    "name": "keybay.tech",
    "location": "Germany",
    "description": "A European marketplace for community members to buy and sell new and used keyboard parts.",
    "website": "https://keybay.tech/"
  },
  {
    "name": "Keyboard Treehouse",
    "location": "USA",
    "description": "A small US vendor for a curated selection of switches, stabilizers, and other components.",
    "website": "https://keyboardtreehouse.com/"
  },
  {
    "name": "Keyboard.io",
    "location": "USA",
    "description": "Creator of the unique Atreus and Model 100 butterfly-shaped ergonomic keyboards.",
    "website": "https://shop.keyboard.io/"
  },
  {
    "name": "KeyboardCo",
    "location": "UK",
    "description": "Long-standing UK vendor, known for pre-builts like Filco and also carrying some parts.",
    "website": "https://www.keyboardco.com/"
  },
  {
    "name": "Keycapsss",
    "location": "Germany",
    "description": "German and EU vendor for a wide range of DIY kits, PCBs, plates, and electronic components.",
    "website": "https://keycapsss.com/"
  },
  {
    "name": "Keychron",
    "location": "China",
    "description": "Extremely popular brand for affordable, wireless, and Mac-friendly mechanical keyboards.",
    "website": "https://www.keychron.com/"
  },
  {
    "name": "Keycrox",
    "location": "UK",
    "description": "A UK-based vendor that specializes in providing ergonomic and split keyboard DIY kits.",
    "website": "https://keycrox.co.uk/"
  },
  {
    "name": "Keycult",
    "location": "USA",
    "description": "High-end keyboard design house. Sells its products via limited raffles on its own site.",
    "website": "https://keycult.com/"
  },
  {
    "name": "Keygem",
    "location": "Germany",
    "description": "A major EU vendor for switches, lube, stabilizers, and a wide array of keyboard parts.",
    "website": "https://keygem.com/"
  },
  {
    "name": "Keyhive",
    "location": "USA",
    "description": "US vendor for a wide range of DIY kits, including many unique split and ergonomic options.",
    "website": "https://keyhive.xyz/"
  },
  {
    "name": "Keyspensory",
    "location": "USA",
    "description": "Retailer and GB hub selling curated keycap sets, keyboard kits, and occasional limited group buys.",
    "website": "https://keyspensory.store/"
  },
  {
    "name": "Keyspresso",
    "location": "Canada",
    "description": "Canadian vendor for switches and parts, well-known for their build and modding services.",
    "website": "https://keyspresso.ca/"
  },
  {
    "name": "Keyz.io",
    "location": "USA",
    "description": "Custom keyboard shop offering DIY kits, group-buys, PCBs, assembly guides and accessories.",
    "website": "https://keyz.io/"
  },
  {
    "name": "Kibou",
    "location": "Hong Kong",
    "description": "Hong Kong-based keyboard shop specialising in in-stock parts, group buys and deskmats.",
    "website": "https://kibou.store/"
  },
  {
    "name": "Kinesis",
    "location": "USA",
    "description": "A long-standing leader in commercial ergonomic keyboards, known for the Advantage series.",
    "website": "https://kinesis-ergo.com/"
  },
  {
    "name": "Kinetic Labs",
    "location": "USA",
    "description": "Sells their own popular keycap lines (e.g., Hippo, Seal) and various switches and keyboards.",
    "website": "https://kineticlabs.com/"
  },
  {
    "name": "Kiwi Keebs",
    "location": "UK",
    "description": "UK-based small vendor selling switches, cables and keyboard kits; active on Etsy and IG.",
    "website": "https://kiwikeebs.co.nz/"
  },
  {
    "name": "KNC Keys",
    "location": "USA",
    "description": "Popular vendor known for its own line of switches (e.g., Red Jackets) and other components.",
    "website": "https://knckeys.com/"
  },
  {
    "name": "kprepublic",
    "location": "China",
    "description": "Large AliExpress store and web vendor with a massive catalog of keycaps, PCBs, and cases.",
    "website": "https://kprepublic.com/"
  },
  {
    "name": "Ktechs",
    "location": "USA",
    "description": "A vendor that specializes in custom 3D printed keyboard stands, displays, and accessories.",
    "website": "https://ktechs.store/"
  },
  {
    "name": "LatamKeys",
    "location": "Chile",
    "description": "The primary keyboard vendor and group buy proxy for the Latin American keyboard community.",
    "website": "https://latamkeys.com/"
  },
  {
    "name": "Le Clavier",
    "location": "France",
    "description": "French shop focused on ISO-FR mechanical keyboards, kits, keycaps and accessories for FR users.",
    "website": "https://www.leclavier.shop/"
  },
  {
    "name": "Leopold",
    "location": "South Korea",
    "description": "A premier brand renowned for its extremely high-quality pre-built keyboards and keycaps.",
    "website": "https://leopold.co.kr/"
  },
  {
    "name": "Little Keyboards",
    "location": "USA",
    "description": "US vendor for DIY kits, specializing in smaller form factors and split ergonomic keyboards.",
    "website": "https://www.littlekeyboards.com/"
  },
  {
    "name": "Lofree",
    "location": "China",
    "description": "Blends minimalist, retro-inspired design with modern low-profile mechanical keyboards focused on aesthetics, feel, and portability.",
    "website": "https://www.lofree.co/"
  },
  {
    "name": "Logitech",
    "location": "Switzerland",
    "description": "Major peripheral brand with both gaming (G-series) and professional (MX) keyboard lines.",
    "website": "https://www.logitech.com/"
  },
  {
    "name": "Lume Keebs",
    "location": "USA",
    "description": "Sells custom RGB PCBs, underglow kits, and other various keyboard lighting accessories.",
    "website": "https://lumekeebs.com/"
  },
  {
    "name": "LuminKey",
    "location": "China",
    "description": "A sister brand to Createkeebs, producing high-quality keyboards like the LUMINKEY80.",
    "website": "https://luminkey.com/"
  },
  {
    "name": "MajorKB",
    "location": "Canada",
    "description": "Canadian designer/retailer of keyboard accessories and macropads, known for Major's Macropad.",
    "website": "https://majorkb.com/"
  },
  {
    "name": "Malvix Studio",
    "location": "USA",
    "description": "Canadian studio selling artist-collaboration deskmats and limited keyboard-themed accessories.",
    "website": "https://store.malvix.com/"
  },
  {
    "name": "Maxgaming",
    "location": "Sweden",
    "description": "A large European retailer for gaming gear that stocks a wide variety of keyboard brands.",
    "website": "https://www.maxgaming.com/"
  },
  {
    "name": "MCHOSE",
    "location": "China",
    "description": "Produces stylish, customizable, tri-mode and gasket-mounted mechanical keyboards delivering premium build quality, wireless features, and enthusiast appeal.",
    "website": "https://www.mchose.store/"
  },
  {
    "name": "Mech.Land",
    "location": "Canada",
    "description": "Canadian keyboard retailer offering in-stock switches, kits, accessories and group-buys.",
    "website": "https://mech.land/"
  },
  {
    "name": "Mechanical Keyboards",
    "location": "USA",
    "description": "One of the largest US retailers for pre-built keyboards from many brands, plus some parts.",
    "website": "https://mechanicalkeyboards.com/"
  },
  {
    "name": "Mecha.Store",
    "location": "China",
    "description": "A large Asian vendor with a huge variety of keyboards, keycaps, switches, and accessories.",
    "website": "https://mecha.store/"
  },
  {
    "name": "Mechboards",
    "location": "UK",
    "description": "One of the original UK-based stores for a wide range of DIY mechanical keyboard parts and kits.",
    "website": "https://mechboards.co.uk/"
  },
  {
    "name": "Mechbox",
    "location": "UK",
    "description": "A UK vendor offering a curated selection of keycaps, switches, and other keyboard components.",
    "website": "https://mechbox.co.uk/"
  },
  {
    "name": "Mech Keys",
    "location": "USA",
    "description": "A vendor that offers a curated selection of keycaps and other keyboard accessories.",
    "website": "https://mechkeys.com/"
  },
  {
    "name": "Mechkey Store",
    "location": "Vietnam",
    "description": "A small Vietnam based vendor with a main offering around high end kits.",
    "website": "https://vn.mechkey.store/"
  },
  {
    "name": "MechMods",
    "location": "UK",
    "description": "A UK-based vendor focused on keyboard modification supplies like foam, tape, and films.",
    "website": "https://www.mechmods.co.uk/"
  },
  {
    "name": "Mechstock",
    "location": "Australia",
    "description": "An Australian vendor for in-stock mechanical keyboard parts, tools, and build supplies.",
    "website": "https://mechstock.com.au/"
  },
  {
    "name": "Meckeys",
    "location": "India",
    "description": "A primary vendor for mechanical keyboards, keycaps, switches, and parts in India.",
    "website": "https://www.meckeys.com/"
  },
  {
    "name": "Mekanisk",
    "location": "Norway",
    "description": "A high-end Norwegian designer of minimalist aluminum keyboards like the Tind and Klippe.",
    "website": "https://mekanisk.com/"
  },
  {
    "name": "Meletrix",
    "location": "China",
    "description": "Sister brand to Wuque Studio, focused on accessible, high-quality boards like the Zoom series.",
    "website": "https://meletrix.com/"
  },
  {
    "name": "Melgeek",
    "location": "China",
    "description": "Brand known for unique keyboard designs (Mojo68) and their own MCR keycap profile.",
    "website": "https://www.melgeek.com/"
  },
  {
    "name": "Micro Center",
    "location": "USA",
    "description": "US electronics retailer that stocks mainstream and some enthusiast keyboard brands in-store.",
    "website": "https://www.microcenter.com/"
  },
  {
    "name": "Milktooth",
    "location": "USA",
    "description": "A curated marketplace for in-stock, premium, and group buy mechanical keyboard items.",
    "website": "https://milktooth.nu/"
  },
  {
    "name": "Minokeys",
    "location": "Canada",
    "description": "Canadian vendor for a curated selection of keycaps, switches, and other keyboard accessories.",
    "website": "https://minokeys.com/"
  },
  {
    "name": "MMkeyboard",
    "location": "China",
    "description": "A boutique brand offering retro-minimalist custom mechanical keyboards (especially the Class60, Class65, and Class80) emphasizing precision craftsmanship.",
    "website": "https://www.mmkeyboard.com/"
  },
  {
    "name": "Mode Designs",
    "location": "USA",
    "description": "Designer of high-end, highly configurable keyboards like the Sonnet, Envoy, and Loop.",
    "website": "https://modedesigns.com/"
  },
  {
    "name": "MoErgo",
    "location": "USA",
    "description": "Creator of the Glove80, a highly ergonomic, wireless split contoured mechanical keyboard.",
    "website": "https://www.moergo.com/"
  },
  {
    "name": "Momoka",
    "location": "China",
    "description": "Designs and sells their own popular switches (e.g., Frog) and various keycap sets.",
    "website": "https://momoka.co/"
  },
  {
    "name": "Monaco Keys",
    "location": "USA",
    "description": "A US vendor for a curated selection of keycaps, switches, and other keyboard accessories.",
    "website": "https://monacokeys.com/"
  },
  {
    "name": "Monokei",
    "location": "Singapore",
    "description": "High-end designer (Monokei Standard) and a major vendor and group buy proxy in SEA.",
    "website": "https://monokei.co/"
  },
  {
    "name": "Monstargears",
    "location": "South Korea",
    "description": "A large Korean vendor for keyboards, parts, and their popular aluminum custom cases.",
    "website": "https://www.monstargears.com/"
  },
  {
    "name": "MtnKbd",
    "location": "USA",
    "description": "US vendor for a variety of ergonomic and split keyboard kits, parts, and components.",
    "website": "https://mtnkbd.com/"
  },
  {
    "name": "Neo Macro",
    "location": "USA",
    "description": "Creator of unique macropads and small, niche keyboard kits sold through their own store.",
    "website": "https://neomacro.com/"
  },
  {
    "name": "Newegg",
    "location": "USA",
    "description": "A large online electronics retailer that carries a wide range of pre-built keyboards.",
    "website": "https://www.newegg.com/"
  },
  {
    "name": "Nonamekeys",
    "location": "USA",
    "description": "A vendor that designs and sells their own line of custom keycaps, deskmats, and apparel.",
    "website": "https://nonamekeys.com/"
  },
  {
    "name": "Novelkeys",
    "location": "USA",
    "description": "A titan of the US scene. Designs switches (e.g., Creams) and sells all things keyboard-related.",
    "website": "https://novelkeys.com/"
  },
  {
    "name": "NuPhy",
    "location": "China",
    "description": "Brand focused on stylish, low-profile wireless mechanical keyboards for Mac and Windows.",
    "website": "https://nuphy.com/"
  },
  {
    "name": "NZ Caps",
    "location": "New Zealand",
    "description": "Artisan known for creating beautifully detailed, encapsulated resin artisan keycaps.",
    "website": "https://www.nzcaps.com/"
  },
  {
    "name": "Oblotzky.Industries",
    "location": "Germany",
    "description": "Key EU proxy for GMK keycap group buys and designer of high-end keyboards.",
    "website": "https://oblotzky.industries/"
  },
  {
    "name": "Odin PC",
    "location": "USA",
    "description": "A PC gaming company that also sells its own branded line of keyboards and deskmats.",
    "website": "https://odinpc.com/"
  },
  {
    "name": "Omega Keys",
    "location": "Canada",
    "description": "Canadian vendor for a curated selection of switches, keyboard kits, and build accessories.",
    "website": "https://omegakeys.ca/"
  },
  {
    "name": "Omnitype",
    "location": "USA",
    "description": "Major US vendor for keycaps (GMK sets), keyboards, and their own popular line of deskmats.",
    "website": "https://omnitype.com/"
  },
  {
    "name": "ONEofZERO",
    "location": "USA",
    "description": "A retailer that focuses on selling pre-built mechanical keyboards from a variety of brands.",
    "website": "https://oneofzero.net/"
  },
  {
    "name": "Ordinary Labs",
    "location": "USA",
    "description": "Sells a variety of useful keyboard build tools, accessories, and maintenance supplies.",
    "website": "https://ordinarylabs.com/"
  },
  {
    "name": "Originative Co.",
    "location": "USA",
    "description": "Long-standing vendor, known for bringing classic keycap sets like WoB to the market.",
    "website": "https://www.originativeco.com/"
  },
  {
    "name": "Osume",
    "location": "Canada",
    "description": "Extremely popular brand known for their soft, pastel-colored, aesthetic PBT keycap sets.",
    "website": "https://osume.com/"
  },
  {
    "name": "Pantheon Keys",
    "location": "Singapore",
    "description": "Singapore-based store selling custom mechanical keyboards, PCBs, switches, and accessories.",
    "website": "https://pantheonkeys.com/"
  },
  {
    "name": "Parallel Limited",
    "location": "USA",
    "description": "A design-focused group that runs a store for its limited keyboard runs and related extras.",
    "website": "https://parallel.limited/"
  },
  {
    "name": "Poverty Keys",
    "location": "USA",
    "description": "Sells budget-friendly DIY keyboard kits, macropads, and other electronic components.",
    "website": "https://povertykeys.com/"
  },
  {
    "name": "Prestige Keys",
    "location": "Australia",
    "description": "Australian vendor for group buys and in-stock mechanical keyboard components and accessories.",
    "website": "https://prestigekeys.com.au/"
  },
  {
    "name": "Prime Keyboards",
    "location": "USA",
    "description": "Designer of keyboards like the 'Prime_E' and other unique ergonomic/split layouts.",
    "website": "https://www.primekb.com/"
  },
  {
    "name": "Prototypist",
    "location": "UK",
    "description": "A major UK and EU hub for high-end group buys, keyboards, keycaps, and other components.",
    "website": "https://prototypist.net/"
  },
  {
    "name": "Pwnage",
    "location": "China",
    "description": "Enables high customization of gaming keyboards with hot-swappable modules, RGB lighting, noise-dampening features, and bold design options.",
    "website": "https://pwnage.com/"
  },
  {
    "name": "Qwertykeys",
    "location": "China",
    "description": "The creator of the extremely popular 'QK' line of affordable, high-quality keyboard kits.",
    "website": "https://www.qwertykeys.com/"
  },
  {
    "name": "Qwertyqop",
    "location": "USA",
    "description": "Known for running group buys for unique keycap sets and selling curated switches and deskmats.",
    "website": "https://qwertyqop.com/"
  },
  {
    "name": "RAMA WORKS",
    "location": "Australia",
    "description": "Designer of high-end, minimalist keyboards and accessories with a unique aesthetic.",
    "website": "https://rama.works/"
  },
  {
    "name": "Razer",
    "location": "USA",
    "description": "A global leader in the gaming peripheral market with a huge line of mechanical keyboards.",
    "website": "https://www.razer.com/"
  },
  {
    "name": "Rebult Keyboards",
    "location": "Malaysia",
    "description": "A key vendor in the Malaysian scene, known for carrying popular group buy items and parts.",
    "website": "https://www.rebultkeyboards.com/"
  },
  {
    "name": "rectangles.store",
    "location": "India",
    "description": "A major vendor and community hub for the growing Indian mechanical keyboard scene.",
    "website": "https://rectangles.store/"
  },
  {
    "name": "Redragon",
    "location": "China",
    "description": "A value-driven gaming peripheral brand known for accessible mechanical keyboards, gaming mice, headsets, and combo packs that prioritize affordability with decent quality.",
    "website": "https://redragonzone.com/"
  },
  {
    "name": "RGBKeys",
    "location": "USA",
    "description": "A vendor for underglow PCBs, macropads, and other various RGB-focused components.",
    "website": "https://rgbkeys.com/"
  },
  {
    "name": "Ringerkeys",
    "location": "USA",
    "description": "A US vendor for a curated selection of switches, springs, lube, and other modding supplies.",
    "website": "https://ringerkeys.com/"
  },
  {
    "name": "RNDKBD",
    "location": "USA",
    "description": "Sells a variety of niche DIY keyboard kits, macropads, and other keyboard components.",
    "website": "https://www.rndkbd.com/"
  },
  {
    "name": "Royal Kludge (RK)",
    "location": "China",
    "description": "A top brand for budget-friendly, wireless, and hot-swappable mechanical keyboards.",
    "website": "https://rkgamingstore.com/"
  },
  {
    "name": "Salvun",
    "location": "Belgium",
    "description": "High-end manufacturer of metal cases and artisan keycaps for many prominent designers.",
    "website": "https://salvun.com/"
  },
  {
    "name": "Sandkeys",
    "location": "United Arab Emirates",
    "description": "The most prominent vendor and community hub for the Middle Eastern keyboard community.",
    "website": "https://sandkeys.me/"
  },
  {
    "name": "Serpent Keys",
    "location": "UK",
    "description": "A UK-based vendor for a curated selection of keyboard parts, switches, and accessories.",
    "website": "https://serpentkeys.co.uk/"
  },
  {
    "name": "Shockport",
    "location": "Canada",
    "description": "A Canadian vendor for a variety of keyboard parts and also offers custom build services.",
    "website": "https://shockport.com/"
  },
  {
    "name": "Signature Plastics",
    "location": "USA",
    "description": "US manufacturer of iconic SA, DSA, & DSS keycaps. Sells via their Pimp My Keyboard site.",
    "website": "https://pimpmykeyboard.com/"
  },
  {
    "name": "SingaKBD",
    "location": "Singapore",
    "description": "A well-regarded designer of high-end custom keyboards like the popular Unikorn model.",
    "website": "https://singakbd.com/"
  },
  {
    "name": "Skyloong",
    "location": "China",
    "description": "A brand that specializes in optical switches and feature-rich budget-friendly keyboards.",
    "website": "https://skyloongtech.com/"
  },
  {
    "name": "Smith + Rune",
    "location": "USA",
    "description": "A high-end design house behind sought-after keyboards like the Iron165 and Adept models.",
    "website": "https://smithrune.com/"
  },
  {
    "name": "Sodiecaps",
    "location": "USA",
    "description": "A very popular artisan keycap maker with a wide variety of beloved and creative sculpts.",
    "website": "https://www.sodiecaps.com/"
  },
  {
    "name": "Space Holdings",
    "location": "USA",
    "description": "A premier destination for custom cables, also stocking switches and keyboard kits.",
    "website": "https://spaceholdings.net/"
  },
  {
    "name": "Splitkb.com",
    "location": "Netherlands",
    "description": "The premier store for split and ergonomic keyboards, parts, and kits in the European Union.",
    "website": "https://splitkb.com/"
  },
  {
    "name": "StacksKB",
    "location": "India",
    "description": "Another key vendor for the Indian keyboard community, offering parts, kits, and accessories.",
    "website": "https://stackskb.com/"
  },
  {
    "name": "SteelSeries",
    "location": "Denmark",
    "description": "Major gaming peripheral brand with popular optical and mechanical keyboard lines.",
    "website": "https://steelseries.com/"
  },
  {
    "name": "Stupid Bullets Tech",
    "location": "USA",
    "description": "Specializes in custom-cut foam for keyboard sound dampening (case, plate, etc.).",
    "website": "https://stupidbulletstech.com/"
  },
  {
    "name": "Swagkeys",
    "location": "South Korea",
    "description": "A major Korean vendor and proxy, known for its own line of switches and fast shipping.",
    "website": "https://swagkeys.com/"
  },
  {
    "name": "Switchkeys",
    "location": "Australia",
    "description": "A premier vendor in Australia for group buys, high-end keyboards, parts, and components.",
    "website": "https://www.switchkeys.com.au/"
  },
  {
    "name": "SwitchOddities",
    "location": "USA",
    "description": "A niche vendor that specializes in rare, vintage, and unusual mechanical keyboard switches.",
    "website": "https://switchoddities.com/"
  },
  {
    "name": "TechKeys",
    "location": "USA",
    "description": "US shop specialising in keycap sets, small programmable keyboards, artisan caps, and accessories.",
    "website": "https://techkeys.us"
  },
  {
    "name": "TheKey.Company",
    "location": "USA",
    "description": "Major US vendor, known for their own keycap and keyboard lines (e.g., Infinikey, Portico).",
    "website": "https://thekey.company/"
  },
  {
    "name": "Thocc Supply",
    "location": "USA",
    "description": "A US vendor that focuses on keyboard modding supplies like lube, films, brushes, and tools.",
    "website": "https://thocc.supply/"
  },
  {
    "name": "Thockeys",
    "location": "USA",
    "description": "A popular US vendor for a wide selection of mechanical keyboard switches and other parts.",
    "website": "https://thockeys.com/"
  },
  {
    "name": "Tokkipee",
    "location": "South Korea",
    "description": "An artisan maker known for their cute and clean 'Sakura' and other themed keycap sculpts.",
    "website": "https://tokkipee.com/"
  },
  {
    "name": "TTC",
    "location": "China",
    "description": "A high-quality switch manufacturer, maker of popular switches like Gold Pink and Heart.",
    "website": "https://www.ttc-switch.com/"
  },
  {
    "name": "Unikeys",
    "location": "UK",
    "description": "A UK-based vendor for a curated selection of switches, keycaps, and other keyboard parts.",
    "website": "https://unikeys.co.uk/"
  },
  {
    "name": "Upgrade Keyboards",
    "location": "USA",
    "description": "Sells keyboard parts and offers professional assembly, repair, and modification services.",
    "website": "https://upgradekeyboards.com/"
  },
  {
    "name": "Vala Supply",
    "location": "USA",
    "description": "US vendor with a wide variety of switches, keycaps, keyboards, and group buy services.",
    "website": "https://vala.supply/"
  },
  {
    "name": "Varmilo",
    "location": "China",
    "description": "A brand known for high-quality pre-built keyboards with unique and artistic themed designs.",
    "website": "https://en.varmilo.com/"
  },
  {
    "name": "Vintkeys",
    "location": "USA",
    "description": "A niche vendor that specializes in salvaging and selling vintage switches like Cherry Nixies.",
    "website": "https://vintkeys.ca/"
  },
  {
    "name": "Wind Studio",
    "location": "China",
    "description": "A popular design team that sells its community-favorite keyboards like the Wind X series.",
    "website": "https://windstudio.store/"
  },
  {
    "name": "Wobkey",
    "location": "China",
    "description": "A vendor that specializes in their own line of affordable, high-quality PBT keycap sets.",
    "website": "https://wobkey.com/"
  },
  {
    "name": "Wooting",
    "location": "Netherlands",
    "description": "An innovator in analog input keyboards, which allow for variable switch actuation points.",
    "website": "https://wooting.io/"
  },
  {
    "name": "Wuque Studio",
    "location": "China",
    "description": "Designs and sells popular keyboards (Ikki68), switches (WS), and various accessories.",
    "website": "https://wuquestudio.com/"
  },
  {
    "name": "X-Bows",
    "location": "Canada",
    "description": "Creator of ergonomic keyboards with a unique columnar, angled layout for natural typing.",
    "website": "https://x-bows.com/"
  },
  {
    "name": "XVX",
    "location": "China",
    "description": "Manufacturer of popular budget-friendly, low-profile keycaps and hot-swap keyboards.",
    "website": "https://xvxchannel.com/"
  },
  {
    "name": "Yushakobo",
    "location": "Japan",
    "description": "A physical store and online hub for the dedicated DIY keyboard community in Japan.",
    "website": "https://yushakobo.jp/"
  },
  {
    "name": "Zap Cables",
    "location": "USA",
    "description": "One of the original and most respected custom USB cable makers in the keyboard community.",
    "website": "https://zapcables.com/"
  },
  {
    "name": "Zeal",
    "location": "Canada",
    "description": "Sells their own popular line of high-end enthusiast switches (Zealios) and stabilizers.",
    "website": "https://zealpc.net/"
  },
  {
    "name": "zFrontier",
    "location": "China",
    "description": "A massive international vendor and group buy platform, with a focus on the Asian market.",
    "website": "https://www.zfrontier.com/"
  },
  {
    "name": "Zion Studios PH",
    "location": "Philippines",
    "description": "A cornerstone vendor for the Philippines and SEA keyboard communities with parts and kits.",
    "website": "https://zionstudios.ph/"
  },
  {
    "name": "ZSA Technology",
    "location": "Canada",
    "description": "Creators of popular split ergonomic boards like the Moonlander, Voyager, and Planck EZ.",
    "website": "https://www.zsa.io/"
  },
  {
    "name": "studioCTRL",
    "location": "Switzerland",
    "description": "Swiss vendor for mechanical keyboards, keycaps, switches, and other keyboard accessories.",
    "website": "https://www.studioctrl.ch"
  },
  {
    "name": "Kea Workshop",
    "location": "New Zealand",
    "description": "New Zealand-based shop for macropads, PCBs, switches, and other various keyboard parts.",
    "website": "https://keaworkshop.com"
  },
  {
    "name": "ClickClack",
    "location": "USA",
    "description": "A vendor that discovers and brings keyboard designs from indie studios to the community.",
    "website": "https://clickclack.io"
  },
  {
    "name": "Daily Clack",
    "location": "Australia",
    "description": "A cornerstone Australian vendor for keycaps, switches, keyboards, and group buy extras.",
    "website": "https://dailyclack.com"
  },
  {
    "name": "RHESET",
    "location": "Mexico",
    "description": "A key vendor for the Mexican community, offering keyboards, switches, keycaps, and parts.",
    "website": "https://www.rheset.mx/"
  },
  {
    "name": "splitted.space",
    "location": "Ukraine",
    "description": "A vendor specializing in split keyboards, kits, switches, keycaps, and other components.",
    "website": "https://splitted.space/en"
  },
  {
    "name": "Thock Pop",
    "location": "USA",
    "description": "A pop-up style vendor offering limited runs of unique switches and keyboard materials.",
    "website": "https://thockpop.com/"
  },
  {
    "name": "Titan Nation",
    "location": "China",
    "description": "Specializes in magnetic-axis gaming keyboards, keycaps, and switches, with premium materials, high polling rates, and strong user feedback.",
    "website": "https://titannation.store/"
  },
  {
    "name": "TurtleKeebs",
    "location": "Canada",
    "description": "A Canadian vendor for keyboard build tools, lube, films, switches, and other accessories.",
    "website": "https://turtlekeebs.com"
  },
  {
    "name": "Typeractive",
    "location": "USA",
    "description": "A vendor focusing on wireless, ortholinear, and split keyboards, kits, and accessories.",
    "website": "https://typeractive.xyz"
  },
  {
    "name": "WhatGeek",
    "location": "China",
    "description": "Operates as a curated marketplace offering customizable mechanical keyboards, gaming peripherals, and exclusive limited-edition products from multiple brands.",
    "website": "https://www.whatgeek.com/"
  },
  {
    "name": "Yunzii",
    "location": "China",
    "description": "A retro-styled mechanical keyboard maker, known for the QL75 “typewriter” keyboard that blends vintage aesthetics with modern features.",
    "website": "https://www.yunzii.com"
  },
  {
    "name": "Zen Clack",
    "location": "USA",
    "description": "A vendor for keyboard parts, build accessories, and their own custom keyboard designs.",
    "website": "https://zenclack.com"
  }
];

async function seedVendors() {
  console.log('🌱 Seeding vendors...');

  for (const vendorData of VENDOR_DATA) {
    await prisma.vendor.upsert({
      where: { name: vendorData.name },
      update: vendorData,
      create: vendorData,
    });
  }

  console.log(`✅ Successfully seeded ${VENDOR_DATA.length} vendors`);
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