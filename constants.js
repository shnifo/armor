// ---------- PERK DATA ----------

export const perkData = {
    STRENGTH: [
        { name: "Big Back", desc: "Gain +1 Heavy limit and Aimed Shots cannot affect your torso." },
        { name: "Action Surge", desc: "Skip your next turn or slay an enemy to take a second Action on you turn." },
        { name: "Blacksmith", desc: "Repairing costs 1 fewer scrap." },
        { name: "Healing Factor", desc: "Remove 1 Injury when you sleep while at full HP." },
        { name: "Harvest Moon", desc: "Harvesting a slain creature has a 50% chance to yield an additional scrap/flesh." },
        { name: "Carnivore", desc: "Heal 10% HP when you consume flesh." },
        { name: "Boomer", desc: "Explosive splash damage splashes to short range with -2 damage." },
        { name: "Hidden Gem", desc: "When you scavenge you also find a heavy junk item valued at 1d6x10c." },
        { name: "Chiropractor", desc: "When you apply an Aimed Shot effect, apply another different Aimed Shot effect" },
        { name: "Built Different", desc: "Your limbs cannot be Crippled." },
        { name: "Saboteur", desc: "All attacks are aimed shots against destructible tiles. Traps you trigger are disarmed instead." },
        { name: "Heavy Metal", desc: "Gain +1 Energy Defense for each heavy weapon you have." }
    ],

    AGILITY: [
        { name: "Specialist", desc: "Deal +1 damage with all attacks using a chosen weapon type." },
        { name: "Sixth Sense", desc: "When you attempt to Sneak or Sprint without attacking, you also gain Defend." },
        { name: "Adrenaline Rush", desc: "When you use Resist on a roll and take a result below a 4, regain Resist. " },
        { name: "Gotta Go Fast", desc: "Sprint moves +1 distance and lets you destroy destructible tiles in melee without an action." },
        { name: "Ninja", desc: "You can attempt to Sneak on any terrain and can still move that turn or while Sneaking." },
        { name: "Guerrilla", desc: "Rubble is instead treated as Cover for you." },
        { name: "Sniper", desc: "Your ranged attacks ignore Cover and Obstructions." },
        { name: "Perfectionist", desc: "Restore Luck and heal 10% HP when you roll a critical success." },
        { name: "Jack of All Trades", desc: "Gain another Background and another Skill with different stats from your first Skill." },
        { name: "Quantum Clip", desc: "Each turn a random ammo type will not be consumed by your weapon attacks." }, // assign each ammo you use a value from 1-6. Roll d6 start of each turn. 
        { name: "Secret Technique", desc: "Aimed shots with a chosen damage type apply its associated ailment." },
        { name: "Gun Fu", desc: "Gain +1 Physical Defense for each enemy in melee range." }
    ],

    ENDURANCE: [
        { name: "Mirror Force", desc: "When you lose HP with Defend or from a crit, the attacker loses the same amount." },
        { name: "Fast Metabolism", desc: "Gain +10 max HP. When ailment stacks on you are halved, they are removed instead." },
        { name: "Acquired Taste", desc: "Treat Corrupted food and drink as Tainted instead." },
        { name: "Second Wind", desc: "Status removal effects are twice as effective when the affected Status is above 5." },
        { name: "All-nighter", desc: "You can scavenge a settlement instead of sleeping." },
        { name: "Glorious Evolution", desc: "Serum lasts two days and suppresses the effects of Statuses above 5." },
        { name: "Radiotherapy", desc: "Heal 10% HP each time you gain one or more Mutation." },
        { name: "Hoarder", desc: "Stackables can now stack to 20 before becoming Heavy." },
        { name: "Perseverance", desc: "After rolling a Stat at 0 or 1, restore Skill." },
        { name: "Stand By Me", desc: "You can bring an ally when you move and can intercept non Aimed Shots against allies." },
        { name: "Divine Intervention", desc: "Influenced Saving Throws can still refresh Influence when choosing the gold die." },
        { name: "Autophagy", desc: "Remove 1 Mutation when you sleep if you did not eat or drink that day." }
    ],

    INTELLIGENCE: [
        { name: "Artisan", desc: "Pristine items have +30% sell value." },
        { name: "Substance Enthusiast", desc: "Heal 10% HP when you use an Addictive item." },
        { name: "Trash to Treasure", desc: "You can use broken items, applying the reversed bonus of their pristine versions." },
        { name: "Discerning Eye", desc: "You can reroll the type of scavenging complication you get once." },
        { name: "Gifted", desc: "You can replace two rolled 1s with a 6." }, 
        { name: "Green Thumb", desc: "You can convert inventory slots into plant-only slots that give the plant +2 yield." },
        { name: "Cyberpunk", desc: "Using Technology when scavenging gives an additional +1 dice to the roll." },
        { name: "Mastermind", desc: "All Influence effects can be used in place of one another." },
        { name: "Rare Hunter", desc: "Gain +1 reroll when scavenging and you can choose from any of your rerolled choices." },
        { name: "Box of Scraps", desc: "You can repair items without a workbench." },
        { name: "Alchemist", desc: "When you repair an Artifact or mutate a weapon, generate 2 tainted water." },
        { name: "Magnetic Field", desc: "Gain +1 Radiation Defense for every 2 Tech items you have." }
    ],

    CHARISMA: [
        { name: "Exalted Flesh", desc: "Gain +1 Injury to harvest your own flesh, generating 2 human flesh." },
        { name: "Do Not Go Gently", desc: "Luck gives 2 dice to rolls using a Stat at 0 or 1." },
        { name: "VIP Member", desc: "Sleeping in a settlement is free and twice as effective." },
        { name: "True Grit", desc: "Resist causes the roll to be a minimum of 3 dice and can be used on other players." },
        { name: "Good Karma", desc: "Gain an additional gold stat. Critical fails now count as regular fails." },
        { name: "Esper", desc: "You can spend HP instead of ammo equal to 40% the ammo's value when attacking with guns." },
        { name: "Vampire", desc: "You can drink the blood of recently slain creatures." }, // grants equivalent effect of flesh for thirst instead of hunger
        { name: "Sane in the Membrane", desc: "Gain immunity to madness and addiction withdrawl only lasts 1 day." },
        { name: "Technophile", desc: "Heal 10% HP when you repair an item using scrap." },
        { name: "Art of the Deal", desc: "Haggling gives items a 10% better buy or sell value." },                                                                                                                                                                                     
        { name: "Oh Baby a Triple", desc: "You can replace any rolled triples with a 6." },
        { name: "Cool Guys Don't Look at Explosions", desc: "Gain +3 Explosive Defense." }
    ]
};

export const backgroundData = [
    { name: "Hunter", desc: "Repairing weapons takes 1 fewer scrap and does not require a roll." },
    { name: "Mechanic", desc: "Repairing armor takes 1 fewer scrap and does not require a roll." },
    { name: "Farmer", desc: "You can purify rations 3:2 (Corrupted → tainted → clean)." },
    { name: "Chef", desc: "You can convert any 2 flesh into 1 Fuel." },
    { name: "Doctor", desc: "You can convert 2 Armor Scraps into 1 Bandage." },
    { name: "Soldier", desc: "You can convert Gun Scraps into Small Rounds and 3 Small Rounds ↔ 2 Large Rounds." },
    { name: "Plumber", desc: "You can purify water 3:2 (Corrupted → tainted → clean)." },
    { name: "Chemist", desc: "You can convert any 3 Medicine into 2 of another Medicine." },
    { name: "Scientist", desc: "You can convert any 3 corrupted items into 1 Serum." },
    { name: "Engineer", desc: "Repairing technology takes 1 fewer scrap and does not require a roll." },
    { name: "Tailor", desc: "You can convert any 3 scrap into 2 of another scrap." },
    { name: "Electrician", desc: "You can convert Tech Scraps into Energy Cells and 3 Energy Cells ↔ 2 Energy Cores." }
];

