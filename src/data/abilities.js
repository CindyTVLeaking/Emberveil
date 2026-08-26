/* Emberveil — Abilities Database */
const ABILITIES = {
  // Basic attacks (combo chain)
  'basic_combo_1': {
    id: 'basic_combo_1',
    name: 'Veil Strike',
    type: 'basic',
    comboIndex: 1,
    damage: 1.0,
    speed: 0.3,
    range: 50,
    width: 40,
    manaGain: 5,
    stagger: 10,
    animation: 'slash_horizontal'
  },
  'basic_combo_2': {
    id: 'basic_combo_2',
    name: 'Veil Slash',
    type: 'basic',
    comboIndex: 2,
    damage: 1.1,
    speed: 0.35,
    range: 55,
    width: 50,
    manaGain: 6,
    stagger: 12,
    animation: 'slash_vertical'
  },
  'basic_combo_3': {
    id: 'basic_combo_3',
    name: 'Veil Breaker',
    type: 'basic',
    comboIndex: 3,
    damage: 1.5,
    speed: 0.5,
    range: 60,
    width: 70,
    manaGain: 10,
    stagger: 25,
    knockback: 80,
    animation: 'slash_cross'
  },
  
  // Class Skills - Archon
  'archon_q': {
    id: 'archon_q',
    name: 'Radiant Burst',
    type: 'skill',
    class: 'archon',
    slot: 'Q',
    cooldown: 8,
    manaCost: 25,
    damage: 2.5,
    range: 150,
    area: 80,
    effect: 'light_damage',
    description: 'Release a burst of radiant energy.'
  },
  'archon_e': {
    id: 'archon_e',
    name: 'Angel\'s Grace',
    type: 'skill',
    class: 'archon',
    slot: 'E',
    cooldown: 20,
    manaCost: 40,
    effect: 'heal',
    healPercent: 0.25,
    description: 'Heal for 25% of max HP.'
  },
  'archon_r': {
    id: 'archon_r',
    name: 'Divine Judgment',
    type: 'skill',
    class: 'archon',
    slot: 'R',
    cooldown: 30,
    manaCost: 60,
    damage: 4.0,
    range: 200,
    area: 100,
    effect: 'holy_damage',
    description: 'Call down divine judgment on enemies.'
  },
  
  // Class Skills - Dark Templar
  'darktemplar_q': {
    id: 'darktemplar_q',
    name: 'Shadow Strike',
    type: 'skill',
    class: 'darktemplar',
    slot: 'Q',
    cooldown: 6,
    manaCost: 20,
    damage: 2.0,
    range: 100,
    effect: 'dark_damage',
    description: 'Dash forward with a shadow-infused strike.'
  },
  'darktemplar_e': {
    id: 'darktemplar_e',
    name: 'Dark Shield',
    type: 'skill',
    class: 'darktemplar',
    slot: 'E',
    cooldown: 15,
    manaCost: 35,
    effect: 'shield',
    shieldPercent: 0.3,
    duration: 8,
    description: 'Create a shield absorbing 30% max HP.'
  },
  'darktemplar_r': {
    id: 'darktemplar_r',
    name: 'Void Realm',
    type: 'skill',
    class: 'darktemplar',
    slot: 'R',
    cooldown: 45,
    manaCost: 80,
    damage: 1.5,
    range: 250,
    area: 150,
    duration: 6,
    effect: 'dark_aura',
    description: 'Create a void realm that damages enemies.'
  },
  
  // Class Skills - Zealot
  'zealot_q': {
    id: 'zealot_q',
    name: 'Flame Strike',
    type: 'skill',
    class: 'zealot',
    slot: 'Q',
    cooldown: 5,
    manaCost: 18,
    damage: 1.8,
    range: 80,
    effect: 'fire_damage',
    burnDamage: 0.5,
    burnDuration: 4,
    description: 'Strike with flaming weapon.'
  },
  'zealot_e': {
    id: 'zealot_e',
    name: 'Berserker Rage',
    type: 'skill',
    class: 'zealot',
    slot: 'E',
    cooldown: 25,
    manaCost: 30,
    effect: 'buff',
    damageMult: 1.5,
    duration: 10,
    description: 'Increase damage by 50% for 10 seconds.'
  },
  'zealot_r': {
    id: 'zealot_r',
    name: 'Inferno',
    type: 'skill',
    class: 'zealot',
    slot: 'R',
    cooldown: 35,
    manaCost: 70,
    damage: 3.5,
    range: 180,
    area: 120,
    effect: 'fire_aoe',
    description: 'Unleash an inferno around you.'
  },
  
  // Dash Strike (RMB - all classes)
  'dash_strike': {
    id: 'dash_strike',
    name: 'Dash Strike',
    type: 'skill',
    slot: 'RMB',
    cooldown: 0.5,
    manaCost: 10,
    damage: 0.8,
    dashDistance: 150,
    dashSpeed: 800,
    iframes: 0.15,
    description: 'Dash through enemies toward cursor.'
  },
  
  // Dodge (Space - all classes)
  'veilstep': {
    id: 'veilstep',
    name: 'Veilstep',
    type: 'dodge',
    slot: 'SPACE',
    cooldown: 0.4,
    duration: 0.2,
    iframes: 0.15,
    distance: 100,
    speed: 600,
    description: 'Dodge roll with invulnerability frames.'
  },
  
  // Profession F-mechanics (base)
  'archon_f': {
    id: 'archon_f',
    name: 'Virtue Activation',
    type: 'mechanic',
    class: 'archon',
    slot: 'F',
    cooldown: 0,
    effect: 'virtue_switch',
    description: 'Switch between Justice, Courage, and Charity virtues.'
  },
  'darktemplar_f': {
    id: 'darktemplar_f',
    name: 'Legend Summon',
    type: 'mechanic',
    class: 'darktemplar',
    slot: 'F',
    cooldown: 3,
    effect: 'summon_legend',
    description: 'Summon a legendary warrior to fight beside you.'
  },
  'zealot_f': {
    id: 'zealot_f',
    name: 'Fury Build',
    type: 'mechanic',
    class: 'zealot',
    slot: 'F',
    cooldown: 0,
    effect: 'fury_passive',
    description: 'Build fury through combat; spend for empowered attacks.'
  },
  'machinist_f': {
    id: 'machinist_f',
    name: 'Turret Deploy',
    type: 'mechanic',
    class: 'machinist',
    slot: 'F',
    cooldown: 2,
    effect: 'deploy_turret',
    turretHp: 100,
    turretDamage: 15,
    description: 'Deploy an automated turret.'
  },
  'primal_f': {
    id: 'primal_f',
    name: 'Beast Command',
    type: 'mechanic',
    class: 'primal',
    slot: 'F',
    cooldown: 0,
    effect: 'beast_command',
    description: 'Command your bonded beast to attack or defend.'
  },
  'ghost_f': {
    id: 'ghost_f',
    name: 'Cloak Shift',
    type: 'mechanic',
    class: 'ghost',
    slot: 'F',
    cooldown: 8,
    effect: 'stealth',
    duration: 4,
    description: 'Enter stealth, becoming invisible to enemies.'
  },
  'hightemplar_f': {
    id: 'hightemplar_f',
    name: 'Attunement Swap',
    type: 'mechanic',
    class: 'hightemplar',
    slot: 'F',
    cooldown: 0,
    effect: 'attunement_swap',
    description: 'Swap between Fire, Ice, and Lightning attunements.'
  },
  'wraith_f': {
    id: 'wraith_f',
    name: 'Phantom Call',
    type: 'mechanic',
    class: 'wraith',
    slot: 'F',
    cooldown: 4,
    effect: 'summon_phantom',
    description: 'Call forth a phantom to haunt your enemies.'
  },
  'defiler_f': {
    id: 'defiler_f',
    name: 'Death Shroud',
    type: 'mechanic',
    class: 'defiler',
    slot: 'F',
    cooldown: 20,
    effect: 'shroud_form',
    duration: 8,
    description: 'Enter Death Shroud form with enhanced abilities.'
  }
};

