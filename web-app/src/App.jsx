import { useState, useMemo, useEffect, useRef } from 'react'
import './App.css'
// import SimpleTest from './SimpleTest' // Descomenta para probar

// Descripciones de los items Common
const COMMON_ITEMS_DESCRIPTIONS = {
  "Armor-Piercing Rounds": "Deal an additional 20% damage (+20% per stack) to bosses.",
  "Backup Magazine": "Add +1 (+1 per stack) charge of your Secondary skill.",
  "Bison Steak": "Increases maximum health by 25 (+25 per stack).",
  "Bundle of Fireworks": "Activating an interactable launches 8 (+4 per stack) fireworks that deal 300% base damage.",
  "Bustling Fungus": "After standing still for 1 second, create a zone that heals for 4.5% (+2.25% per stack) of your health every second to all allies within 3m (+1.5m per stack).",
  "Cautious Slug": "Increases base health regeneration by +3 hp/s (+3 hp/s per stack) while outside of combat.",
  "Crowbar": "Deal +75% (+75% per stack) damage to enemies above 90% health.",
  "Delicate Watch": "Increase damage by 20% (+20% per stack). Taking damage to below 25% health breaks this item.",
  "Elusive Antlers": "Spawns orbs of energy nearby every 10s (-10% per stack), giving +12% movement speed up to 3 (+3 per stack) times for 12s.",
  "Energy Drink": "Sprint speed is improved by 25% (+25% per stack).",
  "Focus Crystal": "Increase damage to enemies within 13m by 20% (+20% per stack).",
  "Gasoline": "Killing an enemy ignites all enemies within 12m (+4m per stack) for 150% base damage. Additionally, enemies burn for 150% (+75% per stack) base damage.",
  "Item Scrap, White": "Does nothing. Prioritized when used with 3D Printers.",
  "Lens-Maker's Glasses": "Your attacks have a 10% (+10% per stack) chance to 'Critically Strike', dealing double damage.",
  "Medkit": "2 seconds after getting hurt, heal for 20 plus an additional 5% (+5% per stack) of maximum health.",
  "Mocha": "Increases attack speed by 7.5% (+7.5 per stack) and movement speed by 7% (+7% per stack).",
  "Monster Tooth": "Killing an enemy spawns a healing orb that heals for 8 plus an additional 2% (+2% per stack) of maximum health.",
  "Oddly-shaped Opal": "Increase armor by 100 (+100 per stack) while out of danger.",
  "Paul's Goat Hoof": "Increases movement speed by 14% (+14% per stack).",
  "Personal Shield Generator": "Gain a shield equal to 8% (+8% per stack) of your maximum health. Recharges outside of danger.",
  "Power Elixir": "Taking damage to below 25% health consumes this item, healing you for 75% of maximum health.",
  "Repulsion Armor Plate": "Reduce all incoming damage by 5 (+5 per stack). Cannot be reduced below 1.",
  "Roll of Pennies": "Gain 3 (+3 per stack) gold on taking damage from an enemy. Scales over time.",
  "Rusted Key": "A hidden cache containing an item (80%/20%) will appear in a random location on each stage. Opening the cache consumes this item.",
  "Soldier's Syringe": "Increases attack speed by 15% (+15% per stack).",
  "Sticky Bomb": "5% (+5% per stack) chance on hit to attach a bomb to an enemy, detonating for 180% TOTAL damage.",
  "Stun Grenade": "5% (+5% on stack) chance on hit to stun enemies for 2 seconds.",
  "Topaz Brooch": "Gain a temporary barrier on kill for 15 health (+15 per stack).",
  "Tougher Times": "15% (+15% per stack) chance to block incoming damage. Unaffected by luck.",
  "Tri-Tip Dagger": "10% (+10% per stack) chance to bleed an enemy for 240% base damage.",
  "Warbanner": "On level up or starting the Teleporter event, drop a banner that strengthens all allies within 16m (+8m per stack). Raise attack and movement speed by 30%.",
  
  // Items Uncommon
  "AtG Missile Mk. 1": "10% chance to fire a missile that deals 300% (+300% per stack) TOTAL damage.",
  "Bandolier": "18% (+10% per stack) chance on kill to drop an ammo pack that resets all skill cooldowns.",
  "Berzerker's Pauldron": "Killing 4 enemies within 1 second sends you into a frenzy for 6s (+4s per stack). Increases movement speed by 50% and attack speed by 100%.",
  "Box of Dynamite": "Gain Lt. Droneboy. While in combat, your drones drop sticks of dynamite that detonate for 240% damage (+85% per stack), stunning enemies. Recharges after 10 seconds.",
  "Breaching Fin": "Grounded enemies hit with any skill are launched and stunned. Enemies hit while airborne are launched again up to 2 times (+1 per stack). Launched enemies take increased damage by 10% from all sources per launch. Recharges after 15s.",
  "Chance Doll": "On Shrine of Chance success, 40% (+10% per stack) chance to get higher rarity items.",
  "Chronobauble": "Slow enemies on hit for -60% movement speed for 2s (+2s per stack).",
  "Collector's Compulsion": "Picking up an item or other collectible increases all stats by +3% for 20 seconds, up to 3 (+2 per stack) times. Barrels grant minor pickups.",
  "Death Mark": "Enemies with 4 or more debuffs are marked for death, increasing damage taken by 50% from all sources for 7 (+7 per stack) seconds.",
  "Faraday Spur": "Moving around builds up charge, granting up to +160% movement speed and +200% jump height at 100%. At 25% charge or higher, jumping triggers an explosive discharge for 400% (+280% per stack) damage in a 5m to 32.3m (+7.5m per stack) area.",
  "Fuel Cell": "Hold an additional equipment charge (+1 per stack). Reduce equipment cooldown by 15% (+15% per stack).",
  "Ghor's Tome": "4% (+4% on stack) chance on kill to drop a treasure worth $25. Scales over time.",
  "Harvester's Scythe": "Gain 5% critical chance. Critical strikes heal for 8 (+4 per stack) health.",
  "Hopoo Feather": "Gain +1 (+1 per stack) maximum jump count.",
  "Hunter's Harpoon": "Killing an enemy increases movement speed by 125%, fading over 1 (+0.5 per stack) seconds.",
  "Ignition Tank": "Ignite effects deal +300% (+300% per stack) more damage over time.",
  "Infusion": "Killing an enemy increases your health permanently by 1 (+1 per stack), up to a maximum of 100 (+100 per stack) health.",
  "Item Scrap, Green": "Does nothing. Prioritized when used with 3D Printers.",
  "Kinetic Dampener": "Increases armor by 30 (+30 per stack) while you have a shield. When shield breaks, release a stunning pulse for 100% damage plus an amount equal to 100% (+10% per stack) of your max shield. Grants a shield for 4% of your max health.",
  "Kjaro's Band": "Hits that deal more than 400% damage also blasts enemies with a runic flame tornado, dealing 300% (+300% per stack) TOTAL damage over time. Recharges every 10 seconds.",
  "Leeching Seed": "Dealing damage heals you for 1 (+1 per stack) health.",
  "Lepton Daisy": "Release a healing nova during the Teleporter event, healing all nearby allies for 50% of their maximum health. Occurs 1 (+1 per stack) times.",
  "Luminous Shot": "Activating Secondary skill stores up to 5 charges (+1 per stack). Requires 3 charges for your Primary skill to fire lightning strikes, dealing 175% TOTAL damage (+50% per stack) each. Reduces Secondary skill cooldown by 20%.",
  "Noxious Thorn": "Gain 10% chance to bleed an enemy. On killing an enemy, transfer 33% of every debuff stack to 1 enemy (+1 per stack) within 20m (+5m per stack).",
  "Old Guillotine": "Instantly kill Elite monsters below 13% (+13% per stack) health.",
  "Old War Stealthkit": "Falling below 25% health causes you to gain 40% movement speed and invisibility for 5s. Recharges every 30 seconds (-50% per stack).",
  "Prayer Beads": "Grows by gaining experience, storing 20% (+5% per item stack) bonus stats (health, regeneration, and damage). On removal, gain all stored stats.",
  "Predatory Instincts": "Gain 5% critical chance. Critical strikes increase attack speed by 12%. Maximum cap of 36% (+24% per stack) attack speed.",
  "Razorwire": "Getting hit causes you to explode in a burst of razors, dealing 160% damage. Hits up to 5 (+2 per stack) targets in a 25m (+10m per stack) radius",
  "Red Whip": "Leaving combat boosts your movement speed by 30% (+30% per stack).",
  "Regenerating Scrap": "Does nothing. Prioritized when used with Uncommon 3D Printers. At the start of each stage, it regenerates.",
  "Rose Buckler": "Increase armor by 30 (+30 per stack) while sprinting.",
  "Runald's Band": "Hits that deal more than 400% damage also blasts enemies with a runic ice blast, slowing them by 80% for 3s (+3s per stack) and dealing 250% (+250% per stack) TOTAL damage. Recharges every 10 seconds.",
  "Sale Star": "Gain an extra item on the first chest opened per stage. Each additional Sale Star increases the chance of getting more items by 5%.",
  "Shipping Request Form": "A delivery containing 2 items (79%/20%/1%) will appear in a random location on each stage. (Increases rarity chances of the items per stack).",
  "Shuriken": "Activating your Primary skill also throws a shuriken that deals 400% (+100% per stack) base damage. You can hold up to 3 (+1 per stack) shurikens which all reload over 10 seconds.",
  "Squid Polyp": "Activating an interactable summons a Squid Turret that attacks nearby enemies at 100% (+100% per stack) attack speed. Lasts 30 seconds.",
  "Ukulele": "25% chance to fire chain lightning for 80% TOTAL damage on up to 3 (+2 per stack) targets within 20m (+2m per stack).",
  "Unstable Transmitter": "Falling below 25% health gives you temporary barrier and a dimensional aura that bleeds and teleports away enemies for 8s. Enemies killed by the aura extend the duration by 1s. At the start of each stage, it regenerates",
  "War Horn": "Activating your Equipment gives you +70% attack speed for 8s (+4s per stack).",
  "Wax Quail": "Jumping while sprinting boosts you forward by 10m (+10m per stack).",
  "Will-o'-the-wisp": "On killing an enemy, spawn a lava pillar in a 12m (+2.4m per stack) radius for 350% (+280% per stack) base damage.",
  
  // Items Legendary
  "57 Leaf Clover": "All random effects are rolled +1 (+1 per stack) times for a favorable outcome.",
  "Aegis": "Healing past full grants you a temporary barrier for 50% (+50% per stack) of the amount you healed.",
  "Alien Head": "Reduce skill cooldowns by 25% (+25% per stack).",
  "Ben's Raincoat": "Prevents 1 (+1 per stack) debuff and instead grants a temporary barrier for 10% of maximum health. Recharges every 5 seconds.",
  "Bottled Chaos": "Trigger a random equipment effect 1 (+1 per stack) time(s).",
  "Brainstalks": "Upon killing an elite monster, enter a frenzy for 4s (+4s per stack) where skills have 0.5s cooldowns.",
  "Brilliant Behemoth": "All your attacks explode in a 4m (+2.5m per stack) radius for a bonus 60% TOTAL damage to nearby enemies.",
  "Ceremonial Dagger": "Killing an enemy fires out 3 homing daggers that deal 150% (+150% per stack) base damage.",
  "Defensive Microbots": "Shoot down 1 (+1 per stack) projectiles within 20m every 0.5 seconds. Recharge rate scales with attack speed.",
  "Dio's Best Friend": "Upon death, this item will be consumed and you will return to life with 3 seconds of invulnerability.",
  "Electric Boomerang": "15% chance on hit to fire an electric boomerang that slices through enemies dealing 120% base damage (+120% per stack) and deals an additional 120% base damage per second and stuns all enemies hit. Can strike enemies on the way back.",
  "Frost Relic": "Killing an enemy surrounds you with an ice storm that deals 1200% damage per second and slows enemies by 80% for 1.5s. The storm grows with every kill, increasing its radius by 2m. Stacks up to 18m (+12m per stack).",
  "Growth Nectar": "Grants 4% increase to ALL stats for each buff, up to a maximum of 4 (+4 per stack).",
  "H3AD-5T v2": "Increase jump height. Creates a 5m-100m radius kinetic explosion on hitting the ground, dealing 1000%-10000% base damage that scales up with fall distance. Recharges in 10 (-50% per stack) seconds.",
  "Happiest Mask": "Killing enemies has a 7% chance to spawn a ghost of the killed enemy with 1500% damage. Lasts 30s (+30s per stack).",
  "Hardlight Afterburner": "Add +2 (+2 per stack) charges of your Utility skill. Reduces Utility skill cooldown by 33%.",
  "Interstellar Desk Plant": "On kill, plant a healing fruit seed that grows into a plant after 5 seconds. The plant heals for 5% of maximum health every 0.5 second to all allies within 10m (+5.0m per stack). Lasts 10 seconds.",
  "Item Scrap, Red": "Does nothing. Prioritized when used with 3D Printers.",
  "Laser Scope": "Critical Strikes deal an additional 100% damage (+100% per stack).",
  "N'kuhana's Opinion": "Store 100% (+100% per stack) of healing as Soul Energy. After your Soul Energy reaches 10% of your maximum health, fire a skull that deals 250% of your Soul Energy as damage.",
  "Networked Suffering": "Infect up to 4 (+2 per stack) enemies with a computer virus that duplicates 50% of all damage taken and sends it to a global damage pool. Every 3 seconds, ALL infected enemies suffer 100% pooled damage.",
  "Orphaned Core": "Gain a friendly Solus unit that launches itself at enemies for 400% (+400% per stack) damage. The unit inherits your movement speed items and deals more damage the faster it moves. The unit can be pet to cleanse negative effects. Recharges after 15 seconds.",
  "Pocket I.C.B.M.": "All missile items and equipment fire an additional 2 missiles. Increase missile damage by 0% (+50% per stack)",
  "Rejuvenation Rack": "Heal +100% (+100% per stack) more.",
  "Resonance Disc": "Killing 4 enemies in 7 seconds charges the Resonance Disc. The disc launches itself toward a target for 300% base damage (+300% per stack), piercing all enemies it doesn't kill, and then explodes for 1000% base damage (+1000% per stack). Returns to the user, striking all enemies along the way for 300% base damage (+300% per stack).",
  "Runic Lens": "3% chance on hit to call a meteor strike, dealing 2000% base damage. Every 100% attack damage dealt increase the activation chance by 3% (+3% per stack) and damage by 150% (+50% per stack).",
  "Sentient Meat Hook": "20% (+20% per stack) chance on hit to fire homing hooks at up to 10 (+5 per stack) enemies for 100% TOTAL damage.",
  "Shattering Justice": "After hitting an enemy 5 times, reduce their armor by 60 for 8 (+8 per stack) seconds.",
  "Sonorous Whispers": "When a large monster is killed it will always drop an item. All elites have a 4% chance of dropping an item (+1% per stack).",
  "Soulbound Catalyst": "Kills reduce equipment cooldown by 4s (+2s per stack).",
  "Spare Drone Parts": "Gain Col. Droneman. Drones gain +50% (+50% per stack) attack speed and cooldown reduction. Drones gain 10% chance to fire a missile on hit, dealing 300% TOTAL damage. Drones gain an automatic chain gun that deals 6x100% damage, bouncing to 2 enemies.",
  "Substandard Duplicator": "Picking up an item gives you a temporary copy of itself. Temporary items last an additional 10 (+10 per stack) seconds.",
  "Symbiotic Scorpion": "100% chance on hit to reduce armor by 2 (+2 per stack) permanently.",
  "Unstable Tesla Coil": "Fire out lightning that hits 3 (+2 per stack) enemies for 200% base damage every 0.5s. The Tesla Coil switches off every 10 seconds.",
  "Wake of Vultures": "Gain the power of any killed elite monster for 8s (+5s per stack).",
  "War Bonds": "During boss events, 5 missiles bombard the area, dealing 2.5% (+2.5% per stack) of boss' Max Health in damage. Before the boss event, gain additional missiles, up to a maximum of 20 (+5 per stack), per 50 gold gained. Gold requirement scales over time.",
  
  // Items Boss
  "Artifact Key": "A stone shard with immense power.",
  "Charged Perforator": "10% chance on hit to down a lightning strike, dealing 500% (+500% per stack) damage.",
  "Defense Nucleus": "Killing elite monsters spawns an Alpha Construct with bonus 300% damage and 300% health. Limited to 4 (+4 per stack).",
  "Empathy Cores": "Every 30 seconds, summon two Solus Probes that gain +100% (+100% per stack) damage per ally on your team.",
  "Encrypted Cerebellum": "Contains encrypted remnants of the Collective network. Needs to be decrypted before it can be returned.",
  "Exposed Cerebellum": "A swarming data nexus representing the Collective network. Can be given to a powerful entity.",
  "Faulty Conductor": "Every 15 (-20% per stack) seconds, release a wave of electricity that energizes nearby allies for 7 seconds. Energized allies gain +30% attack and movement speed, and ALWAYS land critical strikes with electric items and attacks.",
  "Functional Coupler": "Hold 1 additional equipment (+1 per stack). Press the interact and equipment buttons to cycle through held equipment.",
  "Genesis Loop": "Falling below 25% health causes you to explode, dealing 6000% base damage. Recharges every 30 / (2 +1 per stack) seconds.",
  "Halcyon Seed": "Summon Aurelionite during the teleporter event. It has 100% (+50% per stack) damage and 100% (+100% per stack) health.",
  "Irradiant Pearl": "Increases ALL stats by 10% (+10% per stack).",
  "Item Scrap, Yellow": "Does nothing. Prioritized when used with 3D Printers.",
  "Little Disciple": "Fire a tracking wisp for 300% (+300% per stack) damage. Fires every 1.6 seconds while sprinting. Fire rate increases with movement speed.",
  "Mired Urn": "While in combat, the nearest 1 (+1 per stack) enemies to you within 13m will be 'tethered' to you, dealing 100% damage per second, applying tar, and healing you for 100% of the damage dealt.",
  "Molten Perforator": "10% chance on hit to call forth 3 magma balls from an enemy, dealing 300% (+300% per stack) damage each.",
  "Pearl": "Increases maximum health by 10% (+10% per stack).",
  "Planula": "Heal from incoming damage for 15 (+15 per stack).",
  "Prison Matrix": "Gain +50% armor. Can be placed in a Matrix Terminal.",
  "Queen's Gland": "Every 30 seconds, summon a Beetle Guard with bonus 300% damage and 100% health. Can have up to 1 (+1 per stack) Guards at a time.",
  "Sentry Key": "Gain +15% move speed. Can be placed in a Sentry Terminal or used for decryption.",
  "Shatterspleen": "Gain 5% critical chance. Critical Strikes bleed enemies for 240% base damage. Bleeding enemies explode on death for 400% (+400% per stack) damage, plus an additional 15% (+15% per stack) of their maximum health.",
  "Titanic Knurl": "Increase maximum health by 40 (+40 per stack) and base health regeneration by +1.6 hp/s (+1.6 hp/s per stack).",
  
  // Items Lunar
  "Beads of Fealty": "Seems to do nothing... but...",
  "Brittle Crown": "30% chance on hit to gain 2 (+2 per stack) gold. Scales over time. Lose gold on taking damage equal to 100% (+100% per stack) of the maximum health percentage you lost.",
  "Corpsebloom": "Heal +100% (+100% per stack) more. All healing is applied over time. Can heal for a maximum of 10% (-50% per stack) of your health per second.",
  "Defiant Gouge": "Using a Shrine summons enemies (stronger per stack) nearby. Scales over time.",
  "Egocentrism": "Every 3 (-50% per stack) seconds, gain an orbiting bomb that detonates on impact for 360% damage, up to a maximum of 3 bombs (+1 per stack). Every 60 seconds, a random item is converted into this item.",
  "Essence of Heresy": "Replace your Special Skill with Ruin. Dealing damage adds a stack of Ruin for 10 (+10 per stack) seconds. Activating the skill detonates all Ruin stacks at unlimited range, dealing 300% damage plus 120% damage per stack of Ruin. Recharges after 8 (+8 per stack) seconds.",
  "Eulogy Zero": "Items have a 5% (+5% per stack) chance to become a Lunar item instead.",
  "Focused Convergence": "Teleporters charge 30% (+30% per stack) faster, but the size of the Teleporter zone is 50% (-50% per stack) smaller.",
  "Gesture of the Drowned": "Reduce Equipment cooldown by 50% (+15% per stack). Forces your Equipment to activate whenever it is off cooldown.",
  "Hooks of Heresy": "Replace your Secondary Skill with Slicing Maelstrom. Charge up a projectile that deals 875% damage per second to nearby enemies, exploding after 3 seconds to deal 700% damage and root enemies for 3 (+3 per stack) seconds. Recharges after 5 (+5 per stack) seconds.",
  "Light Flux Pauldron": "Decrease skill cooldowns by 50% (+50% per stack). Decrease attack speed by 50% (+50% per stack).",
  "Longstanding Solitude": "On level up gain a free unlock for the next purchase (+1 free unlock per item stack) but all gold is converted to experience. Anything that costs gold is increased by 50% (+50% per item stack)",
  "Mercurial Rachis": "Creates a Ward of Power in a random location nearby that buffs both enemies and allies within 16m (+50% per stack), causing them to deal +50% damage.",
  "Neutronium Weight": "Reduces your stats while in combat, but send this item to an enemy on hit. On death, this item will be sent to its holder's killer. Reduces damage by 30% (+10% per stack), attack speed by 30% (+10% per stack), movement speed by 30% (+10% per stack), and armor by 35 (+15 per stack).",
  "Purity": "All skill cooldowns are reduced by 2 (+1 per stack) seconds. All random effects are rolled +1 (+1 per stack) times for an unfavorable outcome.",
  "Shaped Glass": "Increase base damage by 100% (+100% per stack). Reduce maximum health by 50% (+50% per stack).",
  "Stone Flux Pauldron": "Increase max health by 100% (+100% per stack). Reduce movement speed by 50% (+50% per stack).",
  "Strides of Heresy": "Replace your Utility Skill with Shadowfade. Fade away, becoming intangible and gaining +30% movement speed. Heal for 18.2% (+18.2% per stack) of your maximum health. Lasts 3 (+3 per stack) seconds.",
  "Transcendence": "Convert all but 1 health into regenerating shields. Gain 50% (+25% per stack) maximum health.",
  "Visions of Heresy": "Replace your Primary Skill with Hungering Gaze. Fire a flurry of tracking shards that detonate after a delay, dealing 120% base damage. Hold up to 12 charges (+12 per stack) that reload after 2 seconds (+2 per stack).",
  
  // Items Void
  "Benthic Bloom": "Upgrades 3 (+3 per stack) random items to items of the next higher rarity at the start of each stage. Corrupts all 57 Leaf Clovers.",
  "Encrusted Key": "A hidden cache containing an item (60%/30%/10%) will appear in a random location on each stage. Opening the cache consumes this item. Corrupts all Rusted Keys.",
  "Lost Seer's Lenses": "Your attacks have a 0.5% (+0.5% per stack) chance to instantly kill a non-Boss enemy. Corrupts all Lens-Maker's Glasses.",
  "Lysate Cell": "Add +1 (+1 per stack) charge of your Special skill. Reduces Special skill cooldown by 33%. Corrupts all Fuel Cells.",
  "Needletick": "10% (+10% per stack) chance to collapse an enemy for 400% base damage. Corrupts all Tri-Tip Daggers.",
  "Newly Hatched Zoea": "Every 60 (-50% per stack) seconds, gain a random Void ally. Can have up to 1 (+1 per stack) allies at a time. Corrupts all yellow items.",
  "Plasma Shrimp": "Gain a shield equal to 10% of your maximum health. While you have a shield, hitting an enemy fires a missile that deals 40% (+40% per stack) TOTAL damage. Corrupts all AtG Missile Mk. 1s.",
  "Pluripotent Larva": "Upon death, this item will be consumed and you will return to life with 3 seconds of invulnerability, and all of your items that can be corrupted will be. Corrupts all Dio's Best Friends.",
  "Polylute": "25% chance to fire lightning for 60% TOTAL damage up to 3 (+3 per stack) times. Corrupts all Ukuleles.",
  "Safer Spaces": "Blocks incoming damage once. Recharges after 15 seconds (-10% per stack) Corrupts all Tougher Times.",
  "Singularity Band": "Hits that deal more than 400% damage also fire a black hole that draws enemies within 15m into its center. Lasts 5 seconds before collapsing, dealing 100% (+100% per stack) TOTAL damage. Recharges every 20 seconds. Corrupts all Runald's and Kjaro's Bands.",
  "Tentabauble": "5% (+5% per stack) chance on hit to root enemies for 1s (+1s per stack). Corrupts all Chronobaubles.",
  "Voidsent Flame": "Upon hitting an enemy at full health, spawn a lava pillar in a 12m (+2.4m per stack) radius for 260% (+156% per stack) base damage. Corrupts all Will-o'-the-wisps.",
  "Weeping Fungus": "Heals for 2% (+2% per stack) of your health every second while sprinting. Corrupts all Bustling Fungi.",
  
  // Equipment Items
  "Blast Shower": "Cleanse all negative effects. Includes debuffs, damage over time, and nearby projectiles. Cooldown: 20s",
  "Deus Ex Machina": "Briefly enter a countering stance that lets you parry any and ALL damage. A successful parry nullifies incoming damage, reduces your equipment cooldown by 75%, and grants Blessing, causing your next attack to ALWAYS activate your on-hit effects. Cooldown: 60s",
  "Disposable Missile Launcher": "Fire a swarm of 12 missiles that deal 12x300% damage. Cooldown: 45s",
  "Eccentric Vase": "Create a quantum tunnel of up to 1000m in length. Lasts 30 seconds. Cooldown: 45s",
  "Executive Card": "Whenever you make a gold purchase, get 10% of the spent gold back. If the purchase is a multishop terminal, the other terminals will remain open. Cooldown: 0.1s",
  "Foreign Fruit": "Instantly heal for 50% of your maximum health. Cooldown: 45s",
  "Forgive Me Please": "Throw a cursed doll out that triggers any On-Kill effects you have every 1 second for 8 seconds. Cooldown: 45s",
  "Fuel Array": "Looks like it could power something. EXTREMELY unstable...",
  "Gnarled Woodsprite": "Gain a Woodsprite follower that heals for 1.5% of your maximum health/second. Can be sent to an ally to heal them for 10% of their maximum health. Cooldown: 15s",
  "Goobo Jr.": "Spawn a gummy clone that has 300% damage and 300% health. Expires in 30 seconds. Cooldown: 100s",
  "Gorag's Opus": "All allies enter a frenzy for 7 seconds. Increases movement speed by 50% and attack speed by 100%. Cooldown: 45s",
  "Jade Elephant": "Gain 500 armor for 5 seconds. Cooldown: 45s",
  "Milky Chrysalis": "Sprout wings and fly for 15 seconds. Gain +20% movement speed for the duration. Cooldown: 60s",
  "Molotov (6-Pack)": "Throw 6 molotov cocktails that ignites enemies for 500% base damage. Each molotov leaves a burning area for 200% damage per second. Cooldown: 45s",
  "Ocular HUD": "Gain +100% Critical Strike Chance for 8 seconds. Cooldown: 60s",
  "Preon Accumulator": "Fires preon tendrils, zapping enemies within 35m for up to 600% damage/second. On contact, detonate in an enormous 20m explosion for 4000% damage. Cooldown: 140s",
  "Primordial Cube": "Fire a black hole that draws enemies within 30m into its center. Lasts 10 seconds. Cooldown: 60s",
  "Radar Scanner": "Reveal all interactables within 500m for 10 seconds. Cooldown: 45s",
  "Recycler": "Transform an Item or Equipment into a different one. Can only be converted into the same tier one time. Cooldown: 45s",
  "Remote Caffeinator": "Request an Eclipse Zero Vending Machine from the UES Safe Travels. Delivery guaranteed in 5 seconds, dealing 2000% damage. Heal up to 3 targets for 25% of their maximum health. Cooldown: 60s",
  "Royal Capacitor": "Call down a lightning strike on a targeted monster, dealing 3000% damage and stunning nearby monsters. Cooldown: 20s",
  "Sawmerang": "Throw three large saw blades that slice through enemies for 3x400% damage. Also deals an additional 3x100% damage per second while bleeding enemies. Can strike enemies again on the way back. Cooldown: 45s",
  "Seed of Life": "Revives the user when killed or dead allies on activation. Consumed on use. Cooldown: 60s",
  "Seed of Life (Consumed)": "On activation places a sprout that drops healing orbs. Cooldown: 15s",
  "Super Massive Leech": "Heal for 20% of the damage you deal. Lasts 8 seconds. Cooldown: 60s",
  "The Back-up": "Call 4 Strike Drones to fight for you. Lasts 25 seconds. Cooldown: 100s",
  "The Crowdfunder": "Fires a continuous barrage that deals 100% damage per bullet. Costs $1 per bullet. Cost increases over time.",
  "Trophy Hunter's Tricorn": "Execute any enemy capable of spawning a unique reward, and it will drop that item. Equipment is consumed on use. Cooldown: 0s",
  "Trophy Hunter's Tricorn (Consumed)": "Looks kinda cool, but that's about it. Cooldown: 60s",
  "Volcanic Egg": "Turn into a draconic fireball for 5 seconds. Deal 500% damage on impact. Detonates at the end for 800% damage. Cooldown: 30s",
  "Effigy of Grief": "ALL characters within are slowed by 50% and have their armor reduced by 20. Can place up to 5. Cooldown: 15s",
  "Glowing Meteorite": "Rain meteors from the sky, damaging ALL characters for 600% damage per blast. Lasts 20 seconds. Cooldown: 140s",
  "Helfire Tincture": "Ignite ALL characters within 15m for 12s. Deal 5% of your maximum health/second as burning as damage. The burn is 0.5x stronger on yourself, 0.25x stronger on allies, and 24x stronger on enemies. Cooldown: 45s",
  "Spinel Tonic": "Drink the Tonic, gaining a boost for 20 seconds. Increases damage by +100%. Increases attack speed by +70%. Increases armor by +20. Increases maximum health by +50%. Increases passive health regeneration by +300%. Increases movespeed by +30%. When the Tonic wears off, you have a 20% chance to gain a Tonic Affliction, reducing all of your stats by -5% (-5% per stack). Cooldown: 60s",
}