export const recipeTable = [ //gain a random magazoine on crit scavenge, unlocking the next recipe from that book in order. 
    { book: "Gunsmith Magazine", recipe: "1 Gun Scrap + gun = auto mod: -1 dmg, can attack twice per action" },
    { book: "Gunsmith Magazine", recipe: "1 Gun Scrap + gun = scope mod: Use action to aim down scope. next attack while aiming gains +1 dice and +1 range. " },
    { book: "Gunsmith Magazine", recipe: "1 Armor Scrap + melee/fist = pneumatic mod: +2 dmg, 2 turn cooldown" },
    { book: "Gunsmith Magazine", recipe: "1 Tech Scrap + weapon = Underclock mod: -1 dmg, get an aimed shot on a 5." },
    { book: "Gunsmith Magazine", recipe: "1 Tech Scrap + weapon = Overclock mod: +1 dmg, cannot get aimed shots except from crits. " },
    { book: "Gunsmith Magazine", recipe: "1 Armor Scrap + gun + melee/fist = gunblade mod: -1 dmg to both, combine weapons, can attack with both weapons in same action" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 Armor Scrap = 1 molatov: 9 X Splash+burn, mid, STR, 25c" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 3 water/rations = 3 cleaner water/rations (Corrupted > Tainted > Clean)" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 animal flesh = 1 stimpak" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 mutant flesh = 1 ambrosia" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 human flesh = 1 adrenaline" },
    { book: "Apocalypse Cookbook", recipe: "1 fuel + 1 serum  = 1 panacea: -1 to all statuses, addictive, 30c" },
    { book: "Tinker's Digest", recipe: "Pristine Autojacker + 1 of each scrap = Harness: adds 3 item slots, does not take up inventory slot, 50c" },
    { book: "Tinker's Digest", recipe: "Pristine Hackerator + 1 of each scrap = Scouter: before initiative, learn weapon+armor of 1 enemy, or search any tile to short range, bulky, 50c"},
    { book: "Tinker's Digest", recipe: "Pristine Hammerator + 1 of each scrap = Helmet: +1 all defense, bulky, 50c" },
    { book: "Tinker's Digest", recipe: "Pristine Generator + 1 of each scrap = Stabilizer: +10 max HP, bulky, 50c" },
    { book: "Tinker's Digest", recipe: "Pristine Breatherator + 1 of each scrap = Regulator: heal 10% HP when sleeping, bulky, 50c" },
    { book: "Tinker's Digest", recipe: "Pristine Illuminator + 1 of each scrap = Targeter: +1 dmg with weapons, bulky, 50c" }
];

/// ARMOR & WEAPONS ///
export const armorTable = [ /* crit = Gain random augmented effect. Augments add +50c value. +1 to all defense while pristine.
1. Light: Replenish one Influence on initiative and after being crit
2. Earth: Gain 1 shield after initiative and after being crit
3. Fire: Take an extra action on your first turn after initiative and immediately after being crit
4. Water: Heal 10% after initiative and after being crit
5. Wind: Gain cover against melee attacks and ignore rubble 
6. Dark: Enemies on your tile are considered to be in rubble   */ 
    { roll: 2, text: "Junk armor: +5 def, 60c" }, 
    { roll: 3, text: "Scrap armor: +6 def, 70c" },
    { roll: 4, text: "Leather armor: +7 def, 80c" },
    { roll: 5, text: "Chain armor: +8 def, 90c" },
    { roll: 6, text: "Metal armor: +9 def, 100c" },
    { roll: 7, text: "Plate armor: +10 def, 110c" },
    { roll: 8, text: "Wasteland armor: +12 def, 120c" },
    { roll: 9, text: "Ranger armor: +14 def, 130c" },
    { roll: 10, text: "Combat armor: +16 def, 140c" },
    { roll: 11, text: "Infantry armor: +18 def, 150c" },
    { roll: 12, text: "Assault armor: +20 def, 160c" },
    { roll: 13, text: "Mutant armor: +22 def, 170c" },
    { roll: 14, text: "Paladin armor: +24 def, 180c" },
    { roll: 15, text: "Dragon armor: +26 def, 190c" },
    { roll: 16, text: "Titan armor: +28 def, 200c" }
];

export /* crit = roll from chosen weapon type and then roll augmented effect. Augments add +50c value. +1 damage while pristine.
1. Incendiary: adds burn 
2. Toxic: adds poison 
3. Destructive: converted to explosive splash (or adds +1 splash range)
4. Barbed: adds bleed
5. Cryogenic: adds shock
6. Extended: +1 range */
    const weapons = {
        E1: [[6, "Pistol", "5 P", "small", "mid", "AGI", "30c"],
        [8, "Revolver", "6 P", "small", "mid", "AGI", "40c"],
        [10, "Combat Pistol", "7 P", "small", "mid", "AGI", "50c"],
        [12, "Magnum", "8 P", "small", "mid", "AGI", "60c"],
        [14, "Big Iron", "9 P", "small", "mid", "AGI", "70c"],
        [99, "Deadeye", "10 P", "small", "mid", "AGI", "80c"]],
        E2: [[6, "Taser", "6 N", "cell", "mid", "INT", "40c"],
        [8, "Static Pistol", "7 N", "cell", "mid", "INT", "50c"],
        [10, "Shock Pistol", "8 N", "cell", "mid", "INT", "60c"],
        [12, "Arc Pistol", "9 N", "cell", "mid", "INT", "70c"],
        [14, "Gauss Pistol", "10 N", "cell", "mid", "INT", "80c"],
        [99, "Zeus Pistol", "11 N", "cell", "mid", "INT", "90c"]],
        E3: [[6, "Musket", "7 P", "large", "long", "AGI", "50c"],
        [8, "Carbine", "8 P", "large", "long", "AGI", "70c"],
        [10, "Hunting Rifle", "9 P", "large", "long", "AGI", "90c"],
        [12, "Combat Rifle", "10 P", "large", "long", "AGI", "110c"],
        [14, "Assault Rifle", "11 P", "large", "long", "AGI", "130c"],
        [99, "Furiosa Rifle", "12 P", "large", "long", "AGI", "150c"]],
        E4: [[6, "Pulse Rifle", "2x5 N", "core", "long", "INT", "60c"],
        [8, "Photon Rifle", "2x6 N", "core", "long", "INT", "80c"],
        [10, "Electron Rifle", "2x7 N", "core", "long", "INT", "100c"],
        [12, "Ion Rifle", "2x8 N", "core", "long", "INT", "120c"],
        [14, "Plasma Rifle", "2x9 N", "core", "long", "INT", "140c"],
        [99, "Neutrino Rifle", "2x10 N", "core", "long", "INT", "160c"]],
        E5: [[6, "Boomstick", "3x4 P", "small", "short", "AGI", "50c"],
        [8, "Hunting Shotgun", "3x5 P", "small", "short", "AGI", "60c"],
        [10, "Caravan Shotgun", "3x6 P", "small", "short", "AGI", "70c"],
        [12, "Combat Shotgun", "3x7 P", "small", "short", "AGI", "80c"],
        [14, "Riot Shotgun", "3x8 P", "small", "short", "AGI", "90c"],
        [99, "Invictus Shotgun", "3x9 P", "small", "short", "AGI", "100c"]],
        E6: [[6, "Laser Cutter", "8 N", "cell", "short", "INT", "60c"],
        [8, "Capacitor Gun", "9 N", "cell", "short", "INT", "70c"],
        [10, "Volt Emitter", "10 N", "cell", "short", "INT", "80c"],
        [12, "Plasma Chamber", "11 N", "cell", "short", "INT", "90c"],
        [14, "Gamma Array", "12 N", "cell", "short", "INT", "100c"],
        [99, "Hyperbeam", "13 N", "cell", "short", "INT", "110c"]],
        O1: [[6, "Catapult", "11 X splash + clear terrain next round", "fuel", "extra long", "AGI", "80c"],
        [8, "Trebuchet", "12 X splash + clear terrain next round", "fuel", "extra long", "AGI", "110c"],
        [10, "Ballista", "13 X splash + clear terrain next round", "fuel", "extra long", "AGI", "140c"],
        [12, "Cannon", "14 X splash + clear terrain next round", "fuel", "extra long", "AGI", "170c"],
        [14, "Howitzer", "15 X splash + clear terrain next round", "fuel", "extra long", "AGI", "200c"],
        [99, "Lightbringer", "16 X splash + clear terrain next round", "fuel", "extra long", "AGI", "230c"]],
        O2: [[6, "Hand Mortar", "10 X splash", "fuel", "mid", "AGI", "70c"],
        [8, "Grenade Launcher", "11 X splash", "fuel", "mid", "AGI", "100c"],
        [10, "Stinger", "12 X splash", "fuel", "mid", "AGI", "130c"],
        [12, "Rocket Launcher", "13 X splash", "fuel", "mid", "AGI", "160c"],
        [14, "Bazooka", "14 X splash", "fuel", "mid", "AGI", "190c"],
        [99, "Meteorite", "15 X splash", "fuel", "mid", "AGI", "220c"]],
        O3: [[6, "Weak Melee", "6 P", "-", "melee", "STR", "30c"],
        [8, "Medium Melee", "7 P", "-", "melee", "STR", "50c"],
        [10, "Strong Melee", "8 P", "-", "melee", "STR", "70c"],
        [12, "Powerful Melee", "9 P", "-", "melee", "STR", "90c"],
        [14, "Extreme Melee", "10 P", "-", "melee", "STR", "110c"],
        [99, "Ultimate Melee", "11 P", "-", "melee", "STR", "130c"]],
        O4: [[6, "Brass Knuckles", "2x4 P", "-", "melee", "END", "30c"],
        [8, "Wristblade", "2x5 P", "-", "melee", "END", "50c"],
        [10, "Wolf Jaw", "2x6 P", "-", "melee", "END", "70c"],
        [12, "Piston Glove", "2x7 P", "-", "melee", "END", "90c"],
        [14, "Bear Claw", "2x8 P", "-", "melee", "END", "110c"],
        [99, "Godhand", "2x9 P", "-", "melee", "END", "130c"]],
        O5: [[6, "Jumper Cables", "2x4 X", "-", "melee", "STR", "50c"],
        [8, "Cattle Prod", "2x5 N", "-", "melee", "STR", "70c"],
        [10, "Welding Torch", "2x6 X", "-", "melee", "STR", "90c"],
        [12, "Tesla Coil", "2x7 N", "-", "melee", "STR", "110c"],
        [14, "Lightning Rod", "2x8 X", "-", "melee", "STR", "130c"],
        [99, "Ragnarok", "2x9 N", "-", "melee", "STR", "150c"]],
        O6: [[6, "Shock Glove", "6 N", "-", "melee", "END", "50c"],
        [8, "Whalloper", "7 X", "-", "melee", "END", "70c"],
        [10, "Wire Wraps", "8 N", "-", "melee", "END", "90c"],
        [12, "Kinetic Fist", "9 X", "-", "melee", "END", "110c"],
        [14, "Thermite Glove", "10 N", "-", "melee", "END", "130c"],
        [99, "Firecracker", "11 X", "-", "melee", "END", "150c"]]
    };

export const ammoTable = [ // crit = get ammo of your choice (random grenade tier) and find 1 eldritch knife (pointed tooth with a fleshy handle shaped into a knife)
    { type: "Small Rounds", roll: "1d6+6", cost: 5 }, 
    { type: "Energy Cells", roll: "1d6+4", cost: 10 },  
    { type: "Grenades", roll: "1d6", cost: 0 }, 
    { type: "Fuel", roll: "1d6", cost: 20 }, 
    { type: "Large Rounds", roll: "1d6+4", cost: 10 }, 
    { type: "Energy Cores", roll: "1d6+2", cost: 15 } 
];
export const grenadeTable = [ 
    { max: 6, name: "Scrap Grenade", dmg: "10 X splash", cost: "20c" },
    { max: 8, name: "Gas Grenade", dmg: "11 X splash", cost: "25c" },
    { max: 10, name: "Frag Grenade", dmg: "12 X splash", cost: "30c" },
    { max: 12, name: "Chem Grenade", dmg: "13 X splash", cost: "35c" },
    { max: 14, name: "Nuclear Grenade", dmg: "14 X splash", cost: "40c" },
    { max: 99, name: "Fusion Grenade", dmg: "15 X splash", cost: "45c" }
];

export const rationTypes = ["Armor/Clean", "Gun/Tainted", "Tech/Corrupted"];
//crit workbench: scraps of your choice and a plant. 
//crit water: all waters upgraded 1 tier: corrupted->tainted->clean->healthy, also find 3 eldritch coins (fleshy coin made from a flattened eyeball)
//crit food: all food upgraded 1 tier: corrupted->tainted->clean->healthy, also find 2 eldritch candles (candle made from a fleshy finger)
export const plants = [ // "Generates a resource every time you level up",
    {name: "Sludgeflower", effect: "Generates 3 fuel on level up, bulky, 100c"},
    {name: "Fleshroom", effect: "Generates 3 clean flesh on level up, bulky, 100c"},
    {name: "Meloconut", effect: "Generates 3 clean water on level up, bulky, 100c"},
    {name: "Radovera", effect: "Generates 3 bandage on level up, bulky, 100c"},
    {name: "Agaroot", effect: "Generates 3 resin on level up, bulky, 100c"},
    {name: "Tobacoca", effect: "Generates 3 adrenaline on level up, bulky, 100c"}
];

export const medTable = [ //crit = find chosen med and also find 2d3 Serum (+1 to all rolls for 1 day, addictive, 30c)
    { name: "Bandage", effect: "-1 Injury, +10% HP, 10c" }, //a medicated bandage that promotes healing of minor injuries
    { name: "Resin", effect: "-1 Mutation, +10% HP, 10c" }, //a black sap gathered from mutated trees that emit this substance to fight the mutation
    { name: "Adrenaline", effect: "-1 Fatigue, +10% HP, 10c" }, // a stimulant that reenergizes the body
    { name: "Stimpak", effect: "-2 Injury, +20% HP, Addictive, 10c" }, //an injected concoction that rapidly regenerates damaged cells
    { name: "Ambrosia", effect: "-2 Mutation, +20% HP, Addictive, 10c" }, //the fruit of mutated trees that is much more potent than the resin 
    { name: "D-Tox", effect: "Removes Addiction, +10% HP, 10c" } //a psychoactive drug that instantly breaks the hold of any addictions
];

export const techTable = [ //crit = find chosen tech and also find random alien artifact that you do not have
    { name: "Generator", effect: "portable generator that provides power for electronics, 50c" },
    { name: "Autojacker", effect: "Hydraulic jack for moving heavy and jammed objects, 50c" },
    { name: "Hammerator", effect: "Hand jackhammer for expanding openings or clearing rubble, 50c" },
    { name: "Breatherator", effect: "breathing device For low oxygen or underwater areas, 50c" },
    { name: "Illuminator", effect: "powerful light emitter For dark or foggy areas, 50c" },
    { name: "Hackerator", effect: "hacking device that opens electronic locks and hacks computers, 50c" }
];

//artifacts look like fleshy geometric shapes covered in eyes, mouths, and being cradled by a pair of hands. Assemble all 6 pristine relics to create a ritual circle that will manifest a messenger who will imbue each player with any perk once, ignoring stat limits. 
export const artifacts = [ // "action to use, reduce cost equal to roll. While pristine, -1 HP cost. Crit = trigger twice. Can spend 20 HP to repair, or to mutate a weapon into a CHA rad damage weapon. 
    {name: "Red Artifact", effect: "Cripple a creature, 6 HP, mid, 100c"},
    {name: "Orange Artifact", effect: "Add rubble to a tile, 6 HP, mid, 100c"},
    {name: "Yellow Artifact", effect: "Give a player defend, 6 HP, mid, 100c"},
    {name: "Green Artifact", effect: "Clear a tile, 6 HP, mid, 100c"},
    {name: "Blue Artifact", effect: "Move a creature 1 space, 6 HP, mid, 100c"},
    {name: "Purple Artifact", effect: "Add cover to a tile, 6 HP, mid, 100c"}     
];

// Shop types and their corresponding services offered
export const shopTypes = [
    { name: "Weapons" }, // sells random associated ammo/grenades and will repair weapon for 50c, upgrade: weapons are augmented
    { name: "Armor" }, // will repair armor for 50c, upgrade: armor is augmented
    { name: "Meds" }, // will remove any status, addiction, or heal 10% for 10c, upgrade: also sells 2d3 serum 
    { name: "Tech" }, // sells random scrap roll and will repair tech for 50c, upgrade: also sells an artifact
    { name: "Rations" }, // will purify any ration 1 stage for 5c, upgrade: +1 tier of all rations
    { name: "Water" } // will purify any water 1 stage for 5c, upgrade: +1 tier of all water
];

// === Ruins Table ===
export const RuinsTable = { // abundant = +1 to roll, +1 reroll, and no multi-scavenge penalty
    11: "Office: Scavenges contain a vending machine with hidden 1d6 healthy water for 10c each. Autojacker to open.",
    12: "Mall: Can use illuminator to scavenge again instead of sleeping.",
    13: "Bunker: Scavenged items are pristine.",
    14: "Campground: Contains a map to buried treasure 3 random hexes away containing a treasure chest with 3d6*20c.",
    15: "University: Gain a random perk book. Read instead of sleeping/scavenging 3 times to gain that perk, bulky, 100c. ",
    16: "Factory: Contains a random multitech (heavy, functions as two techs combined)",
    21: "Museum: Contains a random artifact you don't have.",
    22: "Armory: Scavenging armor is abundant.",
    23: "Park: Contains a random large plant. (heavy, +2 yield).",
    24: "Railyard: Generates another Railyard on a corner hex. You can fast travel between cleared Railyards.",
    25: "Library: Order a magazine that arrives on level up",
    26: "Warehouse: Scavenging scrap is abundant.",
    31: "Casino: Scavenges contain slot machines. Spend 30c to make 1d6×10c, can Luck/Resist. Crit = 100c + break, 1 = break. use hackerator to make roll a crit",
    32: "Graveyard: Contains an offering vessel which can accept up to 10 flesh to create from: eldritch knife (5:1), eldritch candle (3:1), or eldritch coin (2:1)",
    33: "Workshop: Scavenging tech is abundant.",
    34: "Missile Silo: Spend 10 of each scrap to fire a nuclear missile at any hex (annihilates towns for -2 morale)",
    35: "Fuel Station: Scavenging here contains pumps with 1d6 fuel each, costs 25c per fuel. Use generator to drain pump",
    36: "Bank: Deposit cash, grows 20% on level up. Withdraw at any bank.",
    41: "Army Base: Scavenging weapons is abundant.",
    42: "Restaurant: Scavenging rations is abundant",
    43: "Quarry: Scavenges contain a heavy ore deposit worth 1d6×20c, can be excavated with a grenade or hammerator.",
    44: "Crashed Ship: Contains an elite max tier aberration that attacks after combat. flees below half hp. 1/6 to attack after any combat with +1 dmg and all def. harvest for augmented biogel (make item augmented)",
    45: "Outpost: Scavenging ammo is abundant.",
    46: "Foundry: Can upgrade one Tinker's Digest crafted item to heavy with doubled effect",
    51: "Stadium: Generates a settlement 3 hexes away from one of three random factions.",
    52: "Observatory: Generates a Ruins from 5 choices 3 hexes away.",
    53: "Airport: Pay 10c per player to fast travel to any cleared hex.",
    54: "Resort: Generates adjacent corrupted lake (+1 Mutation each way) with uninhabited island (+3 to scavenging). use breatherator to avoid Mutation.",
    55: "Subway: Generates another Subway 5 hexes away. You can fast travel between cleared Subways.",
    56: "Laboratory: Contains a random Serum roll.",
    61: "Hospital: Scavenging meds is abundant.",
    62: "Supermarket: Gain +3 rerolls when scavenging.",
    63: "Hotel: Sleeping here grants 'Well Rested' and refreshes all Influence.",
    64: "Construction Yard: Copies the effect of any ruins you have encountered.",
    65: "Brewery: Scavenging water is abundant.",
    66: "Church: No battle. Friendly cultist merchant with 2 max tier cultist guards sells a roll of each eldritch item."
};

// === Monster Data ===
export const monsterData = { //flies = ignores rubble and has cover vs melee attacks. madness = start/enter requires CHA save or -5 HP, excess becomes Fatigue. Elite = 2x HP and +2 dmg.  Boss: 3x HP, +4 dmg and gain boss action, loot is always broken if possible.
    E1: { //boss action: alternate: mid range firebomb X trap damage + burns, mid range bear trap that applies on target immediately
        label: "Cannibals", notes: "special: hidden bear traps (2x cripple legs). Shove on 6. Loot: weapons, armor, human flesh", subs: [ 
            { name: "Raider", hp: 14, def: 8, notes: "scaled armor, scaled melee, 11 P trap" }, // 1-6
            { name: "Savage", hp: 16, def: 13, notes: "scaled armor, scaled melee, 12 P traps" }, // 7-8
            { name: "Barbarian", hp: 18, def: 18, notes: "scaled armor -1, scaled melee +1 dmg, 13 P trap" }, // 9-10
            { name: "Berserker", hp: 20, def: 23, notes: "scaled armor -1, scaled melee +1 dmg, 14 P trap" }, // 11-12
            { name: "Juggernaut", hp: 22, def: 28, notes: "scaled armor -2, scaled melee +2 dmg, 15 P trap" }, // 13-14
            { name: "Chieftain", hp: 24, def: 33, notes: "scaled armor -2, scaled melee +2 dmg, 16 P trap" } // 15+
        ]
    },
    E2: { //boss action: Leap strike: short range move+slam 10+tier P short splash other. cooldown 1. 
        label: "Beasts", notes: "special: lair (beast on lair tile gains +1 attack dice and takes -1 attack dice) Loot: animal flesh, pelt", subs: [  
            { name: "Zoid", hp: 8, def: 14, notes: "4 X + madness, mid" }, //Sea creatures that spit volatile fluids and scream, resembles a lobster
            { name: "Wildkin", hp: 10, def: 19, notes: "7 P melee+bld, +1 spd" }, //wild cats, unchaged by evolution
            { name: "Raptor", hp: 12, def: 24, notes: " 8 P melee, grapples, +1 spd" }, //dinosaurs regenerated from fossils by corruption
            { name: "Wendigo", hp: 14, def: 29, notes: "10 P melee, shoves" }, //Bipedal bears with antlers and long talons
            { name: "Manticore", hp: 16, def: 34, notes: "2x9 P melee + psn, shoves, +1 spd" }, //giant animal that resembles a wolf head and torso with scorpion appendeges and covered in carapace plates
            { name: "Dragon", hp: 18, def: 39, notes: "11 X+R splash + poison + burn, short, flies" } //Giant winged lizards that spew toxic ash.
        ]
    },
    E3: { //boss action: Spawn 4 eggs in short range around self. cooldown 1.
        label: "Nesters", notes: "special: eggs, Loot: animal flesh, pelt", subs: [ // eggs have 50% to hatch into swarmer each round, swarmers have 0 armor, 1 HP, -1 dmg, no loot. Eggs can be stomped out as a melee attack or destroyed with aimed shot. 
            { name: "Gator", hp: 10, def: 12, notes: "6 P melee + bleed, grapples" },
            { name: "Bubbler", hp: 12, def: 17, notes: "7 N short, regen 2: disable 1 round by N dmg" }, //giant aggressive lobsters that spew high pressure bubbles
            { name: "Salamander", hp: 14, def: 22, notes: "8 X + burn, short" }, //Giant reptiles that spew fire
            { name: "Basilisk", hp: 16, def: 27, notes: "9 N + shock, mid" }, //Giant Snakes that fire a psychic beam with their eyes
            { name: "Gryphon", hp: 18, def: 32, notes: "11 P melee, flies, +1 spd" }, //giant animal with the body of an eagle but head of a lion
            { name: "Myrmidon", hp: 20, def: 37, notes: "2x12 P melee, grapples" } //Giant bipedal ants that fight with weapons
        ]
    },
    E4: { //boss action: Spawn burrow in melee and immediately enter and exit elsewhere. cooldown 1. 
        label: "Burrowers", notes: "special: burrow, Loot: animal flesh, pelt", subs: [//burrowers can enter or exit a burrow once per turn as a free action, all burrows are connected, cannot attack burrowed creatures. Burrows can be stomped out as a melee attack or destroyed with aimed shot.  
            { name: "Silverfish", hp: 10, def: 12, notes: "5 P+R, melee, flies" },//Giant silverfish that fly
            { name: "Wolperting", hp: 12, def: 17, notes: "6 P+psn, melee, grapples" }, //rodents of unusual size
            { name: "Ninetails", hp: 14, def: 22, notes: "2x7 N, melee, +1 spd" }, //foxes with electrified tails
            { name: "Cerberus", hp: 16, def: 27, notes: "9 X splash + burn, short" }, //multiheaded burrowing mammals that spit fireballs
            { name: "Widow", hp: 18, def: 32, notes: "11 P+psn, melee, +1 spd, grapples" }, //giant spider body with human female upper body in place of the head. 
            { name: "Hydra", hp: 20, def: 37, notes: "3x11 P melee + poison," } //A bunch of snakes fused together
        ]
    },
    E5: { //boss action: fires 10+tier X Long artillery weapon. only loses 25% on full cripple. 
        label: "Robots", notes: "special: sensors, loses 25% hp when hit by aimed shot. Loot: Armor Scraps, 1 random tech", subs: [ // sensors cause players to take +1 attack dice when within short range and cannot sneak in those areas. Sensors can be smashed as a melee attack as an action or destroyed with aimed shot. 
            { name: "Police Bot", hp: 12, def: 16, notes: "7 N short" }, //standard bipedal mechanized police
            { name: "Watchdog", hp: 16, def: 21, notes: "8 P melee + bleed, +1 spd" },//robotic home security dog
            { name: "MedBot", hp: 20, def: 26, notes: "9 N + shock, short" }, //robot with 4 arms attached with several medical tools and coolant tanks, used in hospitals.
            { name: "Patriot", hp: 24, def: 31, notes: "2x9 X splash, long" }, //a mobile autonomous missile battery used for defense
            { name: "War Bot", hp: 28, def: 36, notes: "11 P+N mid" }, // armored robot with weaponized arms, each outfitted with rifles and lasers
            { name: "Annihilator", hp: 32, def: 41, notes: "13 N+R, long, recharge 1" } //robot with a contained mini quasar in its torso that emits high energy beams
        ]
    },
    E6: { //boss action: designate row or column to fire piercing lasers next round for mines damage. 
        label: "Androids", notes: "special: hidden pulse mines. Loot: Tech Scrap, 1 random tech", subs: [ // humanoid robots built for war and espionage, weapons are part of their bodies
            { name: "Sentry", hp: 10, def: 12, notes: "scaled energy weapons, 11N mines" },
            { name: "Patroller", hp: 12, def: 17, notes: "scaled energy weapons, 12N mines" },
            { name: "Trooper", hp: 14, def: 22, notes: "scaled energy weapons +1 dmg, 13N mines" },
            { name: "Eradicator", hp: 16, def: 27, notes: "scaled energy weapons +1 dmg, 14N mines" },
            { name: "Assassin", hp: 18, def: 32, notes: "scaled energy weapons +2 dmg, 15N mines" },
            { name: "Terminator", hp: 20, def: 37, notes: "scaled energy weapons +2 dmg, 16N mines" }
        ]
    },
    O1: { //boss action: apply effects of any two artifacts to long range. 
        label: "Cultists", notes: "special: madness tile, 1 cultist has random artifact. Loot: weapons, artifact, human flesh", subs: [ // mutated weapons = uses CHA to attack, damage converted to radiation. Madness tiles are mutated growths made from eyeballs that can be stomped out as a melee attack or destroyed with aimed shot. 
            { name: "Initiate", hp: 10, def: 8, notes: "scaled mutated weapons" },
            { name: "Acolyte", hp: 12, def: 13, notes: "scaled mutated weapons" },
            { name: "Disciple", hp: 14, def: 18, notes: "scaled mutated weapons +1 dmg" },
            { name: "Priest", hp: 16, def: 23, notes: "scaled mutated weapons +1 dmg" },
            { name: "Fanatic", hp: 18, def: 28, notes: "scaled mutated weapons +2 dmg" },
            { name: "Elder", hp: 20, def: 33, notes: "scaled mutated weapons +2 dmg" }
        ]
    },
    O2: { //boss action: create rubble on self and regenerate 1 shield (up to 3). 
        label: "Drones", notes: "special: rubble, flies, have 3 shield (ignores first 3 damaging hits), Loot: Gun Scrap, energy cell", subs: [ //robots deployed by aliens that look like biblically accurate angels
            { name: "Observer", hp: 10, def: 6,  notes: "2x5 N, mid" },
            { name: "Excavator", hp: 12, def: 11, notes: "2x6 X, mid" },
            { name: "Assimilator", hp: 14, def: 16, notes: "7 R+madness, short" },
            { name: "Destroyer", hp: 16, def: 21, notes: "11 X splash, mid" },
            { name: "Suppressor", hp: 18, def: 26, notes: "2x10 N + shock, mid" },
            { name: "Invader", hp: 20, def: 31, notes: "13 R splash+burn, long" }
        ]
    },
    O3: { //boss action: create toxic zone on self short splash, players inside roll -1 attack dice and are attacked with +1 attack dice. cooldown 1. 
        label: "Revenants", notes: "special: short splash explosive tiles, +1 spd, Loot: mutant flesh, 1 serum", subs: [ //reanimated human corpses that have become conduits of energy, explosives can be detonated by a melee attack or any aimed shot, and they detonate other explosives in range.  
            { name: "Lifemarked", hp: 16, def: 4, notes: "5 P+R melee, grapples on 6, 8 X explosives" },
            { name: "Chaosmarked", hp: 18, def: 8, notes: "8 P + madness melee, 9 X explosives" },
            { name: "Blightmarked", hp: 20, def: 12, notes: "9 R splash+poison other melee, 10 X explosives" },
            { name: "Bloodmarked", hp: 22, def: 16, notes: "10 P splash+bleed other melee, 11 X explosives " },
            { name: "Firemarked", hp: 24, def: 20, notes: "11 X splash+burn other melee, 12 X explosives" },
            { name: "Powermarked", hp: 26, def: 24, notes: "12 N splash+shock other melee, 13 X explosives" }
        ]
    },
    O4: { //boss action: create madness tile within short range 
        label: "Aberrations", notes: "special: madness tile. regenerate 2 hp per round, Loot: mutant flesh, 1 serum", subs: [ //creatures that have been mutated far beyond recognition of its original form
            { name: "Fleshling", hp: 6, def: 12, notes: "7 P melee, grapples on 6" }, //a ball of slimy tentacles 
            { name: "Crawler", hp: 8, def: 17, notes: "8 R melee, ignores rubble, +1 spd" }, //giant centipede made out of human arms 
            { name: "Chimaera", hp: 10, def: 22, notes: "9 N/R+shock short, flies" }, //giant flying amalgamation of mouths that spits chemicals
            { name: "Blinker", hp: 12, def: 27, notes: "10 P melee, on death: mid splash madness" }, //giant walking mound of flesh covered in eyes that open on death, causing madness
            { name: "Angler", hp: 16, def: 32, notes: "10 R + shock + madness short splash, melee, flies" }, // giant mutated flying anglerfish that manipulates corpses on the end of its lure
            { name: "Metalmorph", hp: 16, def: 37, notes: "12 N+shock/P+bleed/R+poison/X+burn, very long, scans players" } //weapons and machinery fused with mutated flesh
        ]
    },
    O5: { //boss action: grows random secondary gun every other turn. can shoot all weapons while moving. cripple secondary weapon twice to break it
        label: "Mutants", notes: "special: madness tile. Revives as a swarmer on death. Loot: mutant flesh, small round", subs: [ //overly mutated humans that are disfigured and insane with their weapons melded into their flesh. 
            { name: "Reject", hp: 8, def: 14, notes: "scaled physical weapons" },
            { name: "Outcast", hp: 10, def: 19, notes: "scaled physical weapons" },
            { name: "Exile", hp: 12, def: 24,  notes: "scaled physical weapons +1 dmg" },
            { name: "Forsaken", hp: 14, def: 29, notes: "scaled physical weapons +1 dmg" },
            { name: "Relinquished", hp: 16, def: 34, notes: "scaled physical weapons +2 dmg" },
            { name: "Abomination", hp: 18, def: 39, notes: "scaled physical weapons +2 dmg" }
        ]
    },
    O6: { //boss action: throw firebomb to mid range that explodes to deal mine damage short splash + burns 
        label: "Scavengers", notes: "special: hidden land mines, CHA check to skip fight with 0/-1/-2/no to scavenging. Loot: weapons, armor, human flesh", subs: [
            { name: "Wanderer", hp: 12, def: 8, notes: "scaled armor, scaled guns, 11X mines" }, // 1-6
            { name: "Vagabond", hp: 14, def: 13, notes: "scaled armor, scaled guns, 12X mines" }, // 7-8
            { name: "Traveler", hp: 16, def: 18, notes: "scaled armor -1, scaled guns +1 dmg, 13 X mines" }, // 9-10
            { name: "Wastelander", hp: 18, def: 23, notes: "scaled armor -1, scaled guns +1 dmg, 14 X miness" }, // 11-12
            { name: "Survivor", hp: 20, def: 28, notes: "scaled armor -2, scaled guns +2 dmg, 15 X mines" }, // 13-14
            { name: "Ranger", hp: 22, def: 33, notes: "scaled armor -2, scaled guns +2 dmg, 16 X mines" } // 15+
        ]
    }
};

//heart of corruption has a random tier 6 battle with 2 of each monster. After defeat, the party can regroup then fight the final boss which is randomly rolled from below. 
//{ name: "Pharyngophulor", hp: 50, def: 40, notes: "15 P/N/X/R+ailment , short splash, long, spawns mouth within long, mouth: applies double toxic zone within short, melee attack or any aimed shot to destroy." }
//{ name: "Gamaculazoth", hp: 50, def: 40, notes: "15 P/N/X/R+ailment, long line splash, spawns eye within long, eye: shove melee 1/turn. melee attack or any aimed shot to destroy." }
//{ name: "Unguivorathul", hp: 50, def: 40, notes: " 15 P/N/X/R+ailment all targets within mid, spawns hands within long, hand: grapple 1/turn. melee attack or any aimed shot to destroy." }



export const complications = [ //When rolling complications, if the bracketed technology is held by the player, they can use it to add +1 to the scavenge roll, or +2 if pristine. 
    ["+1/2 Thirst", "END", "Sweating from hot area with no cooling (generator)"],
    ["+1/2 Hunger", "CHA", "Puking from terrible smell (breatherator)"],
    ["+1/2 Thirst", "INT", "Diarrhea from unidentified environmental toxins (illuminator)"],
    ["+1/2 Hunger", "AGI", "Burning calories from a long balancing act with heavy gear (autojacker)"],
    ["+1/2 Thirst", "STR", "Cranking stuck vents open in a dry, airless area (hackerator)"],
    ["+1/2 Hunger", "END", "Burning calories breaking through obstacles (hammerator)"],
    ["Lose 5/10 HP", "CHA", "Witnesses horrific creatures moving in the shadows (illuminator)"],
    ["Lose 5/10 HP", "INT", "Chemicals cause hallucination (breatherator)"],
    ["Lose 5/10 HP", "STR", "path is blocked while being chased (hammerator)"],
    ["Lose 5/10 HP", "AGI", "have to navigate electrified area (hackerator)"],
    ["Lose 5/10 HP", "END", "Get buried under collapsed rubble (autojacker)"],
    ["Lose 5/10 HP", "AGI", "Have to slip past nearby deadly animals (generator)"],
    ["+1/2 Fatigue", "STR", "Overexertion from opening unpowered doors (generator)"],
    ["+1/2 Fatigue", "AGI", "Running from defenses through thick smoke (breatherator)"],
    ["+1/2 Fatigue", "INT", "Getting lost in confusing area (hammerator)"],
    ["+1/2 Fatigue", "END", "Exposure to extreme cold (hackerator)"],
    ["+1/2 Fatigue", "CHA", "Keeping the party calm while prying open a low oxygen chamber (autojacker)"],
    ["+1/2 Fatigue", "STR", "Exhaustion from climbing dark elevator shafts (illuminator)"],
    ["+1/2 Mutation", "STR", "Scavenge through heavy toxic waste barrel dump (autojacker)"],
    ["+1/2 Mutation", "END", "Treks through corrupted water (breatherator)"],
    ["+1/2 Mutation", "AGI", "Navigating large area full of radiation (illuminator)"],
    ["+1/2 Mutation", "CHA", "encounter Wandering radiation cleanup bots (hackerator)"],
    ["+1/2 Mutation", "CHA", "Convince squatters to let you dig in a corrupted area (hammerator)"],
    ["+1/2 Mutation", "INT", "activate radiation filtration system (generator)"],
    ["+1/2 Injury", "INT", "Able to hack and disable a security turret (hackerator)"],
    ["+1/2 Injury", "AGI", "Have to squeeze through tight gap (hammerator)"],
    ["+1/2 Injury", "STR", "Have to move heavy objects under water (breatherator)"],
    ["+1/2 Injury", "INT", "A muscle is strained rigging a complex pulley (autojacker)"],
    ["+1/2 Injury", "CHA", "Attacked by roaming security robots (generator)"],
    ["+1/2 Injury", "END", "Endure a long standoff under gunfire from defenses (illuminator)"]
];

export const townDescriptors = [ 
    { roll: 11, name: "Old Fort", desc: "A pre-war military fort repurposed by settlers for defense and shelter, complete with makeshift barracks and watchtowers." },
    { roll: 12, name: "Treehouse settlement", desc: "A settlement of forest dwellers living in houses built high into the trees connected by bridges and ladders." },
    { roll: 13, name: "Mining Camp", desc: "A community built around an old mine, extracting valuable minerals and using them to trade for other necessities." },
    { roll: 14, name: "Train Station", desc: "An old train station turned into a central hub for a small settlement, with train cars repurposed as homes." },
    { roll: 15, name: "Undercity Dwelling", desc: "Settlers have established a community within an abandoned sewer network, growing their own fleshrooms for food." },
    { roll: 16, name: "Abandoned Airport", desc: "The terminal and hangars have been turned into living spaces and workshops by a group of settlers." },
    { roll: 21, name: "Deserted Factory Town", desc: "An old factory complex repurposed into a settlement, with the factory buildings serving as homes and workshops." },
    { roll: 22, name: "Ruined Hotel", desc: "A large, partially collapsed hotel now houses a community, with rooms turned into living quarters." },
    { roll: 23, name: "River Village", desc: "Fishing village built upon steep stilts on the shores of a river, connected by suspernsion bridges." },
    { roll: 24, name: "Cliffside Dwellings", desc: "Homes built into the sides of cliffs, offering natural defense and a unique living environment." },
    { roll: 25, name: "Mountain Monastery", desc: "A settlment built atop a mountain around old abandoned religious structures." },
    { roll: 26, name: "Abandoned Theme Park", desc: "The remains of an old amusement park now house a quirky community that has repurposed the attractions." },
    { roll: 31, name: "Scrap Yard", desc: "A large junkyard turned settlement, with homes and workshops built from scavenged materials." },
    { roll: 32, name: "Subway Station", desc: "A small community has formed within the remains of a subway station and its collapsed subway tunnels." },
    { roll: 33, name: "Island Town", desc: "A settlement built on a small island in a lake that connects to the mainland by a narrow land bridge." },
    { roll: 34, name: "Deserted Prison", desc: "The cells and facilities of an old prison now house a community, providing a secure and fortified location." },
    { roll: 35, name: "Abandoned Mall", desc: "The remains of a shopping mall now serve as a large, communal living space for settlers." },
    { roll: 36, name: "Purifier Town", desc: "A settlement has formed around a water purification facility, with homes and farms benefiting from the clean water." },
    { roll: 41, name: "Canyon Settlement", desc: "A community built within a canyon, using the natural formations for defense and shelter." },
    { roll: 42, name: "Deserted School Campus", desc: "An old school repurposed into a settlement, with classrooms and gyms turned into living spaces." },
    { roll: 43, name: "Oil Rig Community", desc: "An old, once ocean-based oil rig now houses a small, industrious settlement." },
    { roll: 44, name: "Ruined Cathedral", desc: "The remains of a large church now serve as a communal living space and meeting hall for settlers." },
    { roll: 45, name: "Refinery Settlement", desc: "A settlement has formed around an old oil refinery, using its infrastructure for trade and repair." },
    { roll: 46, name: "Oasis Town", desc: "A town built around a central oasis that provides clean water and food for the community." },
    { roll: 51, name: "Interchange Camp", desc: "A settlement has formed beneath the remains of a large highway interchange, using the structure for shelter." },
    { roll: 52, name: "Theater Village", desc: "The concession stands and theatre rooms have been repurposed into homes and shops for a small community." },
    { roll: 53, name: "Airplane Graveyard", desc: "Settlers have turned old, grounded planes into homes and workshops in a sprawling community." },
    { roll: 54, name: "Shipping Container Village", desc: "A settlement made from repurposed shipping containers, providing sturdy and modular living spaces." },
    { roll: 55, name: "Ruined Observatory", desc: "An old observatory turned into a fortified settlement, using the high ground for defense." },
    { roll: 56, name: "Garden Sanctuary", desc: "A community built around a community garden that treat the flowers as their children." },
    { roll: 61, name: "Forest Compound", desc: "An abandoned campground in the middle of the forest has been settled due to its proximity to natural food and defenses." },
    { roll: 62, name: "Shanty Town", desc: "A collection of makeshift homes built from scrap metal and other scavenged materials crammed together into a monolithic structure." },
    { roll: 63, name: "Cruise Ship Shelter", desc: "A bustling community built upon an abandoned Cruise Ship." },
    { roll: 64, name: "Ranch", desc: "A larger-scale farm with fields and animal pens, providing food and supplies for a small settlement." },
    { roll: 65, name: "Ruined Suburb", desc: "An old suburban neighborhood being repurposed by settlers, with houses turned into communal living spaces." },
    { roll: 66, name: "Bomb Shelter", desc: "A deep underground bomb shelter that allows visitors and trades with outsiders." }
];

export const townQuests = [ //main quest rewards = 2d6 x 10c
    { roll: 11, text: `"Rot from Within" – A trusted healer is seeding townsfolk with a fungus that culls the weak and hardens the survivors. Expose them, or refine the strain into a defense against plague.` },
    { roll: 12, text: `"Pilgrim Dreams" – Sleepless pilgrims stand in a circle, dreaming aloud the blueprints of an impossible wall. Record the design and gather materials before their minds give out.` },
    { roll: 13, text: `"Wishing Well" – The town well returns offerings as strange weapons, and X faction wants the water for itself. Hold the well and learn what it wants in trade.` },
    { roll: 14, text: `"Teeth in the Gears" – Something is chewing through the water purifier at night. Hunt it down and use its acid-proof hide to armor the machinery.` },
    { roll: 15, text: `"The Beating Generator" – The failing reactor has begun to pulse like a heart. Descend beneath it and feed or rewire it to power the town's defense turrets.` },
    { roll: 16, text: `"The Price of Safety" – The only stone strong enough for a town wall is a humming monolith sacred to X faction. Quarry it, bargain for it, or steal it.` },
    { roll: 21, text: `"The Dry River" – Something vast upstream is drinking the river. Drive it off or bind it, then claim the water and fertile silt for the farms.` },
    { roll: 22, text: `"The Faceless Recruits" – Skilled wanderers with no memories wait at the edge of town. Discover what they are and whether they can safely swell the militia.` },
    { roll: 23, text: `"The Bad Doctor" – A mad surgeon offers to graft eldritch organs onto the town guard, but X faction holds the specimens he needs. Secure them, or end his work and seize his lab.` },
    { roll: 24, text: `"The Endless Harvest" – A pulsing meat-root under the granary could end hunger forever. Cultivate it safely before its cravings spread to those who eat it.` },
    { roll: 25, text: `"Little House on the Wasteland" – An ageless, cheerful family owns a seed vault that never spoils. Earn, trade, or take their seeds without becoming a permanent guest.` },
    { roll: 26, text: `"The Iron Congregation" – X faction worships a buried war machine that whispers at night. Beat them to it and wake it for the town, or strip it for weapons.` },
    { roll: 31, text: `"Forge of Voices" – Workers are revolting over a forge that makes superb weapons but murmurs their secrets. Settle the revolt and get the forge running safely.` },
    { roll: 32, text: `"The Dark Spire" – A spire has burst from the town square. Climb it and turn its all-seeing eye into an early warning system.` },
    { roll: 33, text: `"Buried Arsenal" – A pre-war armory lies under X faction land, sealed inside something that grew around it. Cut it open and haul the weapons home first.` },
    { roll: 34, text: `"The Caravan That Returned" – A long-lost supply caravan walks back into town, its crew fused to the cargo. Recover the supplies and decide what to do with the crew.` },
    { roll: 35, text: `"Borrowed Stars" – A scavenger brought home an alien device that bends light and minds. Stabilize it as a shield generator before it rewrites the townsfolk.` },
    { roll: 36, text: `"The Betrayer" – An X faction spy is copying the town's defenses, but something else speaks through them. Turn the spy and use them to steal X faction's weapon plans.` },
    { roll: 41, text: `"The Black Salt" – A crystal that wards off horrors grows in a nearby crater. Convince the fearful townsfolk, then mine it to coat walls and blades.` },
    { roll: 42, text: `"Ghost in the Shell" – The town AI has gone mad from hearing voices in the static and locked down the workshops. Cure or replace its core to restore automated production.` },
    { roll: 43, text: `"The Guilty Innocent" – The town hero's victories come from a cursed rifle that feeds on friends, and X faction has proof. Recover the evidence and decide who wields the gun.` },
    { roll: 44, text: `"Minor Miner" – Children's voices call from a collapsed mine rich in ore. Reopen it, face whatever is mimicking them, and supply the town's smiths.` },
    { roll: 45, text: `"The Arena" – Youngsters are pitting captured horrors against each other for sport. Turn the arena into a training ground and harvest the beasts for gear.` },
    { roll: 46, text: `"Eyes in the Orchard" – X faction grows fruit that grants night sight, and the trees watch back. Trade for, steal, or burn-and-salvage cuttings for your sentries.` },
    { roll: 51, text: `"The Trade" – A hollow-voiced collector holds your engineers, who have seen how to build the impossible. Bargain for them or break them out.` },
    { roll: 52, text: `"Bones of the Old Guard" – Suits of power armor stand in nearby ruins, their dead wearers still on patrol. Lay them to rest and bring the armor home.` },
    { roll: 53, text: `"AI Overlord" – An AI running X faction's factory works them without rest and offers your town the same bargain. Seize the factory, free the workers, or renegotiate.` },
    { roll: 54, text: `"The Tide Glass" – A mirror shows attacks a day before they happen, but each viewing takes a memory. Build a watchtower around it and choose who must look.` },
    { roll: 55, text: `"The Singing Scrap" – A field of living metal mends itself and lures salvagers to stay forever. Plug your ears and harvest enough to make self-repairing defenses.` },
    { roll: 56, text: `"Blood of the Deep" – A black ichor heals any wound, and X faction controls the only spring. Secure a supply for your infirmary through trade, stealth, or force.` },
    { roll: 61, text: `"Hive Salvage" – Escort scavengers into a ruin occupied by something that nests in old machinery. Clear it and recover the parts for a new workshop.` },
    { roll: 62, text: `"New Gods of the Old World" – The town worships an unexploded bomb that has begun to hatch. Contain it and turn its core into a weapon or power source.` },
    { roll: 63, text: `"New Sheriff in Town" – Mercenaries with shadows that move on their own offer protection, and X faction wants to hire them too. Win them over, or take their secrets and arms.` },
    { roll: 64, text: `"The Leash" – A colossal beast passes nearby every full moon. Build the lure and recover the control collar to make it the town's guardian.` },
    { roll: 65, text: `"Refugee Crisis" – Refugees carry craft knowledge and something that followed them here. Cleanse the threat and put their skills to work for the town.` },
    { roll: 66, text: `"Beneath the Sewers" – A missing engineer found a living tunnel network linking the town to X faction. Rescue them and claim the tunnels as a supply route before the rival does.` }
];

export const professionQuests = { // prof quest rewards = 2d6 x 5c
    Hunter: [
        "Bad Pet – A caged horror is breaking loose. Wrestle it down and finish it. | Stat: STR",
        "Night Visitor – Something quick scratches at a sickhouse window. Shoot it before it skitters off. | Stat: AGI",
        "Below the Boards – A tavern floor is breathing. Crawl under and outlast the stench while clearing the nest. | Stat: END",
        "Wrong Tracks – Something leaves footprints that walk backward. Work out where its den really is. | Stat: INT",
        "Borrowed Voice – A creature lures folk with loved ones' voices. Talk it into the open. | Stat: CHA"
    ],

    Doctor: [
        "Second Pulse – Something beats under a trader's skin. Pin him down and pull it out. | Stat: STR",
        "Extra Eye – A girl woke with an eye on her palm. Remove it with a steady hand. | Stat: AGI",
        "Long Vigil – A guard will change if he falls asleep tonight. Stay up and keep him awake. | Stat: END",
        "Mirrored Organs – A patient's insides have rearranged. Diagnose what's gone wrong. | Stat: INT",
        "Fog Talk – A scout won't stop describing what he saw. Calm him before others start seeing it. | Stat: CHA"
    ],

    Mechanic: [
        "Fused & Failing – A drifter's armor is growing into her skin. Pry it free. | Stat: STR",
        "Hollow Guest – Something nests in a merchant's breastplate. Snatch it out before it burrows deeper. | Stat: AGI",
        "Furnace Heart – A boiler screams when shut off. Endure the heat and patch it while it runs. | Stat: END",
        "Silent Impact – A scout's armor is cracked only on the inside. Find the flaw and fix it. | Stat: INT",
        "Reluctant Parts – A junk dealer's spare parts hum, and he won't sell. Convince him. | Stat: CHA"
    ],

    Farmer: [
        "Forest Slump – A family's medicine tree weeps black sap. Chop out the rot. | Stat: STR",
        "Crawling Seeds – A sack of seeds has sprouted legs. Catch them before they reach the soil. | Stat: AGI",
        "Long Furrow – A field must be turned before moonrise or it wakes. Plow until it's done. | Stat: END",
        "Poison Harvest – A widow's grain has started whispering. Purify one sack. | Stat: INT",
        "Thirsty Vine – A gardener's vine keeps asking for blood. Persuade it to settle for water. | Stat: CHA"
    ],

    Chef: [
        "Thick Hide – A trader's impossible beast has a shell like iron. Butcher it. | Stat: STR",
        "Sacred Cuts – A butcher's meat still twitches. Carve away the bad parts before they spread. | Stat: AGI",
        "Taste Test – A stew may be changing those who eat it. Sample it and keep it down. | Stat: END",
        "Cold Burn – A hermit's noise machine keeps shadows away. Render spoiled meat into fuel for it. | Stat: INT",
        "Last Supper – A grieving man will only eat a dish his dead wife made. Coax the recipe from him and cook it. | Stat: CHA"
    ],

    Soldier: [
        "Heavy Load – A peddler's humming rounds draw things in. Haul the crate to a safe pit. | Stat: STR",
        "Quick Hands – A guard's rifle is sprouting teeth. Strip it before it bites. | Stat: AGI",
        "Dead Watch – A post has been whispering to its sentries. Stand one full shift there. | Stat: END",
        "Wrong Caliber – A guard's ammo has slowly changed size. Convert it back. | Stat: INT",
        "Cold Feet – A recruit swears his shadow salutes late. Talk him back onto the wall. | Stat: CHA"
    ],

    Plumber: [
        "Stuck Valve – Something is holding a water valve shut from the other side. Force it open. | Stat: STR",
        "Pipeborn – Something crawled up a bathhouse drain. Catch it before it slips back down. | Stat: AGI",
        "Deep Clog – A cistern is choked with pale hair. Dive in and clear it. | Stat: END",
        "Ghost Filter – A still-keeper's filter makes glowing water. Fix it. | Stat: INT",
        "Bad Blood – Two neighbors blame each other for a well that tastes of nightmares. Settle them so you can clean it. | Stat: CHA"
    ],

    Chemist: [
        "Stubborn Root – A rare remedy needs a stone-hard root crushed. Grind it down. | Stat: STR",
        "Volatile Vial – A leaking flask ripples toward anyone nearby. Seal it without spilling a drop. | Stat: AGI",
        "Fume Hood – A cellar lab is thick with dreaming vapor. Hold your wits and clear it out. | Stat: END",
        "Shifting Symptoms – A trader's cough changes each time it's named. Brew a remedy. | Stat: INT",
        "Gentle Dose – A man takes meds to stop hearing the deep. Convince him to accept a safer mix. | Stat: CHA"
    ],

    Scientist: [
        "Sealed Specimen – A jar holding something patient is rusted shut. Wrench it open for study. | Stat: STR",
        "Skittering Sample – A specimen has escaped its tray. Catch it unharmed. | Stat: AGI",
        "Exposure Trial – An antidote needs testing near a mutagen. Withstand the dose while you record it. | Stat: END",
        "Last Formula – A dying recluse needs her last chems combined. Finish the mix. | Stat: INT",
        "Secret Notes – A nervous researcher hides a blight cure. Persuade her to share it. | Stat: CHA"
    ],

    Engineer: [
        "Fallen Beam – A beam etched with strange marks pins a homestead's generator. Lift it off. | Stat: STR",
        "Old War, New Targets – A turret tracks things only it can see. Slip past its aim and shut it off. | Stat: AGI",
        "Humming Core – A buried motor makes bones ache. Work beside it long enough to silence it. | Stat: END",
        "Becoming – A child's alien toy keeps rebuilding itself bigger. Stabilize it. | Stat: INT",
        "Talking Lock – A door mechanism asks questions before it opens. Sweet-talk your way in. | Stat: CHA"
    ],

    Tailor: [
        "Tough Stitch – A coat made of unknown hide breaks needles. Force the seams closed. | Stat: STR",
        "Living Thread – A spool keeps wriggling free. Stitch a ward with it before it escapes. | Stat: AGI",
        "All Nighter – A door seal must be sewn before the next nightfall. Work through without rest. | Stat: END",
        "Improvised Mod – A duelist needs a rare scrap. Make it from local junk. | Stat: INT",
        "Break the Monopoly – A stall owner is squeezed on scrap. Win the crowd over to her side. | Stat: CHA"
    ],

    Electrician: [
        "Dead Crank – A seized dynamo powers a family's only lamp against the dark. Crank it free. | Stat: STR",
        "Live Wire – A thrashing cable moves like a serpent. Grab it and ground it. | Stat: AGI",
        "Shock Work – A fence must stay live while repaired. Take the jolts and finish the job. | Stat: END",
        "Drain Below – Batteries die whenever something hums under a floor. Trace and cut the drain. | Stat: INT",
        "Hungry Machine – A vending machine speaks and is draining a shop's cells. Bargain with it to stop. | Stat: CHA"
    ]
};

// ===== FACTIONS =====
export const factions = [ // towns have 1d3 guards per player, rolled when generating the town. total population is 6d6.
    {
        name: "The Metallion", //Militaristic faction that vows to retake the wasteland by building asserting militray dominance. Strong dislike of mutated creatures and the weak. government runs on promotion through contribution towards the goal. secretly lead by a metalmorph that wants to use the alien tech for himself.
        tag: "Armor",
        desc: "Militaristic, hate the weak and tickers (mutants), meritocracy, hateful, max tier scavenger guards",
        winCon: ["Reach +4 morale, Wipe out the Listeners and 1 other faction, subdue and conquer the Heart of Corruption"]
    },
    {
        name: "Terra Nova", //Demoractic society that uses aptitude testing to allow citizens to contribute the most optimal way towards the revival of society, use historical best practice to improve efficincy and minimize corruption.  Strongly leverage technology and reliance on science. Low emphasis on military, easily manipulated.
        tag: "Meds",
        desc: "Trying to rebuild society with hostorical best practice and science, democracy, weary, max tier android guards",
        winCon: ["Reach +5 morale, Donate 1000c to the faction, Destroy the Heart of Corruption"]
    },
    {
        name: "The Listeners", //Faction that belives the aliens are benevolent and accept mutation as a gift from the divine, society mostly consists of friendly mutated creatures and those who want to help them. Often require indoctrination/baptism to join, and rules to follow.
        tag: "Water",
        desc: "Simple-life, rescue dregs of society/mutants, worship the aliens, theocracy, friendly, max tier cultist guards",
        winCon: ["Reach +5 morale, Wipe out The Metallion, defend the Heart of Corruption from random enemy faction tier 6 guards then boss"]
    },
    {
        name: "Reborn Republic", //Faction that attempts to rebuild society as it was before. Uses traditional representative republic government, beaurocratic processes, generally civilized and not violent, religious based on old religions. Slow to adapt, technologically stunted.
        tag: "Weapons",
        desc: "Bureaucratic capitalistic society, republic, weary, max tier scavenger guards",
        winCon: ["Reach +4 morale, Bring a second faction to +4 morale, Collapse the Golden Path, Destroy the Heart of Corruption"]
    },
    {
        name: "The Golden Path",  //A warmongering civilization that uses antiquated brutal diplomacy and enacts a caste system, provides minimal due process for disagreeables. Believe technology is the cause of their downfall and outlaws it.  Strive to conquer the wasteland through force. Strong faction pride.
        tag: "Technology",
        desc: "Communist monarchy, caste system, hateful, max tier cannibal guards",
        winCon: ["Reach +4 morale, Collapse 3 other factions, Destroy the Heart of Corruption"]
    },
    {
        name: "The Alliance", //This faction is splintered groups of settlements that rely on eachother for trade but do not officially unite.  Most unogranized faction, but also most welcoming with no requirements of its members. Every man for himself. Have a strong army. Believe too large a society becomes an easy target for otherworldly Influences, prefer to keep small towns.
        tag: "Rations",
        desc: "Small town commune, anarchy, friendly, max tier scavenger guards",
        winCon: ["Reach +3 morale, Have 3 other factions at +3 morale, Destroy the Heart of Corruption"]
    }
];

export const npcTable = [
  { roll: 11, name: "Bitter War Veteran", desc: "Gruff, injured, tells long stories of battles, distrusts outsiders." },
  { roll: 12, name: "Cheerful Elder", desc: "Overly optimistic, belives in leaving a better future for their people." },
  { roll: 13, name: "Paranoid Scavenger", desc: "Constantly scanning the horizon, mutters about being followed." },
  { roll: 14, name: "Wandering Bard", desc: "Plays a battered insturment, trades songs for information and goods." },
  { roll: 15, name: "Traumatized Medic", desc: "Skilled healer suffering from the trauma of wasteland brutaility." },
  { roll: 16, name: "Soft-Spoken Farmer", desc: "Avoids conflict, loves talking about soil and crops." },
  { roll: 21, name: "Aspiring Artist", desc: "Young and keen amateur artist trying to make a living through their craft." },
  { roll: 22, name: "Nervous Introvert", desc: "Says little, stutters words, has hidden Skills." },
  { roll: 23, name: "Pessimistic Elder", desc: "Believes there is no hope for the future, blames the current generation." },
  { roll: 24, name: "Outcast Mutant", desc: "Mistrustful but surprisingly gentle; hides disfigurements." },
  { roll: 25, name: "Disgraced Officer", desc: "Still wears a faded uniform, insists on strict protocol." },
  { roll: 26, name: "Gambling Addict", desc: "Always shuffling a deck, willing to bet on anything." },
  { roll: 31, name: "Recovering Addict", desc: "Skittish and dirty, struggling with withdrawl but motivated to recover." },
  { roll: 32, name: "Smooth-Talking Swindler", desc: "Can make junk sound valuable and lies sound sweet." },
  { roll: 33, name: "Inventive Tinkerer", desc: "Constantly fiddling with devices, absent-minded in conversation." },
  { roll: 34, name: "Secret Cultist", desc: "Subtly attempts to recruit into the cult, views radiation as a gift" },
  { roll: 35, name: "Grumpy Retiree", desc: "Complains about everything, believes the new generation is weak." },
  { roll: 36, name: "Foerign Nomad", desc: "Settled after visiting from a distand land with strange customs." },
  { roll: 41, name: "Doomsday Prepper", desc: "A recluse that hoards resources and distrusts others, expects impending apocalypse.'" },
  { roll: 42, name: "Overzealous Guard", desc: "Takes rules way too seriously, even in casual conversation." },
  { roll: 43, name: "Scarred Pit Fighter", desc: "Proud of every scar, constantly seeks challenges, loves to duel." },
  { roll: 44, name: "Injured Veteran", desc: "Always talking about their battles, drinks to remember, and to forget." },
  { roll: 45, name: "Animal Whisperer", desc: "Has a pet, talks to animals as if they respond." },
  { roll: 46, name: "corrupted Prophet", desc: "Speaks in riddles, claims radiation gives him true visions." },
  { roll: 51, name: "Hoarder", desc: "Collects all manner of junk, claims it has value and use." },
  { roll: 52, name: "Traveling Preacher", desc: "Member of the cult that rambles about aliens being real." },
  { roll: 53, name: "Retired Raider", desc: "Heavily scarred. Calm now, but still jittery, misses the savage life." },
  { roll: 54, name: "Wanderlust Explorer", desc: "Curious about the world, constantly seeks 'what's over that hill.'" },
  { roll: 55, name: "Charismatic Charlatan", desc: "Always trying to charm, cowardly but will manipulate for gain." },
  { roll: 56, name: "Grinning Bodyguard", desc: "Enjoys their work a little too much, looks forward to a fight." },
  { roll: 61, name: "Genius Inventor", desc: "Always building and fixing robots, knows a lot about science and tech." },
  { roll: 62, name: "Bitter Widow/Widower", desc: "Blames the wasteland for everything lost." },
  { roll: 63, name: "Scavenger Kid", desc: "Tiny, bold, and far too street-smart for their age." },
  { roll: 64, name: "Flamboyant Trader", desc: "Dresses extravagantly, announces every sale dramatically." },
  { roll: 65, name: "Fortune Teller", desc: "Uses cards, bones, or bottle caps to 'see' the future." },
  { roll: 66, name: "Sleepless Night Watchman", desc: "Paranoid about being watched, constantly on edge." }
];

export const statNames = ["STR", "AGI", "END", "INT", "CHA"];

export const armorTypes = [
    ["Physical", "p"],
    ["Energy", "n"],
    ["Explosive", "x"],
    ["Radiation", "r"] 
];

export const statAbbrev = {
    STRENGTH: "STR",
    AGILITY: "AGI",
    ENDURANCE: "END",
    INTELLIGENCE: "INT",
    CHARISMA: "CHA"
};

export const negNames = ["Hunger", "Thirst", "Fatigue", "Mutation", "Injury"];

export const tileTypes = [
    { name: "Explosive", symbol: "💣", color: "#e25822" },
    { name: "Cover", symbol: "🧱", color: "#888888" },
    { name: "Ruins", symbol: "🪨", color: "#6b4f3a" },
    { name: "Obstruction", symbol: "❌", color: "#4a148c" },
    { name: "Special", symbol: "⭐", color: "#e6c200" },
    { name: "Blank", symbol: "", color: "#2b2b2b" }
];

export const rowLabels = ["A", "B", "C", "D", "E"];
export const colLabels = ["1", "2", "3", "4", "5"];
export const fixedWeights = [1, 2, 2, 1, 3, 6];

export const miscTable = [
  { name: "Armor Scrap",  effect: "Repair Armor, 5c" },
  { name: "Weapon Scrap",  effect: "Repair Weapon, 5c" }, 
  { name: "Tech Scrap",  effect: "Repair Tech, 5c" },
  { name: "Clean Flesh",  effect: "-1 Hunger, 5c" },    
  { name: "Animal Flesh",  effect: "-1 Hunger, Tainted, 5c" },
  { name: "Mutant Flesh",  effect: "-1 Hunger, -1 Injury, Corrupted, 5c" },
  { name: "Human Flesh",   effect: "-1 Hunger, Addictive, 5c" },
  { name: "Eldritch Coin",   effect: "Reroll 1 die from ANY roll except critical successes, 20c" },
  { name: "Eldritch Candle",  effect: "Make a stat roll result a 6 instead of rolling, 30c" },
  { name: "Eldritch Knife",  effect: "Duplicate any item, both copies are blessed and cannot be duplicated, 50c" },
  { name: "Serum",  effect: "Gain +1 to all stat rolls for 1 day, Corrupted, Addictive, 20c" },  
  { name: "Pelt",  effect: "Valuable pelts harvested from animals, Bulky, 20c" },    
    
];

export const rationWaterTable = [
  { name: "Corrupted Water",  effect: "-1 Thirst, +1 Mutation, 5c" },
  { name: "Tainted Water",       effect: "-1 Thirst, END save or +1 Mutation, 5c" },
  { name: "Clean Water",       effect: "-1 Thirst, 5c" },
  { name: "Healthy Water",     effect: "-1 Thirst, -1 Fatigue, +10% HP, 10c" },
  { name: "Corrupted Ration", effect: "-1 Hunger, +1 Mutation, 5c" },
  { name: "Tainted Ration",      effect: "-1 Hunger, END save or +1 Mutation, 5c" },
  { name: "Clean Ration",      effect: "-1 Hunger, 5c" },
  { name: "Healthy Ration",    effect: "-1 Hunger, -1 Mutation, +10% HP, 10c" },
  
];

export const moraleTable = [ //gain 1 morale by completing the main quest for a town.  Lose 1 morale by completing the quest for a rival town for contested quests, or by destroying the town. 
  { value: "+4", effect: "40% discount" },
  { value: "+3", effect: "upgrade faction shop" },
  { value: "+2", effect: "20% discount" },
  { value: "+1", effect: "unlock faction shop" },
  { value: "-1", effect: "-1 shop" },
  { value: "-2", effect: "+50% prices" },
  { value: "-3", effect: "+100% prices" },
  { value: "-4", effect: "faction collapses and can no longer be rolled" },
];

