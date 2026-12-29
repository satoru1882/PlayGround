export const ITEMS = {
  iron_ore:       { name: 'Iron Ore',       short: 'Fe',  color: '#71869b', raw: true,  desc: 'Raw ferrous ore. Smelt into iron ingots.' },
  copper_ore:     { name: 'Copper Ore',     short: 'Cu',  color: '#d9793f', raw: true,  desc: 'Raw copper ore. Smelt into copper ingots.' },
  limestone:      { name: 'Limestone',      short: 'Ls',  color: '#d8cda9', raw: true,  desc: 'Crush or smelt into concrete.' },
  coal:           { name: 'Coal',           short: 'C',   color: '#2b3036', raw: true,  desc: 'Carbon-rich fuel. Reserved for future power.' },
  iron_ingot:     { name: 'Iron Ingot',     short: 'Ing', color: '#cbd5df', raw: false, desc: 'Smelted iron. Used for plates, rods and more.' },
  copper_ingot:   { name: 'Copper Ingot',   short: 'Cui', color: '#f59a52', raw: false, desc: 'Smelted copper. Used for wire.' },
  concrete:       { name: 'Concrete',       short: 'Con', color: '#b3b0a4', raw: false, desc: 'Building material for foundations and machines.' },
  iron_plate:     { name: 'Iron Plate',     short: 'Plt', color: '#aab6c3', raw: false, desc: 'Core building part. Used in almost everything.' },
  iron_rod:       { name: 'Iron Rod',       short: 'Rod', color: '#dde3e9', raw: false, desc: 'Structural part for poles, frames and rotors.' },
  screw:          { name: 'Screws',         short: 'Scr', color: '#98a3ae', raw: false, desc: 'Fasteners for reinforced plates and rotors.' },
  wire:           { name: 'Copper Wire',    short: 'Wir', color: '#e3a25c', raw: false, desc: 'Drawn copper wire. Used in advanced components.' },
  reinforced_plate: { name: 'Reinforced Plate', short: 'RPl', color: '#7e8fa1', raw: false, desc: 'Pressed plate with screw reinforcement.' },
  rotor:          { name: 'Rotor',          short: 'Rot', color: '#b9c5d3', raw: false, desc: 'Spinning component for smart plating.' },
  smart_plating:  { name: 'Smart Plating',  short: 'Smt', color: '#3f8cff', raw: false, desc: 'Adaptive orbital coating. Phase I delivery part.' },
  modular_frame:  { name: 'Modular Frame',  short: 'Frm', color: '#d8a03d', raw: false, desc: 'Heavy structural frame.' },
};

export const SMELTER_RECIPES = [
  { id: 'iron_ingot',   name: 'Iron Ingot',   in: { iron_ore: 1 }, out: { iron_ingot: 1 },   time: 2.2 },
  { id: 'copper_ingot', name: 'Copper Ingot', in: { copper_ore: 1 }, out: { copper_ingot: 1 }, time: 2.0 },
  { id: 'concrete',     name: 'Concrete',     in: { limestone: 1 }, out: { concrete: 1 },     time: 2.4 },
];

export const CONSTRUCTOR_RECIPES = [
  { id: 'iron_plate', name: 'Iron Plate', in: { iron_ingot: 1 }, out: { iron_plate: 1 }, time: 1.6, blurb: '1 Ingot → 1 Plate' },
  { id: 'iron_rod',   name: 'Iron Rod',   in: { iron_ingot: 1 }, out: { iron_rod: 1 },   time: 1.4, blurb: '1 Ingot → 1 Rod' },
  { id: 'screw',      name: 'Screws',     in: { iron_rod: 1 },   out: { screw: 4 },      time: 1.2, blurb: '1 Rod → 4 Screws' },
  { id: 'wire',       name: 'Copper Wire', in: { copper_ingot: 1 }, out: { wire: 2 },     time: 1.2, blurb: '1 Ingot → 2 Wire' },
];

export const ASSEMBLER_RECIPES = [
  { id: 'reinforced_plate', name: 'Reinforced Plate', in: { iron_plate: 2, screw: 4 }, out: { reinforced_plate: 1 }, time: 5.0, blurb: '2 Plates + 4 Screws' },
  { id: 'rotor',            name: 'Rotor',            in: { iron_rod: 2, screw: 4 },   out: { rotor: 1 },            time: 4.4, blurb: '2 Rods + 4 Screws' },
  { id: 'smart_plating',    name: 'Smart Plating',    in: { reinforced_plate: 1, rotor: 1 }, out: { smart_plating: 1 }, time: 5.6, blurb: '1 Reinforced Plate + 1 Rotor' },
  { id: 'modular_frame',    name: 'Modular Frame',    in: { reinforced_plate: 3, iron_rod: 6 }, out: { modular_frame: 1 }, time: 8.0, blurb: '3 Reinforced Plates + 6 Rods' },
];

export const RECIPE_SETS = {
  smelter: SMELTER_RECIPES,
  constructor: CONSTRUCTOR_RECIPES,
  assembler: ASSEMBLER_RECIPES,
};