// Items Common en orden
const COMMON_ITEMS = [
  "Armor-Piercing Rounds",
  "Backup Magazine",
  "Bison Steak",
  "Bolstering Lantern",
  "Bundle of Fireworks",
  "Bustling Fungus",
  "Cautious Slug",
  "Chronic Expansion",
  "Crowbar",
  "Delicate Watch",
  "Eclipse Lite",
  "Elusive Antlers",
  "Empty Bottle",
  "Energy Drink",
  "Focus Crystal",
  "Gasoline",
  "Hiker's Boots",
  "Item Scrap, White",
  "Lens-Maker's Glasses",
  "Medkit",
  "Mocha",
  "Monster Tooth",
  "Oddly-shaped Opal",
  "Paul's Goat Hoof",
  "Personal Shield Generator",
  "Power Elixir",
  "Repulsion Armor Plate",
  "Roll of Pennies",
  "Rusted Key",
  "Soldier's Syringe",
  "Sticky Bomb",
  "Stun Grenade",
  "Topaz Brooch",
  "Tougher Times",
  "Tri-Tip Dagger",
  "Warbanner",
  "Warped Echo"
]

// Items Uncommon en orden
const UNCOMMON_ITEMS = [
  "AtG Missile Mk. 1",
  "Bandolier",
  "Berzerker's Pauldron",
  "Box of Dynamite",
  "Breaching Fin",
  "Chance Doll",
  "Chronobauble",
  "Collector's Compulsion",
  "Death Mark",
  "Faraday Spur",
  "Fuel Cell",
  "Ghor's Tome",
  "Harvester's Scythe",
  "Hopoo Feather",
  "Hunter's Harpoon",
  "Ignition Tank",
  "Infusion",
  "Item Scrap, Green",
  "Kinetic Dampener",
  "Kjaro's Band",
  "Leeching Seed",
  "Lepton Daisy",
  "Luminous Shot",
  "Noxious Thorn",
  "Old Guillotine",
  "Old War Stealthkit",
  "Prayer Beads",
  "Predatory Instincts",
  "Razorwire",
  "Red Whip",
  "Regenerating Scrap",
  "Rose Buckler",
  "Runald's Band",
  "Sale Star",
  "Shipping Request Form",
  "Shuriken",
  "Squid Polyp",
  "Ukulele",
  "Unstable Transmitter",
  "War Horn",
  "Wax Quail",
  "Will-o'-the-wisp"
]

