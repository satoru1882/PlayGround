import * as THREE from 'three';
import { SPECS, TOOL_ORDER } from './models.js';
import {
  ITEMS, STAGES, CONSTRUCTOR_RECIPES, ASSEMBLER_RECIPES, SMELTER_RECIPES,
  recipeById, displayRecipe, activeRecipe, INPUT_CAP_PER_ITEM, INPUT_CAP_TOTAL, STORAGE_CAP,
  TOOL_RECIPES, toolRecipeById,
} from './recipes.js';

const $ = (sel, root = document) => root.querySelector(sel);
const RESOURCE_STRIP = ['iron_ore', 'iron_plate', 'concrete', 'iron_rod', 'reinforced_plate', 'smart_plating'];
const QUALITY_DESC = {
  low: 'Fastest · shadows and bloom off, reduced resolution for smooth touch play.',
  medium: 'Balanced · crisp shadows, light bloom and adaptive resolution.',
  high: 'Best visuals · high-resolution soft shadows, full bloom and native resolution.',
};

/* ------------------------------------------------------------------ */
/*  Field briefing — illustrated, gentle tutorial slides                */
/* ------------------------------------------------------------------ */
const BRIEFING_SLIDES = [
  {
    tab: 'HUB',
    kicker: 'ARRIVAL · THE HUB',
    title: 'SOLO ON THE FRONTIER',
    copy: 'Planetfall is complete, Pioneer. Your HUB is the only lifeline on Sector 4546-B — it powers nearby machines, fabricates new kit and lifts cargo into orbit.',
    points: [
      'The HUB is permanent and powers a 17 m radius.',
      'Starter parts are already in your pack.',
      'Every objective appears in the card at the top-left.',
    ],
    art: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="b1-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb05e" stop-opacity=".9"/><stop offset="1" stop-color="#ffb05e" stop-opacity="0"/></linearGradient>
        <radialGradient id="b1-halo"><stop offset="0" stop-color="#ffae5c" stop-opacity=".55"/><stop offset="1" stop-color="#ffae5c" stop-opacity="0"/></radialGradient>
        <linearGradient id="b1-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173247"/><stop offset="1" stop-color="#071018"/></linearGradient>
        <linearGradient id="b1-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0ebe0"/><stop offset=".55" stop-color="#d7d1c4"/><stop offset="1" stop-color="#a8a297"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <g fill="#cfe4f5" opacity=".72"><circle cx="34" cy="34" r="1.2"/><circle cx="78" cy="20" r="1"/><circle cx="118" cy="44" r="1.4"/><circle cx="286" cy="28" r="1.2"/><circle cx="322" cy="58" r="1"/><circle cx="250" cy="18" r=".9"/><circle cx="160" cy="22" r="1"/><circle cx="52" cy="72" r=".8"/></g>
      <circle cx="292" cy="48" r="15" fill="#ffd9a8" opacity=".85"/>
      <circle cx="298" cy="43" r="15" fill="#071018"/>
      <path d="M0 188 Q90 160 180 176 T360 170 V240 H0 Z" fill="url(#b1-ground)"/>
      <path d="M0 204 Q120 190 240 202 T360 196 V240 H0 Z" fill="#0c1d29" opacity=".8"/>
      <ellipse cx="180" cy="182" rx="122" ry="24" fill="url(#b1-halo)"/>
      <polygon points="173,132 187,132 202,0 158,0" fill="url(#b1-beam)"/>
      <g fill="none" stroke-linecap="round">
        <ellipse cx="180" cy="150" rx="62" ry="14" stroke="#ffb05e" stroke-opacity=".6" stroke-width="1.6" stroke-dasharray="70 22"/>
        <ellipse cx="180" cy="127" rx="44" ry="10" stroke="#65dcff" stroke-opacity=".5" stroke-width="1.4" stroke-dasharray="46 18"/>
        <ellipse cx="180" cy="164" rx="80" ry="18" stroke="#ffb05e" stroke-opacity=".22" stroke-width="1.2"/>
      </g>
      <!-- hub base -->
      <ellipse cx="180" cy="182" rx="70" ry="12" fill="#131e27" stroke="#ff8f3a" stroke-opacity=".55" stroke-width="1.2"/>
      <ellipse cx="180" cy="176" rx="54" ry="8.5" fill="#1d2a34" stroke="#d0a05a" stroke-opacity=".55" stroke-width="1"/>
      <!-- tower -->
      <polygon points="155,174 165,136 195,136 205,174" fill="url(#b1-tower)"/>
      <polygon points="180,174 195,136 205,174" fill="#9c968c" opacity=".55"/>
      <rect x="163" y="140" width="34" height="10" rx="2" fill="#65dcff" opacity=".9"/>
      <rect x="163" y="140" width="34" height="10" rx="2" fill="none" stroke="#ff8f3a" stroke-width="1.4"/>
      <path d="M168 141v8M176 141v8M184 141v8M192 141v8" stroke="#0a202c" stroke-width="1.2"/>
      <rect x="160" y="150" width="40" height="4" fill="#ff8f3a"/>
      <polygon points="165,136 180,116 195,136" fill="#f0ebe0"/>
      <polygon points="180,136 195,136 180,116" fill="#b9b3a6"/>
      <path d="M165 136 180 116 195 136" fill="none" stroke="#d0a05a" stroke-width="1.2"/>
      <rect x="171" y="122" width="18" height="8" rx="2" fill="#65dcff" opacity=".85"/>
      <line x1="180" y1="116" x2="180" y2="82" stroke="#cfd6dc" stroke-width="3" stroke-linecap="round"/>
      <circle cx="180" cy="78" r="8" fill="#ffb060" opacity=".25"/>
      <circle cx="180" cy="78" r="3.6" fill="#ffd08a"/>
      <line x1="180" y1="106" x2="191" y2="106" stroke="#cfd6dc" stroke-width="1.6"/>
      <circle cx="192" cy="106" r="1.8" fill="#ff8f3a"/>
      <!-- side pods -->
      <rect x="128" y="163" width="20" height="12" rx="3" fill="#ff8a35"/>
      <rect x="212" y="163" width="20" height="12" rx="3" fill="#28353f" stroke="#d0a05a" stroke-width="1"/>
      <rect x="215" y="166" width="14" height="5" rx="1.5" fill="#ff8f3a" opacity=".8"/>
      <!-- pioneer silhouette -->
      <g transform="translate(86 186)">
        <ellipse cx="0" cy="3" rx="13" ry="4" fill="#000" opacity=".35"/>
        <rect x="-4" y="-12" width="4.5" height="12" rx="2" fill="#26333d"/>
        <rect x="0.5" y="-12" width="4.5" height="12" rx="2" fill="#26333d"/>
        <rect x="-6" y="-28" width="13" height="17" rx="4" fill="#ff8a35"/>
        <rect x="-7" y="-31" width="15" height="5" rx="2.5" fill="#f3ede2"/>
        <circle cx="0" cy="-36" r="6" fill="#e8e3d8"/>
        <rect x="-4.5" y="-38" width="9" height="4" rx="2" fill="#65dcff"/>
        <path d="M6 -22 17 -16" stroke="#ffb05e" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <g transform="translate(38 160)">
        <rect x="0" y="0" width="36" height="13" rx="6.5" fill="#0c151c" stroke="#ff8f3a" stroke-opacity=".5"/>
        <circle cx="9" cy="6.5" r="2" fill="#7bf29a"/>
        <text x="15" y="10" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#e9f1f6" letter-spacing="1">HUB</text>
      </g>
    </svg>`,
  },
  {
    tab: 'MINE',
    kicker: 'FIRST SHIFT · HAND MINING',
    title: 'FOLLOW THE BLUE GLOW',
    copy: 'Walk up to a glowing resource node and hold MINE. A nearby blue iron node is your first target — keep the crosshair on it for faster yields.',
    points: [
      'Hold MINE, or tap the node directly, to harvest.',
      'The Pioneer Drill halves mining time and adds bonus ore.',
      'MINE snaps to a nearby node when you are standing close.',
    ],
    art: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="b2-glow"><stop offset="0" stop-color="#65dcff" stop-opacity=".55"/><stop offset="1" stop-color="#65dcff" stop-opacity="0"/></radialGradient>
        <linearGradient id="b2-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#123041"/><stop offset="1" stop-color="#071018"/></linearGradient>
        <linearGradient id="b2-ore" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9efff"/><stop offset=".5" stop-color="#3aa7d8"/><stop offset="1" stop-color="#12405b"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <path d="M0 150 Q80 126 170 142 T360 132 V240 H0 Z" fill="url(#b2-ground)"/>
      <path d="M0 178 Q120 160 230 176 T360 170 V240 H0 Z" fill="#0b1c27" opacity=".85"/>
      <g fill="#cfe4f5" opacity=".6"><circle cx="42" cy="36" r="1.1"/><circle cx="112" cy="26" r="1.3"/><circle cx="300" cy="40" r="1"/><circle cx="326" cy="72" r=".9"/></g>
      <ellipse cx="246" cy="176" rx="86" ry="28" fill="url(#b2-glow)"/>
      <!-- smaller node -->
      <g opacity=".85">
        <polygon points="302,150 322,162 314,188 290,184 286,160" fill="url(#b2-ore)" opacity=".75"/>
        <polygon points="302,150 322,162 314,188 304,170" fill="#0e3b52" opacity=".55"/>
      </g>
      <!-- big iron node -->
      <polygon points="242,108 282,146 258,190 210,184 198,142" fill="url(#b2-ore)"/>
      <polygon points="242,108 282,146 250,158 226,136" fill="#d5f6ff" opacity=".5"/>
      <polygon points="250,158 282,146 258,190 236,176" fill="#0f3448" opacity=".55"/>
      <polygon points="226,136 250,158 236,176 210,184 198,142" fill="#1b5a7c" opacity=".6"/>
      <path d="m242 108 8 32-10 14 16 36M250 158l32-12M226 136l-28 6" fill="none" stroke="#bff1ff" stroke-opacity=".45" stroke-width="1.2"/>
      <!-- aim beam + ring -->
      <line x1="148" y1="138" x2="240" y2="148" stroke="#9be8ff" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>
      <circle cx="242" cy="150" r="36" fill="none" stroke="#ffb05e" stroke-opacity=".3" stroke-width="4"/>
      <circle cx="242" cy="150" r="36" fill="none" stroke="#ffb05e" stroke-width="4" stroke-linecap="round" stroke-dasharray="150 80" transform="rotate(-90 242 150)"/>
      <circle cx="242" cy="150" r="4" fill="#ffe1b8"/>
      <path d="M242 100v10M242 190v10M192 150h10M282 150h10" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round"/>
      <!-- flying chips -->
      <g fill="#8fe6ff"><polygon points="274,120 282,114 284,124 276,128"/><polygon points="290,132 297,128 298,136 292,139" opacity=".8"/><polygon points="262,104 268,99 271,107 265,111" opacity=".7"/></g>
      <!-- pioneer with cutter -->
      <g transform="translate(96 180)">
        <ellipse cx="4" cy="6" rx="30" ry="8" fill="#000" opacity=".35"/>
        <rect x="-12" y="-30" width="12" height="30" rx="5" fill="#26333d"/>
        <rect x="0" y="-30" width="12" height="30" rx="5" fill="#26333d"/>
        <rect x="-10" y="-3" width="14" height="7" rx="3" fill="#101a21"/>
        <rect x="2" y="-3" width="14" height="7" rx="3" fill="#101a21"/>
        <rect x="-17" y="-66" width="34" height="40" rx="9" fill="#ff8a35"/>
        <rect x="-15" y="-58" width="13" height="20" rx="4" fill="#f3ede2" opacity=".9"/>
        <rect x="-21" y="-70" width="42" height="11" rx="5" fill="#f3ede2"/>
        <circle cx="0" cy="-83" r="14" fill="#e8e3d8"/>
        <rect x="-10" y="-89" width="23" height="10" rx="5" fill="#65dcff"/>
        <path d="M16 -48 46 -62" stroke="#ffb05e" stroke-width="8" stroke-linecap="round"/>
        <rect x="43" y="-69" width="22" height="11" rx="4" fill="#dfe7ec" transform="rotate(-22 54 -63)"/>
        <circle cx="66" cy="-69" r="5" fill="#65dcff"/>
      </g>
      <g transform="translate(216 38)">
        <rect width="112" height="20" rx="5" fill="#0a141b" stroke="#ffb05e" stroke-opacity=".5"/>
        <circle cx="12" cy="10" r="3" fill="#ff9a45"/>
        <text x="21" y="13.5" font-family="Inter, Arial, sans-serif" font-size="8" font-weight="700" fill="#f5f9fb" letter-spacing="1.1">IRON ORE · HOLD MINE</text>
      </g>
    </svg>`,
  },
  {
    tab: 'CRAFT',
    kicker: 'WORKSHOP · THE HUB FABRICATOR',
    title: 'TAP THE HUB TO CRAFT',
    copy: 'Gather ore, then tap the HUB to open its Fabricator. Fabricate tool kits in order to unlock Miners, Smelters, Conveyors and more.',
    points: [
      'Each kit unlocks one building family for BUILD mode.',
      'Mining stays useful all game — kits stay HUB-first.',
      'Craft rewards and objective progress advance automatically.',
    ],
    art: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="b3-hub" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0ebe0"/><stop offset="1" stop-color="#aaa498"/></linearGradient>
        <linearGradient id="b3-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2832"/><stop offset="1" stop-color="#0d161d"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <g fill="#cfe4f5" opacity=".5"><circle cx="30" cy="30" r="1"/><circle cx="300" cy="20" r="1.2"/><circle cx="330" cy="70" r=".9"/></g>
      <ellipse cx="74" cy="200" rx="62" ry="18" fill="#ff9a45" opacity=".14"/>
      <!-- mini hub -->
      <g transform="translate(74 100)">
        <ellipse cx="0" cy="88" rx="56" ry="12" fill="#121d26" stroke="#ff8f3a" stroke-opacity=".5"/>
        <polygon points="-26,82 -18,26 18,26 26,82" fill="url(#b3-hub)"/>
        <polygon points="0,82 18,26 26,82" fill="#989287" opacity=".5"/>
        <rect x="-20" y="32" width="40" height="12" rx="2" fill="#65dcff" opacity=".9"/>
        <path d="M-12 33v10M0 33v10M12 33v10" stroke="#0a202c" stroke-width="1.4"/>
        <rect x="-25" y="48" width="50" height="5" fill="#ff8f3a"/>
        <polygon points="-18,26 0,2 18,26" fill="#f0ebe0"/>
        <polygon points="0,26 18,26 0,2" fill="#b9b3a6"/>
        <line x1="0" y1="2" x2="0" y2="-34" stroke="#cfd6dc" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="0" cy="-38" r="9" fill="#ffb060" opacity=".25"/>
        <circle cx="0" cy="-38" r="4" fill="#ffd08a"/>
        <polygon points="-44,66 -30,68 -30,82 -44,80" fill="#ff8a35"/>
        <rect x="30" y="58" width="22" height="24" rx="4" fill="#26343f" stroke="#d0a05a"/>
        <rect x="34" y="63" width="14" height="6" rx="2" fill="#65dcff"/>
        <g stroke="#ffb05e" stroke-width="1.6" fill="none" opacity=".8">
          <path d="M32 118l6 6-6 6M46 118l6 6-6 6"/>
        </g>
      </g>
      <!-- fabricator cards -->
      <g transform="translate(142 22)">
        <rect width="198" height="58" rx="6" fill="url(#b3-card)" stroke="#ffb05e" stroke-opacity=".75"/>
        <rect x="10" y="11" width="36" height="36" rx="6" fill="#ff8a35" opacity=".18" stroke="#ffb05e" stroke-opacity=".45"/>
        <path d="M31 21c4 1 7 3.5 8.5 7.5l-4.5 2a8 8 0 0 0-5-5l1-4.5ZM29.5 28l4.5 2-11.5 18-6.5-4 11.5-18 2 2Z" fill="#ffb05e"/>
        <text x="56" y="21" font-family="Inter, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" letter-spacing=".8">PIONEER DRILL</text>
        <text x="56" y="35" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="500" fill="#9fb0bd">Doubles mining speed · bonus ore</text>
        <g transform="translate(56 40)">
          <rect width="42" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
          <circle cx="9" cy="6.5" r="3.5" fill="#71869b"/>
          <text x="15" y="9.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×2</text>
        </g>
        <rect x="130" y="16" width="58" height="26" rx="4" fill="#ff8a35"/>
        <text x="159" y="32" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="800" fill="#220d02" letter-spacing=".7">FABRICATE</text>
      </g>
      <g transform="translate(142 88)">
        <rect width="198" height="58" rx="6" fill="url(#b3-card)" stroke="#7bf29a" stroke-opacity=".45"/>
        <rect x="10" y="11" width="36" height="36" rx="6" fill="#7bf29a" opacity=".12" stroke="#7bf29a" stroke-opacity=".35"/>
        <path d="M20 38h16M23 38V25l5-4 5 4v13M26 28h4M27 32l-2 2 2 2 2-2-2-2Z" fill="none" stroke="#7bf29a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="56" y="21" font-family="Inter, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" letter-spacing=".8">MINER RIG</text>
        <text x="56" y="35" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="500" fill="#9fb0bd">Unlocks the MINER building</text>
        <rect x="56" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="64" cy="46.5" r="3.5" fill="#71869b"/><text x="70" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×4</text>
        <rect x="102" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="110" cy="46.5" r="3.5" fill="#b3b0a4"/><text x="116" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×2</text>
        <rect x="146" y="26" width="42" height="22" rx="4" fill="#15212a" stroke="#7bf29a" stroke-opacity=".5"/>
        <path d="m160 37 4 4 7-8" fill="none" stroke="#7bf29a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g transform="translate(142 154)">
        <rect width="198" height="58" rx="6" fill="url(#b3-card)" stroke="#ffffff" stroke-opacity=".12"/>
        <rect x="10" y="11" width="36" height="36" rx="6" fill="#65dcff" opacity=".1" stroke="#65dcff" stroke-opacity=".32"/>
        <path d="M20 40h16M22 40V26l6-4 6 4v14M25 31h6M22 36h16" fill="none" stroke="#65dcff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="56" y="21" font-family="Inter, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#ffffff" letter-spacing=".8">SMELTER KIT</text>
        <text x="56" y="35" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="500" fill="#9fb0bd">Unlocks the SMELTER building</text>
        <rect x="56" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="64" cy="46.5" r="3.5" fill="#71869b"/><text x="70" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×2</text>
        <rect x="102" y="40" width="40" height="13" rx="3" fill="#071018" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="110" cy="46.5" r="3.5" fill="#b3b0a4"/><text x="116" y="49.5" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee">×4</text>
        <rect x="146" y="26" width="42" height="22" rx="4" fill="#15212a" stroke="#ffffff" stroke-opacity=".14"/>
        <text x="167" y="40" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="7" font-weight="700" fill="#9fb0bd" letter-spacing=".5">NEED PARTS</text>
      </g>
    </svg>`,
  },
  {
    tab: 'AUTOMATE',
    kicker: 'FACTORY FLOOR · AUTOMATION',
    title: 'BUILD THE LINE. SHIP TO ORBIT.',
    copy: 'Spend crafted parts in BUILD mode. Set machines down, choose BELT and tap source → destination, then feed the line to ship Smart Plating into orbit.',
    points: [
      'Tap BUILD, pick a tool, steer the ghost and tap PLACE.',
      'Drag the world to orbit, use the stick to pan.',
      'POWER POLES extend the 17 m HUB grid by 13 m each.',
      'Win: deliver 2 Smart Plating to the HUB.',
    ],
    art: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="b4-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a34"/><stop offset="1" stop-color="#0b141b"/></linearGradient>
        <linearGradient id="b4-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#65dcff" stop-opacity=".85"/><stop offset="1" stop-color="#65dcff" stop-opacity="0"/></linearGradient>
        <linearGradient id="b4-belt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a35"/><stop offset="1" stop-color="#65dcff"/></linearGradient>
      </defs>
      <rect width="360" height="240" fill="#071018"/>
      <g fill="#cfe4f5" opacity=".55"><circle cx="26" cy="24" r="1"/><circle cx="96" cy="16" r="1.2"/><circle cx="176" cy="22" r="1"/><circle cx="232" cy="14" r=".9"/></g>
      <!-- orbit ring + cargo -->
      <g transform="translate(304 46)" fill="none">
        <ellipse cx="0" cy="0" rx="34" ry="11" stroke="#65dcff" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="40 14"/>
        <ellipse cx="0" cy="0" rx="20" ry="6" stroke="#ffb05e" stroke-opacity=".5" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="9" fill="url(#b4-beam)" stroke="none"/>
        <polygon points="0,-12 5,-2 0,8 -5,-2" fill="#ff8a35"/>
      </g>
      <line x1="304" y1="56" x2="304" y2="104" stroke="#65dcff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 4"/>
      <!-- machine cards -->
      <g font-family="Inter, Arial, sans-serif">
        <g transform="translate(14 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#ffb05e" stroke-opacity=".65"/>
          <path d="M20 40h12V26l4-3v17M26 23v3M38 40V28M32 40h12" stroke="#ffb05e" stroke-width="2" stroke-linecap="round" fill="none" transform="translate(4 -2)"/>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">MINER</text>
        </g>
        <g transform="translate(100 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#ffb05e" stroke-opacity=".65"/>
          <path d="M28 40h20V23l-5-3h-10l-5 3v17ZM33 40V29h10v11M42 29h-3v4h3" stroke="#ffb05e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">SMELTER</text>
        </g>
        <g transform="translate(186 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#ffb05e" stroke-opacity=".65"/>
          <path d="M24 22h24v7H24zM28 29v7h16v-7M26 40h20M32 36h8" stroke="#ffb05e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">CONSTRUCTOR</text>
        </g>
        <g transform="translate(272 112)">
          <rect width="76" height="50" rx="5" fill="url(#b4-card)" stroke="#65dcff" stroke-opacity=".8"/>
          <g stroke="#65dcff" stroke-width="2" fill="none" stroke-linecap="round">
            <circle cx="38" cy="23" r="4"/><path d="M38 27v7M38 30l-6 4M38 30l6 4M29 36l2 2M47 36l-2 2"/>
          </g>
          <text x="38" y="45" text-anchor="middle" font-size="7" font-weight="800" fill="#f2f6f9" letter-spacing=".7">ASSEMBLER</text>
        </g>
      </g>
      <!-- conveyor path with moving parts -->
      <path d="M52 168h224q12 0 20-10l8-10" fill="none" stroke="#0d1720" stroke-width="12" stroke-linecap="round"/>
      <path d="M52 168h224q12 0 20-10l8-10" fill="none" stroke="url(#b4-belt)" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 6"/>
      <g fill="#ffd08a">
        <rect x="66" y="161" width="9" height="9" rx="2"/><rect x="148" y="161" width="9" height="9" rx="2"/>
        <rect x="234" y="161" width="9" height="9" rx="2" fill="#65dcff"/>
        <polygon points="304,140 310,132 316,140 310,148" fill="#65dcff"/>
      </g>
      <g transform="translate(18 184)">
        <rect width="92" height="20" rx="5" fill="#0a141b" stroke="#ffffff" stroke-opacity=".12"/>
        <circle cx="11" cy="10" r="3" fill="#ff9a45"/><circle cx="21" cy="10" r="3" fill="#65dcff" opacity=".7"/>
        <text x="30" y="13.2" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#dfe8ee" letter-spacing=".8">CONVEYOR BELT</text>
      </g>
      <g transform="translate(222 184)">
        <rect width="124" height="20" rx="5" fill="#0a141b" stroke="#65dcff" stroke-opacity=".45"/>
        <circle cx="11" cy="10" r="3" fill="#65dcff"/>
        <text x="20" y="13.2" font-family="Inter, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#e9f6fc" letter-spacing=".8">SMART PLATING → ORBIT</text>
      </g>
      <!-- hub mini at top-right destination -->
      <g transform="translate(304 104)">
        <polygon points="-12,0 -8,-30 8,-30 12,0" fill="#d7d1c4"/>
        <polygon points="0,0 8,-30 12,0" fill="#a8a297"/>
        <rect x="-9" y="-25" width="18" height="6" rx="1.5" fill="#65dcff"/>
        <polygon points="-8,-30 0,-42 8,-30" fill="#f0ebe0"/>
        <line x1="0" y1="-42" x2="0" y2="-52" stroke="#cfd6dc" stroke-width="2"/>
        <circle cx="0" cy="-53" r="2.6" fill="#ffd08a"/>
      </g>
    </svg>`,
  },
];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const TOOL_ICONS = {
  miner: `<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>`,
  smelter: `<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>`,
  constructor: `<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>`,
  assembler: `<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>`,
  storage: `<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>`,
  pole: `<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>`,
  conveyor: `<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>`,
  demolish: `<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>`,
};