export function recipeById(type, id) {
  return (RECIPE_SETS[type] || []).find(r => r.id === id) || null;
}

export function activeRecipe(machine) {
  if (!machine) return null;
  if (machine.type === 'smelter') {
    if (machine.crafting && machine.recipeId) return recipeById('smelter', machine.recipeId);
    // Auto-select: first recipe that currently has all ingredients
    for (const r of SMELTER_RECIPES) {
      if (Object.keys(r.in).every(k => (machine.inputs[k] || 0) >= r.in[k])) return r;
    }
    return null;
  }
  if (machine.type === 'constructor' || machine.type === 'assembler') {
    return recipeById(machine.type, machine.recipeId) || RECIPE_SETS[machine.type][0];
  }
  return null;
}

/** Recipe currently displayed in UI (smelter falls back to first or inferred recipe). */
export function displayRecipe(machine) {
  if (!machine) return null;
  if (machine.type === 'smelter') {
    const active = activeRecipe(machine);
    if (active) return active;
    for (const r of SMELTER_RECIPES) {
      if (Object.keys(r.in).some(k => (machine.inputs[k] || 0) > 0)) return r;
    }
    return SMELTER_RECIPES[0];
  }
  if (machine.type === 'constructor' || machine.type === 'assembler') {
    return recipeById(machine.type, machine.recipeId) || RECIPE_SETS[machine.type][0];
  }
  return null;
}

export const INPUT_CAP_PER_ITEM = 12;
export const INPUT_CAP_TOTAL = 24;
export const OUTPUT_CAP_TOTAL = 16;
export const STORAGE_CAP = 120;

/* ------------------------------------------------------------------ */
/*  Crafted tools — made at the HUB fabricator                         */
/*  Tools unlock build pieces one by one so the early game is about    */
/*  living at the HUB, hand-mining and crafting before automation.     */
/* ------------------------------------------------------------------ */
export const TOOL_RECIPES = [
  {
    id: 'drill', name: 'PIONEER DRILL', kind: 'hand', unlocks: [],
    desc: 'Hand-held mining drill. Doubles hand-mining speed and pops bonus ore.',
    cost: { iron_ore: 2, concrete: 4 },
  },
  {
    id: 'miner_rig', name: 'MINER RIG', unlocks: ['miner'],
    desc: 'Automated mining rig. Unlocks the MINER building for hands-free extraction.',
    cost: { iron_ore: 4, concrete: 2 },
  },
  {
    id: 'smelter_kit', name: 'SMELTER KIT', unlocks: ['smelter'],
    desc: 'Unlocks the SMELTER building, which turns raw ore into ingots and concrete.',
    cost: { iron_ore: 2, concrete: 4 },
  },
  {
    id: 'belt_kit', name: 'CONVEYOR KIT', unlocks: ['conveyor'],
    desc: 'Unlocks CONVEYOR BELTS for linking machines and shipping to the HUB.',
    cost: { iron_ore: 2, concrete: 2 },
  },
  {
    id: 'constructor_kit', name: 'CONSTRUCTOR KIT', unlocks: ['constructor'],
    desc: 'Unlocks the CONSTRUCTOR building for pressing plates, rods, screws and wire.',
    cost: { iron_ore: 4, iron_rod: 2 },
  },
  {
    id: 'power_kit', name: 'POWER + STORAGE KIT', unlocks: ['pole', 'storage'],
    desc: 'Unlocks POWER POLES and STORAGE containers for a bigger factory grid.',
    cost: { iron_ore: 2, concrete: 2 },
  },
  {
    id: 'assembler_kit', name: 'ASSEMBLER KIT', unlocks: ['assembler'],
    desc: 'Unlocks the ASSEMBLER building for advanced components like Smart Plating.',
    cost: { iron_plate: 4, iron_rod: 2, concrete: 4 },
  },
];

export function toolRecipeById(id) {
  return TOOL_RECIPES.find(r => r.id === id) || null;
}
/** Recipe that unlocks a given build tool (null for hand tools). */
export function toolRecipeForUnlock(tool) {
  return TOOL_RECIPES.find(r => r.unlocks?.includes(tool)) || null;
}