// Items Legendary en orden
const LEGENDARY_ITEMS = [
  "57 Leaf Clover",
  "Aegis",
  "Alien Head",
  "Ben's Raincoat",
  "Bottled Chaos",
  "Brainstalks",
  "Brilliant Behemoth",
  "Ceremonial Dagger",
  "Defensive Microbots",
  "Dio's Best Friend",
  "Electric Boomerang",
  "Frost Relic",
  "Growth Nectar",
  "H3AD-5T v2",
  "Happiest Mask",
  "Hardlight Afterburner",
  "Interstellar Desk Plant",
  "Item Scrap, Red",
  "Laser Scope",
  "N'kuhana's Opinion",
  "Networked Suffering",
  "Orphaned Core",
  "Pocket I.C.B.M.",
  "Rejuvenation Rack",
  "Resonance Disc",
  "Runic Lens",
  "Sentient Meat Hook",
  "Shattering Justice",
  "Sonorous Whispers",
  "Soulbound Catalyst",
  "Spare Drone Parts",
  "Substandard Duplicator",
  "Symbiotic Scorpion",
  "Unstable Tesla Coil",
  "Wake of Vultures",
  "War Bonds"
]

// Items Boss en orden
const BOSS_ITEMS = [
  "Artifact Key",
  "Charged Perforator",
  "Defense Nucleus",
  "Empathy Cores",
  "Encrypted Cerebellum",
  "Exposed Cerebellum",
  "Faulty Conductor",
  "Functional Coupler",
  "Genesis Loop",
  "Halcyon Seed",
  "Irradiant Pearl",
  "Item Scrap, Yellow",
  "Little Disciple",
  "Mired Urn",
  "Molten Perforator",
  "Pearl",
  "Planula",
  "Prison Matrix",
  "Queen's Gland",
  "Sentry Key",
  "Shatterspleen",
  "Titanic Knurl"
]