// Elite Specialization Skills (sample)
const SPEC_SKILLS = {
  // Archon specs
  'archon_spec_q1': {
    id: 'archon_spec_q1',
    name: 'Full Counter',
    spec: 'archon_guardian',
    slot: 'Q',
    cooldown: 12,
    manaCost: 35,
    effect: 'counter',
    description: 'Block next attack and counter for massive damage.'
  },
  'archon_spec_r1': {
    id: 'archon_spec_r1',
    name: 'Sword of Justice',
    spec: 'archon_guardian',
    slot: 'R',
    cooldown: 20,
    manaCost: 50,
    damage: 5.0,
    range: 300,
    description: 'Summon a giant sword that crashes down.'
  },
  
  // Zealot specs
  'zealot_spec_q1': {
    id: 'zealot_spec_q1',
    name: 'Flame Barrage',
    spec: 'zealot_arsenal',
    slot: 'Q',
    cooldown: 10,
    manaCost: 40,
    damage: 3.0,
    hits: 5,
    range: 200,
    description: 'Fire multiple flame projectiles.'
  }
};

// Get ability by ID
function getAbility(id) {
  return ABILITIES[id] || SPEC_SKILLS[id];
}

// Get class abilities
function getClassAbilities(className) {
  const abilities = [];
  for (const key in ABILITIES) {
    if (ABILITIES[key].class === className) {
      abilities.push(ABILITIES[key]);
    }
  }
  return abilities;
}
