export const ORGANIZED_TAGS = {
  'Standard Sizes': ['Full-size / 100%', '1800-Compact', 'TKL / Tenkeyless / 80%', '75%', '65%', '60%', '40%'],
  'Specialty Layouts': ['Alice / Arisu', 'Split Keyboard', 'Ortholinear', 'Southpaw', 'Macropad', 'Numpad'],
  'Key Standards': ['ANSI Layout', 'ISO Layout', 'HHKB Layout', 'Tsangan', 'Cyrillic', 'Katakana', 'Hiragana'],
  'Mounting Style': ['Gasket Mount', 'Top Mount', 'Bottom Mount', 'Tray Mount', 'Sandwich Mount', 'Plateless', 'Leaf Spring Mount', 'Burger Mount'],
  'Case Material': ['Aluminum', 'Polycarbonate', 'Acrylic', 'FR4', 'Wood', 'Steel / Stainless Steel', 'Brass', '3D Printed', 'Injection Molded', 'Titanium'],
  'Case Features': ['Rotary Knob / Encoder', 'OLED Screen', 'Badge / Logo', 'External Weight', 'RGB Underglow', 'Seamless Design'],
  'Case Finish': ['Anodized', 'Cerakoted', 'E-Coated', 'Powder Coated'],
  'PCB Features': ['Hotswap', 'Soldered', 'Per-Key RGB', 'Bluetooth / Wireless', 'QMK/VIA Compatible', 'Flex Cuts', 'Split Spacebar'],
  'Plate Material': ['Aluminum', 'Brass', 'Carbon Fiber', 'Polycarbonate', 'POM', 'FR4', 'Steel'],
  'Switch Type': ['Linear', 'Tactile', 'Clicky', 'Silent'],
  'Switch Mods': ['Stock', 'Lubed', 'Filmed', 'Spring Swapped'],
  'Specialty': ['Frankenswitch'],
  'Keycap Profile': ['Cherry Profile', 'OEM Profile', 'SA Profile', 'DSA Profile', 'XDA Profile', 'MT3 Profile', 'KAT / KAM Profile', 'Low Profile / Choc'],
  'Keycap Material & Legend': ['ABS', 'PBT', 'Doubleshot', 'Dye-sublimated', 'Pudding Keycaps', 'Shine-through', 'Artisan', 'Blanks'],
  'Aesthetic Theme': ['Minimalist', 'Vibrant / Colorful', 'Monochrome', 'Retro / Vintage', 'WoB (White on Black)', 'BoW (Black on White)', 'Brutalist', 'Cyberpunk', 'Gamer'],
  'Sound Profile': ['Thocky', 'Clacky', 'Creamy', 'Poppy', 'Marbly', 'Muted / Silent'],
  'Typing Feel': ['Bouncy / Flexy', 'Stiff / Firm', 'Soft'],
  'Build Context & Meta Tags': ['First Build', 'Budget Build', 'Mid-Range Build', 'Endgame Build', 'Work Setup', 'Gaming Setup', 'Travel Board', 'Client Build', 'Group Buy', 'Luxury Build', 'Daily Driver', 'WIP']
};

export const getAllTags = (): string[] => {
  return Object.values(ORGANIZED_TAGS).flat();
};

export const getTagsByCategory = (category: string): string[] => {
  return ORGANIZED_TAGS[category] || [];
};

export const getTagCategories = (): string[] => {
  return Object.keys(ORGANIZED_TAGS);
};

// Set of all valid tags for validation
export const VALID_TAGS = new Set(getAllTags());

export const isValidTag = (tag: string): boolean => {
  return VALID_TAGS.has(tag);
}; 