// Items Lunar en orden
const LUNAR_ITEMS = [
  "Beads of Fealty",
  "Brittle Crown",
  "Corpsebloom",
  "Defiant Gouge",
  "Egocentrism",
  "Essence of Heresy",
  "Eulogy Zero",
  "Focused Convergence",
  "Gesture of the Drowned",
  "Hooks of Heresy",
  "Light Flux Pauldron",
  "Longstanding Solitude",
  "Mercurial Rachis",
  "Neutronium Weight",
  "Purity",
  "Shaped Glass",
  "Stone Flux Pauldron",
  "Strides of Heresy",
  "Transcendence",
  "Visions of Heresy"
]

// Items Void en orden
const VOID_ITEMS = [
  "Benthic Bloom",
  "Encrusted Key",
  "Lost Seer's Lenses",
  "Lysate Cell",
  "Needletick",
  "Newly Hatched Zoea",
  "Plasma Shrimp",
  "Pluripotent Larva",
  "Polylute",
  "Safer Spaces",
  "Singularity Band",
  "Tentabauble",
  "Voidsent Flame",
  "Weeping Fungus"
]

// Función de prueba para verificar que los items comunes existen
const verifyCommonItems = () => {
  console.log('=== VERIFICACIÓN DE ITEMS COMUNES ===')
  COMMON_ITEMS.forEach((name, index) => {
    console.log(`${index + 1}. ${name}`)
  })
}