export const STAGES = [
  {
    tag: 'SURVIVOR START', title: 'Mine 4 Iron Ore by Hand',
    desc: 'You only have the HUB and your salvage cutter. Walk to the glowing blue iron node and tap MINE (or tap the node) to harvest 4 Iron Ore.',
    target: 4, reward: { iron_plate: 4, concrete: 4 },
    progress: (s) => Math.min(4, s.stats.mined?.iron_ore || 0),
  },
  {
    tag: 'TOOL UP', title: 'Craft the Pioneer Drill',
    desc: 'Tap the HUB to open its FABRICATOR and craft the Pioneer Drill. It doubles hand-mining speed.',
    target: 1, reward: { iron_plate: 4, concrete: 4 },
    progress: (s) => (s.crafted?.drill ? 1 : 0),
  },
  {
    tag: 'AUTOMATION TECH', title: 'Craft the Miner Rig',
    desc: 'Mine enough Iron Ore, then craft the Miner Rig at the HUB FABRICATOR to unlock automated MINERs.',
    target: 1, reward: { iron_plate: 4, iron_rod: 4 },
    progress: (s) => (s.crafted?.miner_rig ? 1 : 0),
  },
  {
    tag: 'FIRST MACHINE', title: 'Deploy an Automated Miner',
    desc: 'Tap BUILD, pick MINER and place it on a glowing iron node. Hands-free extraction begins!',
    target: 1, reward: { iron_plate: 2, concrete: 4 },
    progress: (s) => Math.min(1, s.buildings.filter(b => b.type === 'miner').length),
  },
  {
    tag: 'SMELTING TECH', title: 'Craft the Smelter Kit',
    desc: 'Mine 2 Iron Ore and craft the Smelter Kit at the HUB to unlock the SMELTER.',
    target: 1, reward: { iron_plate: 4, concrete: 4 },
    progress: (s) => (s.crafted?.smelter_kit ? 1 : 0),
  },
  {
    tag: 'LOGISTICS TECH', title: 'Craft the Conveyor Kit',
    desc: 'Mine 2 Iron Ore and craft the Conveyor Kit at the HUB to unlock conveyor belts.',
    target: 1, reward: { iron_plate: 4 },
    progress: (s) => (s.crafted?.belt_kit ? 1 : 0),
  },
  {
    tag: 'FIRST SMELT', title: 'Link Miner → Smelter',
    desc: 'Place a Smelter, then choose BELT and tap the Miner, then the Smelter.',
    target: 1, reward: { iron_rod: 4, concrete: 4 },
    progress: (s) => (s.belts.some(b => byId(s, b.sourceId)?.type === 'miner' && byId(s, b.targetId)?.type === 'smelter') ? 1 : 0),
  },
  {
    tag: 'LINE ROLLING', title: 'Produce 10 Iron Ingots',
    desc: 'Keep the Smelter powered and fed. It turns Iron Ore into Iron Ingots automatically.',
    target: 10, reward: { iron_plate: 6, concrete: 6, wire: 4 },
    progress: (s) => Math.min(10, s.stats.produced.iron_ingot || 0),
  },
  {
    tag: 'CONSTRUCTION TECH', title: 'Craft the Constructor Kit',
    desc: 'Mine 4 Iron Ore and craft the Constructor Kit at the HUB to unlock the CONSTRUCTOR.',
    target: 1, reward: { iron_plate: 6, iron_rod: 4 },
    progress: (s) => (s.crafted?.constructor_kit ? 1 : 0),
  },
  {
    tag: 'PLATE PRESS', title: 'Build a Constructor',
    desc: 'Place a CONSTRUCTOR and set its recipe to IRON PLATE. Link the Smelter to it.',
    target: 1, reward: { concrete: 8, iron_rod: 4 },
    progress: (s) => Math.min(1, s.buildings.filter(b => b.type === 'constructor').length),
  },
  {
    tag: 'STOCKPILE', title: 'Produce 8 Iron Plates',
    desc: 'A Constructor turns Iron Ingots into Iron Plates. Feed it ingots by belt or by hand.',
    target: 8, reward: { iron_plate: 4, wire: 4, concrete: 4, reinforced_plate: 2, rotor: 2 },
    progress: (s) => Math.min(8, s.stats.produced.iron_plate || 0),
  },
  {
    tag: 'POWER TECH', title: 'Craft the Power Kit',
    desc: 'Mine 2 Iron Ore and craft the Power + Storage Kit at the HUB to unlock POWER POLES and STORAGE.',
    target: 1, reward: { iron_plate: 4, iron_rod: 4 },
    progress: (s) => (s.crafted?.power_kit ? 1 : 0),
  },
  {
    tag: 'ASSEMBLY TECH', title: 'Craft the Assembler Kit',
    desc: 'Craft the Assembler Kit at the HUB FABRICATOR to unlock the ASSEMBLER.',
    target: 1, reward: { concrete: 6, wire: 4 },
    progress: (s) => (s.crafted?.assembler_kit ? 1 : 0),
  },
  {
    tag: 'AUTOMATE THE HUB', title: 'Build an Assembler',
    desc: 'Place the ASSEMBLER. It combines two components into advanced parts.',
    target: 1, reward: { iron_plate: 6, iron_rod: 4, reinforced_plate: 2, rotor: 4 },
    progress: (s) => Math.min(1, s.buildings.filter(b => b.type === 'assembler').length),
  },
  {
    tag: 'ORBITAL SHIPMENT', title: 'Ship 2 Smart Plating',
    desc: 'Set the Assembler to SMART PLATING. Feed it 1 Reinforced Plate + 1 Rotor per cycle, then link its output to the HUB.',
    target: 2, reward: {},
    progress: (s) => Math.min(2, s.hubDelivered.smart_plating || 0),
  },
];

function byId(s, id) {
  if (id === 'hub') return { type: 'hub' };
  return s.buildings.find(b => b.id === id);
}