const ITEM_SHAPES = {
  ore: `<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`,
  limestone: `<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>`,
  coal: `<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>`,
  ingot: `<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>`,
  plate: `<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>`,
  rod: `<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>`,
  screw: `<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>`,
  wire: `<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>`,
  block: `<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>`,
  reinforced: `<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>`,
  rotor: `<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>`,
  smart: `<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>`,
  frame: `<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>`,
};
const ITEM_SHAPE = {
  iron_ore: 'ore', copper_ore: 'ore', limestone: 'limestone', coal: 'coal',
  iron_ingot: 'ingot', copper_ingot: 'ingot', concrete: 'block', iron_plate: 'plate', iron_rod: 'rod',
  screw: 'screw', wire: 'wire', reinforced_plate: 'reinforced', rotor: 'rotor', smart_plating: 'smart', modular_frame: 'frame',
};
const FAB_ICONS = {
  drill: `<path d="M14.5 4.2c2.3.5 4.1 2.1 4.9 4.3l-2.4 1.1a4.6 4.6 0 0 0-3-3l.5-2.4Z"/><path d="m13.6 7.8 2.6 1.1-6.9 10.8-3.7-2.1L12.5 7l1.1.8Z"/><path d="m5.6 17.6 3.7 2.1M17 8.5l2.2-.5"/>`,
  miner_rig: TOOL_ICONS.miner,
  smelter_kit: TOOL_ICONS.smelter,
  belt_kit: TOOL_ICONS.conveyor,
  constructor_kit: TOOL_ICONS.constructor,
  power_kit: TOOL_ICONS.pole,
  assembler_kit: TOOL_ICONS.assembler,
};
export function itemIcon(item) {
  const col = ITEMS[item]?.color || '#aaa';
  return `<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${col}">${ITEM_SHAPES[ITEM_SHAPE[item] || 'ore']}</svg>`;
}
function costChips(cost) {
  return Object.entries(cost).map(([k, v]) => `<span class="cost-chip" title="${v} ${ITEMS[k].name}"><i class="cost-dot" style="--c:${ITEMS[k].color}"></i>${v}</span>`).join('');
}