// Función para colorear palabras clave en las descripciones
const highlightKeywords = (text) => {
  if (!text) return text
  
  // Función auxiliar para verificar si estamos dentro de un tag HTML
  const isInsideTag = (str, index) => {
    const before = str.substring(0, index)
    const lastOpen = before.lastIndexOf('<')
    const lastClose = before.lastIndexOf('>')
    return lastOpen > lastClose
  }
  
  let processed = text
  
  // Primero, poner en cursiva el texto entre paréntesis
  processed = processed.replace(/\(([^)]+)\)/g, (match, content, offset) => {
    if (isInsideTag(processed, offset)) return match
    return `<em style="font-style: italic; opacity: 0.9;">(${content})</em>`
  })
  
  // Palabras clave con sus colores
  const keywords = [
    // Verde - Healing/Health
    { pattern: /\b(heal|heals|healing|health|regeneration|regenerates|hp)\b/gi, color: '#4ade80', className: 'keyword-heal' },
    // Rojo - Attack/Damage
    { pattern: /\b(attack|attacks|damage|damages|damaging|deal|deals|dealing|strike|strikes|striking|critically|crit|bleed|bleeds|bleeding|bomb|bombs|detonating|ignites|burn|burns|burning)\b/gi, color: '#f87171', className: 'keyword-attack' },
    // Azul - Speed/Movement
    { pattern: /\b(speed|movement|sprint|moves|moving|movement speed|sprint speed|attack speed)\b/gi, color: '#60a5fa', className: 'keyword-speed' },
    // Amarillo - Buffs/Stats
    { pattern: /\b(increase|increases|increasing|gain|gains|gaining|improve|improves|improving|boost|boosts|boosting|strengthen|strengthens|strengthening|barrier|barriers|shield|shields|armor)\b/gi, color: '#fbbf24', className: 'keyword-buff' },
    // Cyan - Cooldown/Skills
    { pattern: /\b(cooldown|skill|skills|charge|charges|secondary|primary|utility|special)\b/gi, color: '#22d3ee', className: 'keyword-skill' },
    // Púrpura - Debuffs/Status
    { pattern: /\b(stun|stuns|stunning|slow|slows|slowing|reduce|reduces|reducing|block|blocks|blocking)\b/gi, color: '#a78bfa', className: 'keyword-debuff' },
  ]
  
  // Aplicar colores a palabras clave
  keywords.forEach(({ pattern, color, className }) => {
    processed = processed.replace(pattern, (match, offset) => {
      if (isInsideTag(processed, offset)) return match
      return `<span class="${className}" style="color: ${color}; font-weight: 600;">${match}</span>`
    })
  })
  
  // Resaltar porcentajes
  processed = processed.replace(/([+\-]?\d+%)/g, (match, p1, offset) => {
    if (isInsideTag(processed, offset)) return match
    return `<span style="color: #fb923c; font-weight: 700;">${match}</span>`
  })
  
  // Resaltar números con unidades (20m, 5s, 100hp, etc.)
  processed = processed.replace(/\b(\d+)(m|s|hp|hp\/s|seconds?|meters?)\b/gi, (match, num, unit, offset) => {
    if (isInsideTag(processed, offset)) return match
    return `<span style="color: #fb923c; font-weight: 700;">${num}</span>${unit}`
  })
  
  // Resaltar números solos (evitando los que ya están procesados)
  processed = processed.replace(/\b(\d+)\b/g, (match, num, offset, fullString) => {
    if (isInsideTag(processed, offset)) return match
    const after = fullString.substring(offset + match.length)
    const before = fullString.substring(0, offset)
    // Evitar si es parte de un porcentaje o tiene unidad después
    if (after.match(/^[%mshp\/]/) || before.match(/%$/)) return match
    return `<span style="color: #fb923c; font-weight: 700;">${match}</span>`
  })
  
  return processed
}

// Función para obtener todas las imágenes disponibles
const getImageFiles = () => {
  // Lista completa de nombres de archivos de imágenes
  const allImageNames = [
    "57 Leaf Clover", "Aegis", "Alien Head", "Ancestral Incubator", "Armor-Piercing Rounds",
    "Artifact Key", "AtG Missile Mk. 1", "Backup Magazine", "Bandolier", "Beads of Fealty",
    "Ben's Raincoat", "Benthic Bloom", "Berzerker's Pauldron", "Bison Steak", "Bottled Chaos",
    "Brainstalks", "Brilliant Behemoth", "Brittle Crown", "Bundle of Fireworks", "Bustling Fungus",
    "Cautious Slug", "Ceremonial Dagger", "Chance Doll", "Charged Perforator", "Chronobauble",
    "Corpsebloom", "Crowbar", "Death Mark", "Defense Nucleus", "Defensive Microbots",
    "Defiant Gouge", "Delicate Watch (Broken)", "Delicate Watch", "Dio's Best Friend (Consumed)",
    "Dio's Best Friend", "Egocentrism", "Elusive Antlers", "Empathy Cores", "Empty Bottle",
    "Encrusted Key", "Energy Drink", "Essence of Heresy", "Eulogy Zero", "Focus Crystal",
    "Focused Convergence", "Frost Relic", "Fuel Cell", "Gasoline", "Genesis Loop",
    "Gesture of the Drowned", "Ghor's Tome", "H3AD-5T v2", "Halcyon Seed", "Happiest Mask",
    "Hardlight Afterburner", "Harvester's Scythe", "Hooks of Heresy", "Hopoo Feather",
    "Hunter's Harpoon", "Ignition Tank", "Infusion", "Interstellar Desk Plant", "Irradiant Pearl",
    "Item Scrap, Green", "Item Scrap, Red", "Item Scrap, White", "Item Scrap, Yellow",
    "Kjaro's Band", "Laser Scope", "Leeching Seed", "Lens-Maker's Glasses", "Lepton Daisy",
    "Light Flux Pauldron", "Little Disciple", "Lost Seer's Lenses", "Lysate Cell", "Medkit",
    "Mercurial Rachis", "Mired Urn", "Mocha", "Molten Perforator", "Monster Tooth",
    "N'kuhana's Opinion", "Needletick", "Oddly-shaped Opal", "Old Guillotine", "Old War Stealthkit",
    "Paul's Goat Hoof", "Pearl", "Personal Shield Generator", "Planula", "Plasma Shrimp",
    "Pluripotent Larva (Consumed)", "Pluripotent Larva", "Pocket I.C.B.M.", "Polylute",
    "Power Elixir", "Predatory Instincts", "Purity", "Queen's Gland", "Razorwire",
    "Red Whip", "Regenerating Scrap (Consumed)", "Rejuvenation Rack",
    "Repulsion Armor Plate", "Resonance Disc", "Roll of Pennies", "Rose Buckler", "Runald's Band",
    "Rusted Key", "Safer Spaces (Consumed)", "Safer Spaces", "Sentient Meat Hook", "Shaped Glass",
    "Shattering Justice", "Shatterspleen", "Shipping Request Form", "Shuriken", "Singularity Band",
    "Soldier's Syringe", "Soulbound Catalyst", "Spare Drone Parts", "Squid Polyp", "Sticky Bomb",
    "Stone Flux Pauldron", "Strides of Heresy", "Stun Grenade", "Symbiotic Scorpion", "Tentabauble",
    "Titanic Knurl", "Topaz Brooch", "Tougher Times", "Transcendence", "Tri-Tip Dagger",
    "Ukulele", "Unstable Tesla Coil", "Unstable Transmitter (Consumed)", "Visions of Heresy",
    "Voidsent Flame", "Wake of Vultures", "War Horn", "Warbanner", "Wax Quail",
    "Weeping Fungus", "Will-o'-the-wisp"
  ]
  
  // Separar items por rareza
  const commonItems = []
  const uncommonItems = []
  const legendaryItems = []
  const bossItems = []
  const lunarItems = []
  const voidItems = []
  const otherItems = []
  
  allImageNames.forEach(name => {
    const isCommon = COMMON_ITEMS.includes(name)
    const isUncommon = UNCOMMON_ITEMS.includes(name)
    const isLegendary = LEGENDARY_ITEMS.includes(name)
    const isBoss = BOSS_ITEMS.includes(name)
    const isLunar = LUNAR_ITEMS.includes(name)
    const isVoid = VOID_ITEMS.includes(name)
    const item = {
      id: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      name,
      imagePath: `/images/${name}.png`,
      rarity: getRarity(name),
      description: COMMON_ITEMS_DESCRIPTIONS[name] || '',
      locked: false // Temporalmente todos desbloqueados para debug
    }
    
    if (isCommon) {
      commonItems.push(item)
    } else if (isUncommon) {
      uncommonItems.push(item)
    } else if (isLegendary) {
      legendaryItems.push(item)
    } else if (isBoss) {
      bossItems.push(item)
    } else if (isLunar) {
      lunarItems.push(item)
    } else if (isVoid) {
      voidItems.push(item)
    } else {
      otherItems.push(item)
    }
  })
  
  // Ordenar items según el orden especificado
  const sortedCommonItems = COMMON_ITEMS
    .map(name => commonItems.find(item => item.name === name))
    .filter(Boolean)
  
  const sortedUncommonItems = UNCOMMON_ITEMS
    .map(name => uncommonItems.find(item => item.name === name))
    .filter(Boolean)
  
  const sortedLegendaryItems = LEGENDARY_ITEMS
    .map(name => legendaryItems.find(item => item.name === name))
    .filter(Boolean)
  
  const sortedBossItems = BOSS_ITEMS
    .map(name => bossItems.find(item => item.name === name))
    .filter(Boolean)
  
  const sortedLunarItems = LUNAR_ITEMS
    .map(name => lunarItems.find(item => item.name === name))
    .filter(Boolean)
  
  const sortedVoidItems = VOID_ITEMS
    .map(name => voidItems.find(item => item.name === name))
    .filter(Boolean)
  
  console.log('Items comunes ordenados:', sortedCommonItems.length)
  console.log('Items uncommon ordenados:', sortedUncommonItems.length)
  console.log('Items legendary ordenados:', sortedLegendaryItems.length)
  console.log('Items boss ordenados:', sortedBossItems.length)
  console.log('Items lunar ordenados:', sortedLunarItems.length)
  console.log('Items void ordenados:', sortedVoidItems.length)
  console.log('Items otros:', otherItems.length)
  
  // Retornar Common primero, luego Uncommon, luego Legendary, luego Boss, luego Lunar, luego Void, luego el resto
  const allItems = [...sortedCommonItems, ...sortedUncommonItems, ...sortedLegendaryItems, ...sortedBossItems, ...sortedLunarItems, ...sortedVoidItems, ...otherItems]
  console.log('Total items retornados:', allItems.length)
  return allItems
}