const STATUS_INFO = {
  working: ['PROCESSING', 'working'],
  no_power: ['NO POWER', 'warn'],
  low_power: ['GRID OVERLOAD', 'warn'],
  no_input: ['WAITING FOR INPUT', ''],
  wrong_input: ['WRONG INGREDIENT', 'warn'],
  output_full: ['OUTPUT FULL', 'warn'],
  blocked: ['STALLED', 'warn'],
  idle: ['IDLE', ''],
  storage: ['BUFFERING', 'powered'],
  online: ['GRID ONLINE', 'powered'],
  hub: ['ORBITAL LINK ONLINE', 'powered'],
  no_recipe: ['NO RECIPE', 'warn'],
};
const STATUS_SHORT = {
  no_power: 'NO POWER', low_power: 'OVERLOAD', no_input: 'NO INPUT', wrong_input: 'WRONG ITEM',
  output_full: 'OUTPUT FULL', blocked: 'STALLED', working: '', idle: '', storage: '', online: '',
};
const LABEL_HEIGHT = { miner: 3.5, smelter: 4.95, constructor: 3.7, assembler: 4.2, storage: 3.35, pole: 6.45 };

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function pct(v) { return `${Math.round(clamp(v, 0, 1) * 100)}%`; }
function sumMap(map) { let t = 0; for (const k in map) t += map[k] || 0; return t; }
const NODE_COLOR = { iron_ore: '#7fdcff', copper_ore: '#ffa24d', limestone: '#ffe6a6', coal: '#ff8a3a' };
const WARN_SET = new Set(['no_power', 'low_power', 'wrong_input', 'output_full', 'blocked']);

/* ------------------------------------------------------------------ */
/*  UI class                                                           */
/* ------------------------------------------------------------------ */
export class UI {
  constructor({ game, audio }) {
    this.game = game;
    this.audio = audio;
    this.started = false;
    this.joy = { x: 0, y: 0, active: false, pointerId: null, cx: 0, cy: 0, r: 40 };
    this.sheet = null;
    this.victoryOpen = false;
    this.briefingOpen = false;
    this.briefingIndex = 0;
    this.deckIndex = 0;
    this.deckTimer = null;
    this._hadSave = false;
    this._arrivalTimer = null;
    this.resetArmed = false;
    this.resetTimer = null;
    this.buildUi = $('#build-ui');
    this.toolDock = $('#tool-dock');
    this.recipeRow = $('#recipe-row');
    this.inspector = $('#inspector');
    this.inspBody = $('#insp-body');
    this.inspActions = $('#insp-actions');
    this.strip = $('#resource-strip');
    this.toasts = $('#toasts');
    this.labelLayer = $('#world-labels');
    this.selectedDevice = null;
    this.labelEls = new Map();
    this._ghostSig = '';
    this._recipeKey = '';
    this._bannerKey = '';
    this._inspSig = '';
    this._objKey = '';
    this._powerKey = '';
    this._worldText = new Map();
    this._stripPrev = {};
    this._bumpTimers = new Map();
    this._v = new THREE.Vector3();
    this._inspSig = '';
    this._inspFlows = null;
    this.onQualityChange = null;
    this.quality = 'high';
    this._mineHudKey = '';
    this._mineHudPct = -1;
    this._minePulseTimer = null;
  }

  init() {
    this.game.ui = this;
    this.buildStrip();
    this.buildToolDock();
    this.bind();
    this.refreshHud(true);
    this.syncBuildUi();
    this.updateWorldLabels();
    try {
      if (this.game.hasSave()) {
        this._hadSave = true;
        const note = $('#start-foot');
        note.textContent = 'SAVE DETECTED · CONTINUING YOUR FACTORY';
        note.classList.add('saved');
      }
    } catch (e) { /* noop */ }
    this.setupDeck();
    window.addEventListener('resize', () => this.onResize());
    this.onResize();
  }

  /* ------------------------------------------------------------------ */
  /*  Field briefing deck + tutorial modal                               */
  /* ------------------------------------------------------------------ */
  setupDeck() {
    const dots = $('#deck-dots');
    if (!dots) return;
    dots.innerHTML = BRIEFING_SLIDES.map((s, i) =>
      `<button class="deck-dot" type="button" role="tab" data-deck-slide="${i}" aria-label="${s.tab}"><span>${String(i + 1).padStart(2, '0')}</span>${s.tab}</button>`
    ).join('');
    dots.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-deck-slide]'); if (!btn) return;
      this.audio.unlock(); this.audio.play('click');
      this.setDeckSlide(Number(btn.dataset.deckSlide), true);
    });
    this.setDeckSlide(0);
    clearInterval(this.deckTimer);
    this.deckTimer = window.setInterval(() => {
      if (this.started || this.briefingOpen) return;
      this.setDeckSlide((this.deckIndex + 1) % BRIEFING_SLIDES.length);
    }, 5200);
  }

  setDeckSlide(index, manual = false) {
    const n = BRIEFING_SLIDES.length;
    this.deckIndex = ((index % n) + n) % n;
    if (manual) {
      // Give the reader a full cycle after touching a slide manually.
      clearInterval(this.deckTimer);
      this.deckTimer = window.setInterval(() => {
        if (this.started || this.briefingOpen) return;
        this.setDeckSlide((this.deckIndex + 1) % n);
      }, 6200);
    }
    const s = BRIEFING_SLIDES[this.deckIndex];
    const art = $('#deck-art'); if (art) art.innerHTML = s.art;
    const kicker = $('#deck-kicker');
    if (kicker) kicker.textContent = `FIELD BRIEFING · ${String(this.deckIndex + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    const title = $('#deck-title'); if (title) title.textContent = s.title;
    const copy = $('#deck-copy'); if (copy) copy.textContent = s.copy;
    const dots = $('#deck-dots');
    if (dots) dots.querySelectorAll('[data-deck-slide]').forEach((b, i) => {
      const on = i === this.deckIndex;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  openBriefing(index = 0) {
    if (this.started) {
      this.closeVictory(true);
      if (this.sheet) this.closeSheet();
    }
    this.briefingOpen = true;
    this.briefingIndex = Math.max(0, Math.min(BRIEFING_SLIDES.length - 1, index));
    this.audio.unlock();
    this.audio.play('open');
    this.renderBriefing();
    const modal = $('#briefing-modal');
    if (modal) { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); }
    document.exitPointerLock?.();
  }

  closeBriefing() {
    if (!this.briefingOpen) return;
    this.briefingOpen = false;
    const modal = $('#briefing-modal');
    if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
    this.audio.play('close');
  }

  renderBriefing() {
    const n = BRIEFING_SLIDES.length;
    const i = this.briefingIndex;
    const s = BRIEFING_SLIDES[i];
    const art = $('#briefing-art'); if (art) art.innerHTML = s.art;
    const kicker = $('#briefing-kicker'); if (kicker) kicker.textContent = `${s.kicker} · ${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    const title = $('#briefing-title'); if (title) title.textContent = s.title;
    const copy = $('#briefing-copy'); if (copy) copy.textContent = s.copy;
    const pts = $('#briefing-points');
    if (pts) pts.innerHTML = s.points.map(p => `<div class="briefing-point"><i></i><span>${p}</span></div>`).join('');
    const dots = $('#briefing-dots');
    if (dots) {
      dots.innerHTML = BRIEFING_SLIDES.map((sl, di) =>
        `<button class="briefing-dot ${di === i ? 'active' : ''}" type="button" data-briefing-dot="${di}" aria-label="${sl.tab}"></button>`
      ).join('');
    }
    const prev = $('#briefing-prev'), next = $('#briefing-next');
    if (prev) prev.disabled = i === 0;
    if (next) next.textContent = i === n - 1 ? 'BEGIN SHIFT' : 'NEXT';
  }

  stepBriefing(dir) {
    const n = BRIEFING_SLIDES.length;
    if (dir > 0 && this.briefingIndex >= n - 1) { this.closeBriefing(); return; }
    this.briefingIndex = Math.max(0, Math.min(n - 1, this.briefingIndex + dir));
    this.audio.play('click');
    this.renderBriefing();
  }

  playArrival() {
    const el = $('#arrival');
    if (!el) return;
    clearTimeout(this._arrivalTimer);
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    this._arrivalTimer = window.setTimeout(() => el.classList.remove('show'), 3600);
  }

  onResize() {
    const el = $('#joystick');
    this.joy.r = Math.max(32, (el?.clientWidth || 112) * 0.35);
  }

  /* ------------------------------------------------------------------ */
  /*  Static bindings                                                    */
  /* ------------------------------------------------------------------ */
  bind() {
    $('#start-btn').addEventListener('click', () => this.startGame());
    $('#build-btn').addEventListener('click', () => {
      this.audio.unlock();
      this.game.enterBuild();
    });
    $('#jump-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.jumpPlayer();
    });
    // Hold MINE on touch or mouse; quick taps still finish one ore via auto-mine.
    const mineBtn = $('#mine-btn');
    const mineDown = (e) => {
      if (!this.started || this.isBlocked()) return;
      this.audio.unlock();
      e.preventDefault();
      try { mineBtn.setPointerCapture?.(e.pointerId); } catch (err) { /* noop */ }
      mineBtn.classList.add('active');
      this.game.beginMiningHold();
    };
    const mineUp = (e) => {
      mineBtn.classList.remove('active');
      this.game.endMiningHold();
      if (e && e.pointerId != null) { try { mineBtn.releasePointerCapture?.(e.pointerId); } catch (err) { /* noop */ } }
    };
    mineBtn.addEventListener('pointerdown', mineDown);
    mineBtn.addEventListener('pointerup', mineUp);
    mineBtn.addEventListener('pointercancel', mineUp);
    mineBtn.addEventListener('lostpointercapture', () => mineUp());
    mineBtn.addEventListener('contextmenu', (e) => e.preventDefault());
    $('#place-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.placeGhost();
    });
    $('#rotate-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.rotateGhost();
    });
    $('#build-exit-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.enterExplore();
    });
    $('#inventory-btn').addEventListener('click', () => { this.audio.unlock(); this.audio.play('click'); this.openSheet('inventory'); });
    $('#menu-btn').addEventListener('click', () => { this.audio.unlock(); this.audio.play('click'); this.openSheet('menu'); });

    // joystick
    const joyEl = $('#joystick'), knob = $('#joy-knob');
    const joyMove = (e) => {
      if (e.pointerId !== this.joy.pointerId) return;
      let dx = e.clientX - this.joy.cx, dy = e.clientY - this.joy.cy;
      const len = Math.hypot(dx, dy);
      if (len > this.joy.r) { dx = dx / len * this.joy.r; dy = dy / len * this.joy.r; }
      knob.style.transition = 'none';
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joy.x = dx / this.joy.r;
      this.joy.y = -dy / this.joy.r;
      e.preventDefault();
    };
    const joyEnd = (e) => {
      if (e.pointerId !== this.joy.pointerId) return;
      this.joy.pointerId = null; this.joy.x = 0; this.joy.y = 0; this.joy.active = false;
      joyEl.classList.remove('active');
      knob.style.transition = 'transform .14s cubic-bezier(.2,.8,.2,1)';
      knob.style.transform = 'translate(0px, 0px)';
    };
    joyEl.addEventListener('pointerdown', (e) => {
      if (!this.started || this.isBlocked()) return;
      if (this.joy.pointerId !== null) return;
      const rect = joyEl.getBoundingClientRect();
      this.joy.pointerId = e.pointerId;
      this.joy.cx = rect.left + rect.width / 2; this.joy.cy = rect.top + rect.height / 2;
      this.joy.r = Math.max(30, rect.width * 0.35);
      this.joy.active = true;
      joyEl.classList.add('active');
      try { joyEl.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      this.audio.unlock();
      joyMove(e);
      e.preventDefault();
    });
    joyEl.addEventListener('pointermove', joyMove);
    joyEl.addEventListener('pointerup', joyEnd);
    joyEl.addEventListener('pointercancel', joyEnd);
    joyEl.addEventListener('lostpointercapture', (e) => { if (e.pointerId === this.joy.pointerId) joyEnd(e); });

    // tool dock
    this.toolDock.addEventListener('click', (e) => {
      const card = e.target.closest('.tool-card'); if (!card) return;
      this.audio.unlock(); this.audio.play('click');
      this.game.selectTool(card.dataset.tool);
    });
    // recipe row (build bar)
    this.recipeRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-build-recipe]'); if (!btn) return;
      this.audio.unlock();
      this.game.setBuildRecipe(btn.dataset.type, btn.dataset.buildRecipe);
    });

    // inspector delegated
    this.inspector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]'); if (!btn) return;
      const dev = this.selectedDevice; const action = btn.dataset.action;
      this.audio.unlock();
      if (action === 'close') { this.game.closeInspector(); return; }
      if (!dev) return;
      if (action === 'link') { this.audio.play('click'); this.game.beginLinkFrom(dev); }
      else if (action === 'demolish') { this.game.demolishDevice(dev); }
      else if (action === 'craft') { this.audio.play('click'); this.game.craftTool(btn.dataset.craft); this.refreshInspector(true); }
      else if (action === 'recipe') { this.game.setRecipe(dev, btn.dataset.recipe); this.refreshInspector(true); }
      else if (action === 'feed') {
        const amount = Number(btn.dataset.amount) || 1;
        this.game.feedMachine(dev, btn.dataset.item, amount);
        this.refreshInspector(true);
      }
    });

    // sheets
    document.querySelectorAll('.sheet-close').forEach(btn => btn.addEventListener('click', () => {
      this.audio.play('click'); this.closeSheet();
    }));
    for (const id of ['inventory-modal', 'menu-modal']) {
      const el = $('#' + id);
      el.addEventListener('pointerdown', (e) => { if (e.target === el) this.closeSheet(); });
    }
    $('#menu-resume').addEventListener('click', () => { this.audio.play('click'); this.closeSheet(); });
    $('#menu-save').addEventListener('click', () => {
      this.game.save(); this.audio.play('objective');
      const note = $('#menu-save-note'); note.textContent = 'SAVED ✓';
      window.setTimeout(() => { note.textContent = 'AUTOSAVE ON'; }, 1500);
    });
    $('#menu-sound').addEventListener('click', () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      $('#menu-sound-state').textContent = muted ? 'OFF' : 'ON';
      if (!muted) this.audio.play('click');
    });
    const qualityRow = $('#quality-row');
    qualityRow?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quality]'); if (!btn) return;
      this.audio.unlock(); this.audio.play('click');
      this.onQualityChange?.(btn.dataset.quality);
    });
    $('#menu-reset').addEventListener('click', () => {
      if (!this.resetArmed) {
        this.resetArmed = true;
        $('#menu-reset').classList.add('armed');
        $('#menu-reset-note').textContent = 'TAP AGAIN TO WIPE';
        this.audio.play('warn') || this.audio.play('error');
        clearTimeout(this.resetTimer);
        this.resetTimer = window.setTimeout(() => {
          this.resetArmed = false; $('#menu-reset').classList.remove('armed'); $('#menu-reset-note').textContent = 'TAP TWICE';
        }, 4000);
        return;
      }
      clearTimeout(this.resetTimer);
      this.game.resetGame();
    });

    // victory
    $('#victory-continue').addEventListener('click', () => { this.audio.play('click'); this.closeVictory(); });

    // field briefing (start deck + full modal)
    $('#start-briefing-btn')?.addEventListener('click', () => {
      clearInterval(this.deckTimer);
      this.openBriefing(this.deckIndex);
    });
    $('#menu-briefing')?.addEventListener('click', () => {
      this.audio.play('click');
      this.openBriefing(0);
    });
    $('#briefing-close')?.addEventListener('click', () => { this.closeBriefing(); });
    $('#briefing-prev')?.addEventListener('click', () => { if (this.briefingIndex > 0) this.stepBriefing(-1); });
    $('#briefing-next')?.addEventListener('click', () => { this.stepBriefing(1); });
    $('#briefing-dots')?.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-briefing-dot]'); if (!dot) return;
      this.briefingIndex = Number(dot.dataset.briefingDot) || 0;
      this.audio.play('click');
      this.renderBriefing();
    });
    $('#briefing-modal')?.addEventListener('pointerdown', (e) => {
      if (e.target === e.currentTarget) this.closeBriefing();
    });
    window.addEventListener('keydown', (e) => {
      if (!this.briefingOpen) return;
      if (e.code === 'ArrowRight') { e.preventDefault(); this.stepBriefing(1); }
      else if (e.code === 'ArrowLeft') { e.preventDefault(); if (this.briefingIndex > 0) this.stepBriefing(-1); }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Start / mode                                                      */
  /* ------------------------------------------------------------------ */
  startGame() {
    if (this.started) return;
    this.audio.unlock();
    this.audio.play('open');
    const freshRun = !this._hadSave && this.game.state.buildings.length === 0 && Object.keys(this.game.state.crafted || {}).length === 0;
    clearInterval(this.deckTimer);
    this.deckTimer = null;
    this.started = true;
    this._mineHudKey = '';
    this._mineHudPct = -1;
    const app = $('#app');
    app.classList.add('started');
    const ss = $('#start-screen');
    ss.classList.add('leaving');
    window.setTimeout(() => { ss.style.display = 'none'; }, 560);
    this.game.start();
    this.audio.startAmbient?.();
    this.onModeChange('explore');
    this.refreshHud(true);
    this.syncBuildUi();
    this.updateWorldLabels();
    try { document.activeElement?.blur?.(); } catch (e) { /* noop */ }
    if (freshRun) window.setTimeout(() => { if (this.game.started) this.playArrival(); }, 120);
    window.setTimeout(() => {
      if (!this.game.started) return;
      if (this.game.state.buildings.length === 0) {
        this.toast('WELCOME, PIONEER', 'Follow the blue glow. Hold MINE at an iron node, then tap the HUB to fabricate tools.', 'info', 5400);
      } else {
        this.toast('WELCOME BACK, PIONEER', 'Your factory is running. Tap BUILD to expand it — or open FIELD BRIEFING in the menu.', 'info', 3600);
      }
    }, 750);
  }

  onModeChange(mode) {
    const app = $('#app');
    app.classList.toggle('build-mode', mode === 'build');
    app.classList.toggle('explore-mode', mode !== 'build');
    $('#joy-label').textContent = mode === 'build' ? 'PAN' : 'MOVE';
    $('#hint-bar').textContent = mode === 'build'
      ? 'STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT'
      : 'WASD MOVE · DRAG TO LOOK · SPACE JUMP · B BUILD';
    if (this.joy.active) { this.joy.x = 0; this.joy.y = 0; this.joy.active = false; this.joy.pointerId = null; $('#joystick').classList.remove('active'); $('#joy-knob').style.transform = 'translate(0px,0px)'; }
    this._ghostSig = '';
    this._bannerKey = '';
    this.syncBuildUi();
  }

  /* ------------------------------------------------------------------ */
  /*  Sheets / overlays                                                  */
  /* ------------------------------------------------------------------ */
  isBlocked() { return this.sheet !== null || this.victoryOpen || this.briefingOpen; }

  openSheet(name) {
    if (this.briefingOpen) this.closeBriefing();
    this.closeVictory(true);
    this.sheet = name;
    const modal = $('#' + name + '-modal');
    if (!modal) return;
    $('#app').classList.add('sheet-open');
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    if (name === 'inventory') this.renderInventory();
    if (name === 'menu') {
      $('#menu-sound-state').textContent = this.audio.muted ? 'OFF' : 'ON';
      this.resetArmed = false; $('#menu-reset').classList.remove('armed'); $('#menu-reset-note').textContent = 'TAP TWICE';
      $('#menu-save-note').textContent = 'AUTOSAVE ON';
    }
    document.exitPointerLock?.();
  }

  closeSheet() {
    if (!this.sheet) return;
    const modal = $('#' + this.sheet + '-modal');
    if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
    this.sheet = null;
    $('#app').classList.remove('sheet-open');
    clearTimeout(this.resetTimer); this.resetArmed = false;
  }

  handleEscape() {
    if (this.briefingOpen) { this.closeBriefing(); return true; }
    if (this.victoryOpen) { this.closeVictory(); return true; }
    if (this.sheet) { this.closeSheet(); return true; }
    if (this.game.inspected) { this.game.closeInspector(); return true; }
    return false;
  }

  showVictory(stats) {
    this.closeSheet();
    this.victoryOpen = true;
    $('#victory-stats').innerHTML = `
      <div class="victory-stat"><b>${stats.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${stats.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${stats.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${stats.smart}</b><span>Smart Plating</span></div>`;
    const vm = $('#victory-modal');
    vm.classList.add('open'); vm.setAttribute('aria-hidden', 'false');
    $('#app').classList.add('modal-open');
    this.audio.play('delivery');
    window.setTimeout(() => { try { $('#victory-continue').focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 80);
  }

  closeVictory(silent = false) {
    if (!this.victoryOpen) return;
    this.victoryOpen = false;
    const vm = $('#victory-modal'); vm.classList.remove('open'); vm.setAttribute('aria-hidden', 'true');
    $('#app').classList.remove('modal-open');
    if (!silent) { /* keep playing */ }
  }

  celebrate() {
    const app = $('#app');
    app.classList.remove('celebrate'); void app.offsetWidth; app.classList.add('celebrate');
    window.setTimeout(() => app.classList.remove('celebrate'), 2400);
    this.spawnSparks(34);
  }

  spawnSparks(count = 24) {
    const colors = ['#ffb05e', '#ff7a1a', '#65dcff', '#7bf29a', '#fff2d6', '#ffc857'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('i');
      s.className = 'fx-spark';
      const x = 50 + (Math.random() - 0.5) * 46;
      s.style.setProperty('--x', `${x}vw`);
      s.style.setProperty('--y', `${4 + Math.random() * 16}vh`);
      s.style.setProperty('--dx', `${(Math.random() - 0.5) * 180}px`);
      s.style.setProperty('--dy', `${180 + Math.random() * 380}px`);
      s.style.setProperty('--d', `${1.5 + Math.random() * 1.4}s`);
      s.style.setProperty('--c', colors[i % colors.length]);
      s.style.animationDelay = `${Math.random() * 0.4}s`;
      app.appendChild(s);
      window.setTimeout(() => s.remove(), 3400);
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Toasts                                                             */
  /* ------------------------------------------------------------------ */
  toast(title, text = '', type = 'info', duration = 2600) {
    if (!this.toasts) return;
    while (this.toasts.children.length >= 4) this.toasts.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>`;
    el.querySelector('.toast-title').textContent = title;
    const textEl = el.querySelector('.toast-text');
    if (text) textEl.textContent = text; else textEl.remove();
    this.toasts.appendChild(el);
    window.setTimeout(() => { el.classList.add('out'); window.setTimeout(() => el.remove(), 320); }, duration);
  }

  /* ------------------------------------------------------------------ */
  /*  Inventory                                                          */
  /* ------------------------------------------------------------------ */
  renderInventory() {
    const g = this.game, s = g.state;
    const grid = $('#inv-grid');
    grid.innerHTML = Object.keys(ITEMS).map(item => {
      const count = g.count(item);
      return `<div class="inv-item ${count === 0 ? 'zero' : ''}" title="${ITEMS[item].desc}">
        ${itemIcon(item)}
        <div><b>${ITEMS[item].name}</b><small>${ITEMS[item].desc}</small></div>
        <strong>${count}</strong>
      </div>`;
    }).join('');
    const produced = Object.values(s.stats.produced).reduce((a, b) => a + b, 0);
    const delivered = Object.values(s.hubDelivered).reduce((a, b) => a + b, 0);
    const draw = g.power?.draw || 0, cap = g.power?.capacity || 120;
    $('#inv-stats').innerHTML = `
      <div class="stat-box"><b>${s.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${s.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${draw}<small style="font-size:13px;color:var(--muted)"> / ${cap} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${produced}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${delivered}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${s.stats.link || s.stats.links || 0}</b><span>Conveyors installed</span></div>`;
    const hub = $('#inv-hub');
    const entries = Object.entries(s.hubDelivered).filter(([, v]) => v > 0);
    hub.innerHTML = entries.length
      ? entries.map(([k, v]) => `<span class="res-chip" style="--c:${ITEMS[k].color}">${itemIcon(k)}${ITEMS[k].name} <b>×${v}</b></span>`).join('')
      : `<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>`;
  }

  /* ------------------------------------------------------------------ */
  /*  Graphics quality + hand-mining feedback                            */
  /* ------------------------------------------------------------------ */
  setQuality(level) {
    this.quality = level;
    document.querySelectorAll('#quality-row [data-quality]').forEach(btn => {
      const on = btn.dataset.quality === level;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const desc = $('#quality-desc');
    if (desc) desc.textContent = QUALITY_DESC[level] || '';
  }

  updateMiningHUD(m, aimNode, game) {
    const cross = $('#crosshair');
    if (!cross || !game) return;
    const exploring = game.mode !== 'build' && !game.ui?.isBlocked();
    const target = exploring ? (aimNode || m?.target || null) : null;
    const holding = !!(exploring && (game.mineHeld || m?.active));
    const active = !!(m?.active && target);
    const pct = active ? clamp((m.progress || 0) / Math.max(0.01, game.miningDuration(target)), 0, 1) : 0;
    const pctPct = Math.round(pct * 100);
    const stateKey = `${target ? target.id : ''}|${active ? 1 : 0}|${holding ? 1 : 0}`;
    const mineBtn = $('#mine-btn');
    if (stateKey !== this._mineHudKey) {
      this._mineHudKey = stateKey;
      cross.classList.toggle('target', !!target);
      cross.classList.toggle('mining', active);
      if (mineBtn) {
        mineBtn.classList.toggle('target', !!target);
        mineBtn.classList.toggle('active', holding);
        mineBtn.classList.toggle('ready', !!target && !active);
      }
      const sub = $('#mine-btn-sub');
      if (sub) sub.textContent = target ? (ITEMS[target.type]?.short || 'ORE').toUpperCase() : 'NEAR NODE';
    }
    if (pctPct !== this._mineHudPct) {
      this._mineHudPct = pctPct;
      const p = pct.toFixed(3);
      const ring = $('#crosshair-ring');
      if (ring) ring.style.setProperty('--p', p);
      mineBtn?.style.setProperty('--p', p);
    }
    const label = $('#crosshair-label');
    if (label) {
      const txt = target
        ? (active ? `MINING ${pctPct}%` : `${ITEMS[target.type]?.name?.toUpperCase() || 'ORE'} · ${(target.purity || '').toUpperCase()}`)
        : '';
      if (label._txt !== txt) {
        label._txt = txt;
        label.textContent = txt;
        label.classList.toggle('show', !!txt);
      }
    }
  }

  miningGain(item, amount, bonus = false) {
    const host = $('#app') || document.body;
    const el = document.createElement('div');
    el.className = `mine-gain${bonus ? ' bonus' : ''}`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 64}px`);
    el.innerHTML = `<b>+${amount}</b> ${ITEMS[item]?.name || item}${bonus ? ' <em>BONUS</em>' : ''}`;
    host.appendChild(el);
    window.setTimeout(() => el.remove(), 1250);
    const btn = $('#mine-btn');
    if (btn) { btn.classList.remove('yield'); void btn.offsetWidth; btn.classList.add('yield'); }
  }

  /* ------------------------------------------------------------------ */
  /*  Build bar                                                          */
  /* ------------------------------------------------------------------ */
  buildStrip() {
    this.strip.innerHTML = RESOURCE_STRIP.map(item => `
      <div class="res-chip" data-item="${item}" title="${ITEMS[item].name}">
        ${itemIcon(item)}<span class="res-name">${ITEMS[item].name}</span><span class="res-count">0</span>
      </div>`).join('');
  }

  buildToolDock() {
    const DEMOLISH_SPEC = { name: 'DEMOLISH', short: 'DEMOLISH', desc: 'Recycle a machine, belt or pole for a full material refund.', cost: {} };
    this.toolDock.innerHTML = TOOL_ORDER.map(tool => {
      const spec = SPECS[tool] || DEMOLISH_SPEC;
      let cost;
      if (tool === 'demolish') cost = `<span class="free">REFUND</span>`;
      else cost = costChips(spec.cost);
      return `<button class="tool-card" type="button" data-tool="${tool}" aria-label="${spec.name}" title="${spec.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${TOOL_ICONS[tool]}</svg>
        <span class="tool-name">${tool === 'constructor' ? 'CONSTR' : tool === 'conveyor' ? 'BELT' : tool === 'demolish' ? 'DEMOLISH' : spec.short}</span>
        <span class="tool-cost">${cost}</span>
      </button>`;
    }).join('');
  }

  syncRecipeRow(tool) {
    const s = this.game.state;
    let key = tool, html = '';
    const pills = (type, recipes, activeId) => {
      key += ':' + activeId;
      return `<span class="recipe-label">RECIPE</span>` + recipes.map(r =>
        `<button class="recipe-pill ${r.id === activeId ? 'active' : ''}" type="button" data-build-recipe="${r.id}" data-type="${type}">${r.name} <small>${r.blurb}</small></button>`
      ).join('');
    };
    if (tool === 'constructor') html = pills('constructor', CONSTRUCTOR_RECIPES, s.recipeSel.constructor);
    else if (tool === 'assembler') html = pills('assembler', ASSEMBLER_RECIPES, s.recipeSel.assembler);
    else if (tool === 'smelter') html = `<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>`;
    if (key !== this._recipeKey) {
      this._recipeKey = key;
      this.recipeRow.innerHTML = html;
      const scroll = this.recipeRow.scrollLeft;
      this.recipeRow.classList.toggle('hidden', !html);
      const active = this.recipeRow.querySelector('.recipe-pill.active');
      if (active && this.game.mode === 'build') {
        // keep selected pill visible without jarring scroll on every update
        const pr = active.getBoundingClientRect(), rr = this.recipeRow.getBoundingClientRect();
        if (pr.left < rr.left + 8 || pr.right > rr.right - 8) active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      }
      this.recipeRow.scrollLeft = scroll;
    }
  }

  syncBuildUi() {
    if (!this.game) return;
    const g = this.game, s = g.state;
    const app = $('#app');
    const tool = s.tool || 'miner';
    app.dataset.tool = tool;
    // tool cards
    for (const card of this.toolDock.querySelectorAll('.tool-card')) {
      const t = card.dataset.tool;
      const unlocked = g.isToolUnlocked(t);
      card.classList.toggle('selected', g.mode === 'build' && t === tool);
      card.classList.toggle('locked', !unlocked);
      card.classList.toggle('unaffordable', unlocked && t !== 'demolish' && !g.canAfford(SPECS[t].cost));
      card.dataset.locked = unlocked ? '0' : '1';
    }
    // Bring the active tool into view when it was chosen from outside the dock (e.g. inspector LINK OUTPUT).
    if (g.mode === 'build') {
      if (this._shownTool !== tool) {
        this._shownTool = tool;
        const sel = this.toolDock.querySelector('.tool-card.selected');
        if (sel) {
          const dr = this.toolDock.getBoundingClientRect(), cr = sel.getBoundingClientRect();
          if (cr.left < dr.left + 8 || cr.right > dr.right - 8) {
            const target = this.toolDock.scrollLeft + (cr.left - dr.left) - (dr.width - cr.width) / 2;
            this.toolDock.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
          }
        }
      }
    } else {
      this._shownTool = null;
    }
    // recipe row
    if (g.mode === 'build') this.syncRecipeRow(tool);
    // actions / banner
    const isPlacement = tool !== 'conveyor' && tool !== 'demolish';
    const actions = $('#build-actions');
    actions.classList.toggle('only-exit', !isPlacement);
    const spec = SPECS[tool];
    let tag = 'BUILD MODE', title = spec?.name || '', hint = spec?.desc || '';
    if (tool === 'conveyor') {
      tag = 'CONVEYOR BELT · 2 IRON PLATES / LINK';
      if (g.linkSource) {
        const src = g.linkSource;
        title = `LINK FROM ${SPECS[src.type].short}`;
        hint = `Tap the destination for ${g.outputTypesFor(src).slice(0, 3).map(k => ITEMS[k].name).join(' / ')} — or tap HUB to ship. Tap ${SPECS[src.type].short} again to cancel.`;
      } else {
        title = 'SELECT A SOURCE MACHINE';
        hint = 'Tap the machine that produces the item you want to move. Then tap the destination.';
      }
    } else if (tool === 'demolish') {
      tag = 'DEMOLISH TOOL';
      title = 'RECYCLE STRUCTURES';
      hint = 'Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.';
    }
    const key = `${tool}|${tag}|${title}|${hint}`;
    if (key !== this._bannerKey) {
      this._bannerKey = key;
      $('#build-tag').textContent = tag;
      $('#build-title').textContent = title;
      $('#build-hint').textContent = hint;
    }
    // link selection ring label etc.
    if (g.mode === 'build' && isPlacement) {
      this.syncGhostFeedback();
    } else {
      $('#reticle-reason').classList.remove('show');
    }
    // build button pulse / lock state
    const buildBtn = $('#build-btn');
    if (buildBtn && g.started) {
      const locked = !g.hasUnlockedPlacement();
      const nudge = s.buildings.length === 0 || [3, 6, 9, 13].includes(s.stage);
      buildBtn.classList.toggle('locked', locked);
      buildBtn.classList.toggle('pulse', !locked && nudge && !s.freeplay);
    }
  }

  syncGhostFeedback() {
    const g = this.game;
    const plan = g.ghostPlan;
    const ret = $('#build-reticle'), reason = $('#reticle-reason'), btn = $('#place-btn');
    if (!plan) { ret.className = ''; reason.classList.remove('show'); btn.classList.remove('invalid'); return; }
    ret.className = plan.valid ? 'valid' : 'invalid';
    btn.classList.toggle('invalid', !plan.valid);
    if (!plan.valid && plan.reason) {
      if (reason.textContent !== plan.reason) reason.textContent = plan.reason;
      reason.classList.add('show');
    } else {
      reason.classList.remove('show');
    }
    const spec = SPECS[plan.type];
    const hintEl = $('#build-hint');
    const hint = plan.valid ? spec.desc : plan.reason;
    if (hintEl.textContent !== hint) hintEl.textContent = hint;
  }

  onGhostUpdate(plan) {
    if (!plan) { if (this._ghostSig !== '') { this._ghostSig = ''; this.syncGhostFeedback(); } return; }
    const sig = `${plan.type}|${plan.valid}|${plan.reason}`;
    if (sig === this._ghostSig) return;
    this._ghostSig = sig;
    this.syncGhostFeedback();
  }

  pulseGhostButton(which) {
    const id = which === 'rotate' ? '#rotate-btn' : '#place-btn';
    const el = $(id); if (!el) return;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  shakePlaceButton() {
    const el = $('#place-btn'); if (!el) return;
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  }

  pulseBuild() {
    const el = $('#build-btn'); if (!el) return;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  /* ------------------------------------------------------------------ */
  /*  HUD                                                                */
  /* ------------------------------------------------------------------ */
  refreshHud(force = false) {
    const g = this.game; if (!g.state) return;
    this.refreshStrip(force);
    this.refreshObjective();
    this.refreshPower();
    // affordability + unlock classes (without rebuilding recipe)
    for (const card of this.toolDock.querySelectorAll('.tool-card')) {
      const t = card.dataset.tool;
      const unlocked = g.isToolUnlocked(t);
      card.classList.toggle('locked', !unlocked);
      card.classList.toggle('unaffordable', unlocked && t !== 'demolish' && !g.canAfford(SPECS[t].cost));
      card.classList.toggle('selected', g.mode === 'build' && t === g.state.tool);
    }
    const buildBtn = $('#build-btn');
    if (buildBtn && g.started) {
      const locked = !g.hasUnlockedPlacement();
      const nudge = g.state.buildings.length === 0 || [3, 6, 9, 13].includes(g.state.stage);
      buildBtn.classList.toggle('locked', locked);
      buildBtn.classList.toggle('pulse', !locked && nudge && !g.state.freeplay);
    }
    // inventory button badge when milestone newly available? keep simple: pulse button when sheet closed and unshipped items exist
    const invBtn = $('#inventory-btn');
    if (invBtn) invBtn.classList.toggle('bump', false);
  }

  refreshStrip(force = false) {
    const g = this.game;
    for (const chip of this.strip.querySelectorAll('.res-chip')) {
      const item = chip.dataset.item; const val = g.count(item);
      const countEl = chip.querySelector('.res-count');
      if (countEl.textContent !== String(val)) countEl.textContent = val;
      chip.classList.toggle('zero', val === 0);
      if (!force && this._stripPrev[item] !== undefined && this._stripPrev[item] !== val) this.bumpChip(item);
      this._stripPrev[item] = val;
    }
  }

  bumpChip(item) {
    const chip = this.strip.querySelector(`.res-chip[data-item="${item}"]`); if (!chip) return;
    chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump');
    clearTimeout(this._bumpTimers.get(item));
    this._bumpTimers.set(item, window.setTimeout(() => chip.classList.remove('bump'), 420));
  }

  pulseResource(item) {
    if (!RESOURCE_STRIP.includes(item)) return;
    const chip = this.strip.querySelector(`.res-chip[data-item="${item}"]`); if (!chip) return;
    const val = this.game.count(item);
    const countEl = chip.querySelector('.res-count');
    if (countEl.textContent !== String(val)) countEl.textContent = val;
    chip.classList.toggle('zero', val === 0);
    this._stripPrev[item] = val;
    this.bumpChip(item);
  }

  refreshObjective() {
    const g = this.game, s = g.state;
    const step = $('#obj-step'), tag = $('#obj-tag'), title = $('#obj-title'), desc = $('#obj-desc'), fill = $('#obj-bar-fill'), count = $('#obj-count');
    let key, stepTxt, tagTxt, titleTxt, descTxt, countTxt, width;
    if (s.freeplay || s.stage >= STAGES.length) {
      key = 'freeplay';
      stepTxt = 'FREE PLAY MODE'; tagTxt = 'PHASE I DONE'; titleTxt = 'FACTORY ONLINE';
      descTxt = 'Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.';
      countTxt = 'DONE'; width = 100;
    } else {
      const st = STAGES[s.stage];
      const prog = st.progress(s);
      key = `s${s.stage}:${Math.min(prog, st.target)}:${st.target}`;
      stepTxt = `OBJECTIVE ${s.stage + 1}/${STAGES.length}`;
      tagTxt = s.stage === STAGES.length - 1 ? 'FINAL STEP' : `PHASE I · ${s.stage + 1}/${STAGES.length}`;
      titleTxt = st.title; descTxt = st.desc;
      countTxt = `${Math.min(prog, st.target)} / ${st.target}`;
      width = Math.round(clamp(prog / st.target, 0, 1) * 100);
    }
    if (key !== this._objKey) {
      this._objKey = key;
      step.textContent = stepTxt; tag.textContent = tagTxt; title.textContent = titleTxt; desc.textContent = descTxt; count.textContent = countTxt;
      fill.style.width = width + '%';
    }
  }

  flashObjective() {
    const el = $('#objective-card'); if (!el) return;
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  refreshPower() {
    const g = this.game, p = g.power; if (!p) return;
    const chip = $('#power-chip'), txt = $('#power-text');
    const draw = Math.round(p.draw), req = Math.round(p.requested || p.draw), cap = p.capacity;
    let key = `${draw}:${req}:${cap}:${p.overloaded}:${p.consumers.filter(b => !b._powerSource).length}`;
    if (key === this._powerKey) return;
    this._powerKey = key;
    const off = p.consumers.filter(b => !b._powerSource).length;
    txt.textContent = `${draw}/${cap} MW`;
    chip.classList.toggle('low', p.overloaded || req > cap);
    chip.classList.toggle('unpowered', !p.overloaded && off > 0);
    chip.title = `Power grid: ${draw} MW used of ${cap} MW · ${off ? off + ' machine(s) out of range — place Power Poles' : 'All machines connected'}`;
  }

  /* ------------------------------------------------------------------ */
  /*  Structure inspector                                                */
  /* ------------------------------------------------------------------ */
  openInspector(device) {
    if (!device) return;
    this.selectedDevice = device;
    this._inspSig = '';
    this._inspFlows = null;
    $('#app').classList.add('inspector-open');
    this.refreshInspector(true);
  }

  closeInspector() {
    this.selectedDevice = null;
    this._inspSig = '';
    this._inspFlows = null;
    $('#app').classList.remove('inspector-open');
    if (this.inspBody) this.inspBody.innerHTML = '';
    if (this.inspActions) this.inspActions.innerHTML = '';
  }

  _bufferRow(item, count, feed = false) {
    const g = this.game;
    let btns = '';
    if (feed) {
      const off = g.count(item) <= 0 ? ' disabled' : '';
      btns = `<button class="feed-btn" type="button" data-action="feed" data-item="${item}" data-amount="1"${off}>+1</button>` +
        `<button class="feed-btn more" type="button" data-action="feed" data-item="${item}" data-amount="5"${off}>+5</button>`;
    }
    return `<div class="buffer-row" data-buffer-item="${item}">${itemIcon(item)}<span class="buffer-name">${ITEMS[item].name}</span><span class="buffer-count">${count}</span>${btns}</div>`;
  }

  _inspSignature(dev) {
    const g = this.game, s = g.state;
    let sig = `${dev.id}|${dev.type}`;
    if (dev.type === 'constructor' || dev.type === 'assembler') sig += `|${dev.recipeId || ''}`;
    if (dev.type === 'storage') sig += `|${Object.keys(dev.output || {}).filter(k => dev.output[k] > 0).sort().join(',')}`;
    if (dev.type === 'hub') sig += `|${Object.keys(s.hubDelivered).filter(k => s.hubDelivered[k] > 0).sort().join(',')}|${s.freeplay ? 1 : 0}`;
    return sig;
  }

  _buildInspectorBody(dev) {
    const g = this.game, s = g.state, type = dev.type;
    if (type === 'hub') {
      const delivered = s.hubDelivered.smart_plating || 0;
      const rows = Object.entries(s.hubDelivered).filter(([, v]) => v > 0)
        .map(([k, v]) => this._bufferRow(k, v)).join('');
      const fab = TOOL_RECIPES.map(r => {
        const done = !!s.crafted?.[r.id];
        const afford = g.canAfford(r.cost);
        const costs = Object.entries(r.cost).map(([k, v]) =>
          `<span class="fab-cost ${g.count(k) < v ? 'short' : ''}" data-fab-cost="${k}" data-need="${v}">${itemIcon(k)}${v}</span>`
        ).join('');
        return `<div class="fab-card ${done ? 'done' : ''} ${!done && !afford ? 'unaffordable' : ''}" data-fab="${r.id}">
          <span class="fab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${FAB_ICONS[r.id] || TOOL_ICONS.miner}</svg></span>
          <div class="fab-main">
            <div class="fab-name">${r.name}${done ? '<span class="fab-done">✓ ONLINE</span>' : ''}</div>
            <div class="fab-desc">${r.desc}</div>
            <div class="fab-costs">${costs}</div>
          </div>
          ${done ? '' : `<button class="fab-btn ${afford ? '' : 'unaffordable'}" type="button" data-action="craft" data-craft="${r.id}">${afford ? 'FABRICATE' : 'NEED PARTS'}</button>`}
        </div>`;
      }).join('');
      return `
        <div class="insp-section-title">HUB FABRICATOR</div>
        <div class="fab-list">${fab}</div>
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${delivered}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100, delivered / STAGES[STAGES.length - 1].target * 100)}%"></i></div>
        <div class="insp-note" data-ship-note></div>
        <div class="insp-section-title">HUB DELIVERIES</div>
        <div data-buffer-group="hub">${rows || '<div class="buffer-empty">No shipments yet. Link a producing machine to the HUB input dock on its south side.</div>'}</div>
        <div class="insp-section-title">ORBITAL GRID</div>
        <div class="insp-note"><b>120 MW</b> capacity · <b>17 m</b> power reach. Power Poles extend the grid by 13 m each and chain together.</div>
        <div class="insp-section-title">CONVEYOR FLOWS</div>
        <div class="insp-flows" data-flows></div>`;
    }
    if (type === 'pole') {
      return `
        <div class="insp-section-title">GRID RELAY</div>
        <div class="insp-note" data-pole-note></div>
        <div class="insp-section-title">GRID STATUS</div>
        <div class="insp-note" data-pole-grid></div>`;
    }

    let html = '';
    let rec = null;
    if (type === 'constructor' || type === 'assembler') {
      rec = recipeById(type, dev.recipeId) || (type === 'constructor' ? CONSTRUCTOR_RECIPES[0] : ASSEMBLER_RECIPES[0]);
      const list = type === 'constructor' ? CONSTRUCTOR_RECIPES : ASSEMBLER_RECIPES;
      html += `<div class="insp-section-title">RECIPE</div><div class="recipe-chips">` +
        list.map(r => `<button class="recipe-chip ${r.id === dev.recipeId ? 'active' : ''}" type="button" data-action="recipe" data-recipe="${r.id}">${r.name}<small>${r.blurb || ''}</small></button>`).join('') +
        `</div>`;
    } else if (type === 'smelter') {
      html += `<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`;
    }

    if (type === 'miner') {
      const node = g.nodeById(dev.nodeId);
      html += `<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${node
          ? `Mining <b>${ITEMS[node.type].name}</b> from a <b>${node.purity}</b> node. One ore every 1.9 s at 5 MW.`
          : 'No resource node assigned. Recycle the Miner and place it on a glowing resource node.'}</div>`;
    }

    let feedTypes = [];
    if (type === 'smelter') feedTypes = ['iron_ore', 'copper_ore', 'limestone'];
    else if (rec) feedTypes = Object.keys(rec.in);
    if (feedTypes.length) {
      html += `<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">` +
        feedTypes.map(it => this._bufferRow(it, dev.inputs[it] || 0, true)).join('') +
        `</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${INPUT_CAP_TOTAL} items.</div>`;
    }

    if (type === 'storage') {
      const keys = Object.keys(dev.output || {}).filter(k => (dev.output[k] || 0) > 0 && ITEMS[k]);
      html += `<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">` +
        (keys.length ? keys.map(k => this._bufferRow(k, dev.output[k])).join('') : '<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>') +
        `</div><div class="insp-note">Pass-through buffer · capacity ${STORAGE_CAP} items. Works without power.</div>`;
    } else {
      let outTypes = [];
      if (type === 'miner') {
        const node = g.nodeById(dev.nodeId);
        outTypes = node ? [node.type] : [];
      } else if (type === 'smelter') outTypes = SMELTER_RECIPES.map(r => Object.keys(r.out)[0]);
      else if (rec) outTypes = Object.keys(rec.out);
      html += `<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">` +
        (outTypes.length ? outTypes.map(it => this._bufferRow(it, dev.output[it] || 0)).join('') : '<div class="buffer-empty">No output item.</div>') +
        `</div>`;
    }

    if (type !== 'storage') {
      html += `<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`;
    }

    html += `<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>`;
    return html;
  }

  _buildInspectorActions(dev) {
    if (dev.id === 'hub') return '';
    const spec = SPECS[dev.type];
    let html = '';
    if (spec?.output) {
      html += `<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>`;
    }
    html += `<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>`;
    return html;
  }

  refreshInspector(force = false) {
    const dev = this.selectedDevice;
    if (!dev) return;
    const g = this.game, s = g.state;
    if (dev.id !== 'hub' && g.machineById(dev.id) !== dev) { this.closeInspector(); return; }

    const sig = this._inspSignature(dev);
    if (force || sig !== this._inspSig) {
      this._inspSig = sig;
      const kickers = { hub: 'ORBITAL INFRASTRUCTURE', pole: 'POWER GRID', storage: 'LOGISTICS' };
      $('#insp-kicker').textContent = kickers[dev.type] || 'PRODUCTION STRUCTURE';
      $('#insp-title').textContent = dev.type === 'hub' ? 'HUB ELEVATOR' : SPECS[dev.type].name;
      const scroll = force ? 0 : this.inspBody.scrollTop;
      this.inspBody.innerHTML = this._buildInspectorBody(dev);
      this.inspActions.innerHTML = this._buildInspectorActions(dev);
      this.inspBody.scrollTop = scroll;
      this._inspFlows = null;
    }

    const info = STATUS_INFO[dev.status] || ['IDLE', ''];
    const dot = $('#insp-status-dot');
    dot.className = info[1] || '';
    const stEl = $('#insp-status');
    if (stEl.textContent !== info[0]) stEl.textContent = info[0];
    const p = g.power || { draw: 0, capacity: 120, consumers: [] };
    let powerTxt;
    if (dev.type === 'hub') powerTxt = `GRID ${Math.round(p.draw)} / ${p.capacity} MW`;
    else if (dev.type === 'storage') powerTxt = 'NO POWER NEEDED';
    else if (dev.type === 'pole') powerTxt = dev.powered ? 'RELAY ONLINE' : 'OUT OF RANGE';
    else powerTxt = dev.powered ? `${dev.power} MW` : `OFFLINE · ${dev.power} MW`;
    const pwEl = $('#insp-power');
    if (pwEl.textContent !== powerTxt) pwEl.textContent = powerTxt;

    // Buffers
    const inputsTotal = sumMap(dev.inputs || {});
    this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(row => {
      const item = row.dataset.bufferItem;
      const cnt = dev.inputs[item] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
      const full = cnt >= INPUT_CAP_PER_ITEM || inputsTotal >= INPUT_CAP_TOTAL;
      const has = g.count(item) > 0;
      row.querySelectorAll('.feed-btn').forEach(btn => { btn.disabled = full || !has; });
    });
    this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(row => {
      const cnt = dev.output[row.dataset.bufferItem] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
    });
    this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(row => {
      const cnt = dev.output[row.dataset.bufferItem] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
    });
    this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(row => {
      const cnt = s.hubDelivered[row.dataset.bufferItem] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
    });

    if (dev.type === 'hub') {
      this.inspBody.querySelectorAll('[data-fab]').forEach(card => {
        const id = card.dataset.fab;
        const rec = toolRecipeById(id);
        if (!rec) return;
        const done = !!s.crafted?.[id];
        const afford = g.canAfford(rec.cost);
        card.classList.toggle('done', done);
        card.classList.toggle('unaffordable', !done && !afford);
        card.querySelectorAll('[data-fab-cost]').forEach(costEl => {
          costEl.classList.toggle('short', g.count(costEl.dataset.fabCost) < Number(costEl.dataset.need));
        });
        const btn = card.querySelector('.fab-btn');
        if (btn) {
          btn.classList.toggle('unaffordable', !afford);
          const label = afford ? 'FABRICATE' : 'NEED PARTS';
          if (btn.textContent !== label) btn.textContent = label;
        }
      });
      const target = STAGES[STAGES.length - 1].target;
      const delivered = s.hubDelivered.smart_plating || 0;
      const countEl = this.inspBody.querySelector('[data-ship-count]');
      if (countEl) countEl.textContent = delivered;
      const bar = this.inspBody.querySelector('[data-ship-prog] i');
      if (bar) bar.style.width = `${Math.min(100, delivered / target * 100)}%`;
      const note = this.inspBody.querySelector('[data-ship-note]');
      if (note) {
        const remaining = Math.max(0, target - delivered);
        let txt;
        if (s.freeplay) txt = 'Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.';
        else if (remaining > 0) txt = `Link an output machine to the HUB input dock on its south side. ${remaining} more Smart Plating needed to complete Phase I.`;
        else txt = 'Smart Plating received. Orbital insertion in progress…';
        if (note.textContent !== txt) note.textContent = txt;
      }
    }

    if (dev.type === 'pole') {
      const note = this.inspBody.querySelector('[data-pole-note]');
      if (note) {
        const txt = dev.powered
          ? 'ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.'
          : 'OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.';
        if (note.textContent !== txt) note.textContent = txt;
      }
      const grid = this.inspBody.querySelector('[data-pole-grid]');
      if (grid) {
        const connected = p.consumers.filter(b => b._powerSource).length;
        const txt = `${Math.round(p.draw)} / ${p.capacity} MW drawn · ${connected} / ${p.consumers.length} machines connected.`;
        if (grid.textContent !== txt) grid.textContent = txt;
      }
    }

    // Production progress + status note
    const progEl = this.inspBody.querySelector('[data-prog]');
    if (progEl) {
      const bar = progEl.querySelector('i');
      const note = this.inspBody.querySelector('[data-note="prog"]');
      let frac = 0, text = '';
      if (dev.type === 'miner') {
        const node = g.nodeById(dev.nodeId);
        frac = clamp((dev.progress || 0) / 1.9, 0, 1);
        if (dev.status === 'no_power' || dev.status === 'low_power') text = 'No power — stay within 17 m of the HUB or place a powered Power Pole nearby.';
        else if (dev.status === 'output_full') text = 'Output buffer full — connect a conveyor to keep the Miner running.';
        else if (!node) text = 'No resource node assigned. Recycle the Miner and place it on a glowing resource node.';
        else text = `Mining ${ITEMS[node.type].name} · ${node.purity} node · next ore in ${Math.max(0, 1.9 - (dev.progress || 0)).toFixed(1)} s`;
      } else {
        let rec = null;
        if (dev.type === 'smelter') rec = dev.crafting ? recipeById('smelter', dev.recipeId) : (displayRecipe(dev) || SMELTER_RECIPES[0]);
        else rec = recipeById(dev.type, dev.recipeId);
        if (rec) {
          frac = dev.crafting ? clamp((dev.progress || 0) / rec.time, 0, 1) : 0;
          const inTxt = Object.entries(rec.in).map(([k, v]) => `${v} ${ITEMS[k]?.name || k}`).join(' + ');
          const outTxt = Object.entries(rec.out).map(([k, v]) => `${v} ${ITEMS[k]?.name || k}`).join(' + ');
          if (dev.status === 'no_power' || dev.status === 'low_power') text = 'No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.';
          else if (dev.status === 'output_full') text = 'Output buffer full — link a conveyor or clear space in the output buffer.';
          else if (dev.crafting) text = `${rec.name}: ${inTxt} → ${outTxt} · ${Math.round(frac * 100)}%`;
          else if (dev.status === 'wrong_input') text = dev.type === 'smelter'
            ? 'Holding ore that cannot be smelted right now — check the input buffer.'
            : `${rec.name} needs ${inTxt}. Feed it by hand below or link a conveyor.`;
          else text = dev.type === 'smelter'
            ? 'Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.'
            : `${rec.name} needs ${inTxt} → ${outTxt}. Feed it by hand below or link a conveyor.`;
        }
      }
      if (bar) bar.style.width = `${(frac * 100).toFixed(1)}%`;
      if (note && note.textContent !== text) note.textContent = text;
    }

    // Conveyor flows
    const flowsEl = this.inspBody.querySelector('[data-flows]');
    if (flowsEl) {
      const outs = g.state.belts.filter(b => b.sourceId === dev.id);
      const ins = g.state.belts.filter(b => b.targetId === dev.id);
      let html = '';
      for (const b of outs) {
        const t = g.machineById(b.targetId);
        html += `<span><b>OUT →</b> ${t ? (t.id === 'hub' ? 'HUB' : SPECS[t.type].short) : '—'}${b.items.length ? ` · ${b.items.length} on belt` : ''}</span>`;
      }
      for (const b of ins) {
        const src = g.machineById(b.sourceId);
        html += `<span><b>IN ←</b> ${src ? SPECS[src.type].short : '—'}${b.items.length ? ` · ${b.items.length} on belt` : ''}</span>`;
      }
      if (!html) html = '<span>No conveyor links yet.</span>';
      if (html !== this._inspFlows) { this._inspFlows = html; flowsEl.innerHTML = html; }
    }
  }

  /* ------------------------------------------------------------------ */
  /*  World labels                                                       */
  /* ------------------------------------------------------------------ */
  _ensureLabel(key, className) {
    let el = this.labelEls.get(key);
    if (!el) {
      el = document.createElement('div');
      el.className = `world-label ${className}`;
      el.innerHTML = '<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>';
      el.style.display = 'none';
      el._sig = '';
      this.labelLayer.appendChild(el);
      this.labelEls.set(key, el);
    }
    return el;
  }

  _setLabelText(el, name, sub, status, color) {
    const sig = `${name}|${sub}|${status}|${color || ''}`;
    if (el._sig === sig) return;
    el._sig = sig;
    el._w = 0; el._h = 0;
    el.querySelector('.wl-name').textContent = name;
    const subEl = el.querySelector('.wl-sub');
    subEl.textContent = sub || '';
    subEl.style.display = sub ? '' : 'none';
    const stEl = el.querySelector('.wl-status');
    stEl.textContent = status || '';
    stEl.style.display = status ? '' : 'none';
    if (color) el.style.setProperty('--c', color);
  }

  _placeLabel(el, x, y, z, W, H) {
    const cam = this.camera;
    if (!cam) { el.style.display = 'none'; return; }
    const dx = x - cam.position.x, dy = y - cam.position.y, dz = z - cam.position.z;
    if (dx * dx + dy * dy + dz * dz > 55 * 55) { el.style.display = 'none'; return; }
    const v = this._v;
    v.set(x, y, z);
    v.project(cam);
    if (v.z < -1 || v.z > 1 || v.x < -1.15 || v.x > 1.15 || v.y < -1.15 || v.y > 1.15) { el.style.display = 'none'; return; }
    const sx = (v.x * 0.5 + 0.5) * W;
    const sy = (-v.y * 0.5 + 0.5) * H;
    // Measure once per content change so labels never render half-clipped at an edge.
    if (el.style.display !== 'inline-flex') el.style.display = 'inline-flex';
    if (!el._w) { el._w = el.offsetWidth || 110; el._h = el.offsetHeight || 24; }
    if (sx - el._w * 0.5 < 4 || sx + el._w * 0.5 > W - 4 || sy > H - 4 || sy - el._h < 4) {
      el.style.display = 'none';
      return;
    }
    el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
  }

  updateWorldLabels() {
    const g = this.game;
    if (!this.labelLayer) return;
    const show = g.started && this.camera && !this.sheet && !this.victoryOpen;
    if (!show) {
      for (const el of this.labelEls.values()) if (el.style.display !== 'none') el.style.display = 'none';
      return;
    }
    const W = window.innerWidth, H = window.innerHeight;
    const seen = new Set();
    const targetNodeId = g.mode === 'build' && g.ghostPlan?.node ? g.ghostPlan.node.id : null;

    for (const n of g.world.nodes) {
      const key = `node:${n.id}`;
      seen.add(key);
      const el = this._ensureLabel(key, 'node');
      if (g.nodeOccupied(n)) { if (el.style.display !== 'none') el.style.display = 'none'; continue; }
      const item = ITEMS[n.type];
      if (!item) continue;
      this._setLabelText(el, item.name.toUpperCase(), (n.purity || '').toUpperCase(), '', NODE_COLOR[n.type] || item.color);
      el.classList.toggle('target', n.id === targetNodeId);
      this._placeLabel(el, n.x, n.y + 3.45, n.z, W, H);
    }

    for (const b of g.state.buildings) {
      const key = `b:${b.id}`;
      seen.add(key);
      const el = this._ensureLabel(key, 'bld');
      const spec = SPECS[b.type];
      if (!spec) continue;
      const statusShort = STATUS_SHORT[b.status] || '';
      el.classList.toggle('warn', WARN_SET.has(b.status));
      el.classList.toggle('idle', b.status === 'idle' || b.status === 'no_input' || b.status === 'storage');
      let color = '#ffb05e', name = spec.short;
      if (b.type === 'miner') {
        const node = g.nodeById(b.nodeId);
        if (node) { color = NODE_COLOR[node.type] || '#7fdcff'; name = `MINER · ${ITEMS[node.type]?.short || ''}`; }
      }
      this._setLabelText(el, name, '', statusShort, color);
      const h = LABEL_HEIGHT[b.type] || 3.6;
      this._placeLabel(el, b.x, b.y + h, b.z, W, H);
    }

    {
      const key = 'hub';
      const el = this._ensureLabel(key, 'bld hubdeliver');
      const showHub = g.mode === 'build' && g.state.tool === 'conveyor';
      // Stages that are resolved at the HUB fabricator keep a gentle beacon on the landmark.
      const hubStages = [1, 2, 4, 5, 8, 11, 12];
      const canCraftNow = TOOL_RECIPES.some(r => !g.state.crafted?.[r.id] && (!r.unlocks?.length || r.unlocks.every(t => !g.state.tools.includes(t))) && g.canAfford(r.cost));
      const wantsHub = !g.state.freeplay && (hubStages.includes(g.state.stage) || canCraftNow);
      const hubNear = g.mode !== 'build' && Math.hypot(g.player.x - g.hub.x, g.player.z - g.hub.z) < (wantsHub ? 34 : 19);
      if (showHub || hubNear) {
        seen.add(key);
        this._setLabelText(el, 'HUB', showHub ? 'DELIVERY DOCK' : 'TAP TO FABRICATE', '', wantsHub ? '#ffb05e' : '#7bf29a');
        el.classList.toggle('target', showHub ? !!g.linkSource : !!wantsHub);
        this._placeLabel(el, g.hub.x, g.hub.y + 9.2, g.hub.z, W, H);
      } else if (el.style.display !== 'none') el.style.display = 'none';
    }

    for (const [key, el] of [...this.labelEls]) {
      if (!seen.has(key) && key !== 'hub') { el.remove(); this.labelEls.delete(key); }
    }
  }
}