// Función para determinar la rareza basada en el nombre
const getRarity = (name) => {
  // Si está en las listas definidas, usar esa rareza
  if (COMMON_ITEMS.includes(name)) return 'common'
  if (UNCOMMON_ITEMS.includes(name)) return 'uncommon'
  if (LEGENDARY_ITEMS.includes(name)) return 'legendary'
  if (BOSS_ITEMS.includes(name)) return 'boss'
  if (LUNAR_ITEMS.includes(name)) return 'lunar'
  if (VOID_ITEMS.includes(name)) return 'void'
  
  const rareItems = ['57 Leaf Clover', 'Brilliant Behemoth', 'Ceremonial Dagger', 'H3AD-5T v2', 
                     'Happiest Mask', 'Hardlight Afterburner', 'N\'kuhana\'s Opinion', 
                     'Rejuvenation Rack', 'Resonance Disc', 'Sentient Meat Hook', 'Unstable Tesla Coil']
  
  if (rareItems.includes(name)) return 'rare'
  if (name.includes('Scrap') || name.includes('Key') || name.includes('Pearl')) return 'uncommon'
  return 'common'
}

function App() {
  // Verificar items comunes al inicio
  useEffect(() => {
    console.log('🚀 App iniciado')
    verifyCommonItems()
  }, [])
  
  const items = useMemo(() => {
    console.log('🔄 Generando items...')
    const result = getImageFiles()
    console.log('=== ITEMS GENERADOS ===')
    console.log('Total:', result.length)
    const firstFive = result.slice(0, 5)
    console.log('Primeros 5 items:', firstFive.map(i => ({
      name: i.name,
      path: i.imagePath,
      locked: i.locked,
      empty: i.empty,
      hasName: !!i.name
    })))
    return result
  }, [])
  
  // Seleccionar el primer item común desbloqueado por defecto
  const firstUnlockedItem = useMemo(() => {
    const found = items.find(item => !item.locked && !item.empty && item.name)
    console.log('Primer item seleccionado:', found)
    return found || items[0] || null
  }, [items])
  const [selectedItem, setSelectedItem] = useState(firstUnlockedItem)
  const [filterRarity, setFilterRarity] = useState('all') // 'all', 'common', 'uncommon', 'legendary', 'boss', 'lunar', 'void'
  const [keywordFilters, setKeywordFilters] = useState([]) // Array de palabras clave seleccionadas
  const [hoveredItem, setHoveredItem] = useState(null) // Item sobre el que se hace hover
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0, position: 'top' }) // Posición del tooltip
  const [tooltipVisible, setTooltipVisible] = useState(false) // Control de visibilidad para animación
  const [filtersExpanded, setFiltersExpanded] = useState(false) // Estado para colapsar/expandir filtros en móvil
  const positionTimeoutRef = useRef(null) // Ref para el timeout de posición

  // Palabras clave disponibles para filtrar
  const availableKeywords = [
    { key: 'heal', label: 'Heal', icon: '💚' },
    { key: 'attack', label: 'Attack', icon: '⚔️' },
    { key: 'speed', label: 'Speed', icon: '⚡' },
    { key: 'damage', label: 'Damage', icon: '💥' },
    { key: 'cooldown', label: 'Cooldown', icon: '⏱️' },
    { key: 'shield', label: 'Shield', icon: '🛡️' },
    { key: 'crit', label: 'Crit', icon: '🎯' },
    { key: 'armor', label: 'Armor', icon: '🛡️' }
  ]

  // Filtrar items según la rareza y palabras clave
  const filteredItems = useMemo(() => {
    let filtered = items

    // Filtrar por rareza
    if (filterRarity !== 'all') {
      filtered = filtered.filter(item => item.rarity === filterRarity)
    }

    // Filtrar por palabras clave (debe contener TODAS las palabras clave seleccionadas)
    if (keywordFilters.length > 0) {
      filtered = filtered.filter(item => {
        if (!item.description) return false
        const description = item.description.toLowerCase()
        // Verificar que la descripción contenga TODAS las palabras clave seleccionadas
        return keywordFilters.every(keyword => {
          const keywordLower = keyword.toLowerCase()
          // Buscar la palabra completa (no solo como substring)
          return description.includes(keywordLower)
        })
      })
    }

    return filtered
  }, [items, filterRarity, keywordFilters])

  // Toggle de filtro de palabra clave
  const toggleKeywordFilter = (keyword) => {
    setKeywordFilters(prev => {
      if (prev.includes(keyword)) {
        return prev.filter(k => k !== keyword)
      } else {
        return [...prev, keyword]
      }
    })
  }

  // Debug: Verificar items comunes
  useEffect(() => {
    const commonItems = items.filter(item => COMMON_ITEMS.includes(item.name))
    console.log('=== DEBUG ITEMS ===')
    console.log('Total items:', items.length)
    console.log('Items filtrados:', filteredItems.length)
    console.log('Filtro activo:', filterRarity)
    console.log('Items comunes encontrados:', commonItems.length)
  }, [items, filteredItems, filterRarity])

  const handleItemClick = (item) => {
    if (!item.empty && !item.locked) {
      setSelectedItem(item)
    }
  }

  const updateTooltipPosition = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const tooltipWidth = 350 // Ancho estimado del tooltip
    const tooltipHeight = 200 // Alto estimado del tooltip
    const padding = 20
    const gap = 15 // Espacio entre el item y el tooltip
    
    let x = rect.left + rect.width / 2
    let y = rect.top - gap // Posición arriba del item con espacio
    let position = 'top'
    
    // Ajustar horizontalmente si se sale de la pantalla
    if (x + tooltipWidth / 2 > window.innerWidth - padding) {
      x = window.innerWidth - tooltipWidth / 2 - padding
    } else if (x - tooltipWidth / 2 < padding) {
      x = tooltipWidth / 2 + padding
    }
    
    // Si no hay espacio arriba, poner el tooltip abajo
    if (y - tooltipHeight < padding) {
      y = rect.bottom + gap
      position = 'bottom'
    }
    
    // Usar timeout para evitar cambios rápidos de posición
    if (positionTimeoutRef.current) {
      clearTimeout(positionTimeoutRef.current)
    }
    
    positionTimeoutRef.current = setTimeout(() => {
      setTooltipPosition(prev => {
        // Solo actualizar si la posición realmente cambió
        if (prev.position !== position || Math.abs(prev.x - x) > 5 || Math.abs(prev.y - y) > 5) {
          return { x, y, position }
        }
        return prev
      })
    }, 50) // Pequeño delay para suavizar cambios
  }
  
  return (
    <div className="app">
      <div className="header">
        <div className="header-top">
          <h1 className="title">Item & Equipment</h1>
          <button 
            className="filters-toggle"
            onClick={() => setFiltersExpanded(!filtersExpanded)}
            aria-label="Toggle filters"
          >
            {filtersExpanded ? '▲' : '▼'} Filters
          </button>
        </div>
        <div className={`filters-container ${filtersExpanded ? 'expanded' : ''}`}>
          <div className="filter-section">
            <div className="filter-label">Rarity:</div>
            <div className="filter-buttons">
              <button 
                className={`filter-button ${filterRarity === 'all' ? 'active' : ''}`}
                onClick={() => setFilterRarity('all')}
              >
                All
              </button>
              <button 
                className={`filter-button ${filterRarity === 'common' ? 'active' : ''}`}
                onClick={() => setFilterRarity('common')}
              >
                Common
              </button>
              <button 
                className={`filter-button ${filterRarity === 'uncommon' ? 'active' : ''}`}
                onClick={() => setFilterRarity('uncommon')}
              >
                Uncommon
              </button>
              <button 
                className={`filter-button ${filterRarity === 'legendary' ? 'active' : ''}`}
                onClick={() => setFilterRarity('legendary')}
              >
                Legendary
              </button>
              <button 
                className={`filter-button ${filterRarity === 'boss' ? 'active' : ''}`}
                onClick={() => setFilterRarity('boss')}
              >
                Boss
              </button>
              <button 
                className={`filter-button ${filterRarity === 'lunar' ? 'active' : ''}`}
                onClick={() => setFilterRarity('lunar')}
              >
                Lunar
              </button>
              <button 
                className={`filter-button ${filterRarity === 'void' ? 'active' : ''}`}
                onClick={() => setFilterRarity('void')}
              >
                Void
              </button>
            </div>
          </div>
          <div className="filter-section">
            <div className="filter-label">Keywords:</div>
            <div className="keyword-filters">
              {availableKeywords.map(({ key, label, icon }) => (
                <button
                  key={key}
                  className={`keyword-filter-button ${keywordFilters.includes(key) ? 'active' : ''}`}
                  onClick={() => toggleKeywordFilter(key)}
                  title={`Filter items with ${label.toLowerCase()}`}
                >
                  <span className="keyword-icon">{icon}</span>
                  <span className="keyword-label">{label}</span>
                </button>
              ))}
              {keywordFilters.length > 0 && (
                <button
                  className="keyword-filter-button clear-filters"
                  onClick={() => setKeywordFilters([])}
                  title="Clear all keyword filters"
                >
                  ✕ Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="items-grid">
          {filteredItems.length === 0 ? (
            <div style={{ padding: '20px', color: '#fff', textAlign: 'center' }}>
              <p>No hay items para mostrar.</p>
              {filterRarity !== 'all' && <p>Filtro de rareza: {filterRarity}</p>}
              {keywordFilters.length > 0 && (
                <p>Palabras clave: {keywordFilters.join(', ')}</p>
              )}
            </div>
          ) : (
            filteredItems.map((item, index) => {
              if (item.name && !item.empty) {
                const imageSrc = `/images/${item.name}.png`
                
                return (
                  <div
                    key={item.id || `item-${index}`}
                    className={`item-slot ${selectedItem?.id === item.id ? 'selected' : ''} rarity-${item.rarity || 'common'}`}
                    onClick={() => handleItemClick(item)}
                    onMouseEnter={(e) => {
                      setHoveredItem(item)
                      setTooltipVisible(false) // Resetear visibilidad
                      updateTooltipPosition(e)
                      // Mostrar tooltip después de un pequeño delay para suavizar la animación
                      setTimeout(() => {
                        setTooltipVisible(true)
                      }, 100)
                    }}
                    onMouseLeave={() => {
                      setHoveredItem(null)
                      setTooltipVisible(false)
                      if (positionTimeoutRef.current) {
                        clearTimeout(positionTimeoutRef.current)
                      }
                    }}
                    onMouseMove={updateTooltipPosition}
                  >
                    <img 
                      src={imageSrc}
                      alt={item.name || 'Item'}
                      className="item-image"
                      onError={(e) => {
                        console.error('❌ Error cargando:', imageSrc, 'Item:', item.name)
                        const encodedSrc = `/images/${encodeURIComponent(item.name)}.png`
                        if (e.target.src !== window.location.origin + encodedSrc) {
                          e.target.src = encodedSrc
                        }
                      }}
                      onLoad={() => {
                        console.log('✅ Imagen cargada:', item.name)
                      }}
                    />
                  </div>
                )
              }
              return null
            })
          )}
        </div>

        {/* Tooltip que aparece al hacer hover */}
        {hoveredItem && !hoveredItem.empty && !hoveredItem.locked && (
          <div 
            className={`item-tooltip ${tooltipPosition.position === 'bottom' ? 'tooltip-bottom' : 'tooltip-top'} ${tooltipVisible ? 'tooltip-visible' : ''}`}
            style={{
              left: `${tooltipPosition.x}px`,
              top: `${tooltipPosition.y}px`
            }}
          >
            <div className="tooltip-name">{hoveredItem.name}</div>
            {hoveredItem.description && (
              <div 
                className="tooltip-description"
                dangerouslySetInnerHTML={{ __html: highlightKeywords(hoveredItem.description) }}
              />
            )}
            <div className="tooltip-rarity">
              <span className={`rarity-badge rarity-${hoveredItem.rarity}`}>{hoveredItem.rarity}</span>
            </div>
          </div>
        )}

        <div className="item-details-panel">
          {selectedItem && !selectedItem.empty && !selectedItem.locked ? (
            <>
              <div className="item-header">
                <img 
                  src={`/images/${selectedItem.name}.png`}
                  alt={selectedItem.name}
                  className="item-detail-image"
                  onError={(e) => {
                    const encodedSrc = `/images/${encodeURIComponent(selectedItem.name)}.png`
                    if (e.target.src !== window.location.origin + encodedSrc) {
                      e.target.src = encodedSrc
                    }
                  }}
                />
                <div className="item-name">[ {selectedItem.name} ]</div>
              </div>
              {selectedItem.description && (
                <div 
                  className="item-description"
                  dangerouslySetInnerHTML={{ __html: highlightKeywords(selectedItem.description) }}
                />
              )}
              <div className="item-info">
                <p><strong>Rarity:</strong> <span className={`rarity-badge rarity-${selectedItem.rarity}`}>{selectedItem.rarity}</span></p>
              </div>
            </>
          ) : (
            <div className="item-details-empty">
              <p>Selecciona un item para ver sus detalles</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
