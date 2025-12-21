// generate-1155-metadata.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const characters = [
  { 
    id: 1, 
    name: "Magic Kitty", 
    description: "A magical kitty character with mysterious powers. Part of the Game Character Collection.",
    color: "Orange",
    speed: 85,
    strength: 45,
    rarity: "Uncommon",
    specialAbility: "Teleportation"
  },
  { 
    id: 2, 
    name: "Swift Bunny", 
    description: "A speedy bunny character that can outrun anyone. Part of the Game Character Collection.",
    color: "White",
    speed: 95,
    strength: 30,
    rarity: "Common",
    specialAbility: "Super Speed"
  },
  { 
    id: 3, 
    name: "Loyal Doggie", 
    description: "A faithful companion who never leaves your side. Part of the Game Character Collection.",
    color: "Brown",
    speed: 70,
    strength: 65,
    rarity: "Common",
    specialAbility: "Pack Leader"
  },
  { 
    id: 4, 
    name: "Clever Foxy", 
    description: "A cunning fox with intelligence beyond measure. Part of the Game Character Collection.",
    color: "Red",
    speed: 80,
    strength: 55,
    rarity: "Rare",
    specialAbility: "Illusions"
  },
  { 
    id: 5, 
    name: "Mighty Beary", 
    description: "A powerful bear with unmatched strength. Part of the Game Character Collection.",
    color: "Black",
    speed: 60,
    strength: 90,
    rarity: "Epic",
    specialAbility: "Earthquake Slam"
  },
  { 
    id: 6, 
    name: "Gentle Panda", 
    description: "A peaceful panda with healing abilities. Part of the Game Character Collection.",
    color: "Black & White",
    speed: 50,
    strength: 75,
    rarity: "Uncommon",
    specialAbility: "Healing Bamboo"
  },
  { 
    id: 7, 
    name: "Fierce Tiger", 
    description: "A majestic tiger with fiery determination. Part of the Game Character Collection.",
    color: "Orange & Black",
    speed: 85,
    strength: 85,
    rarity: "Legendary",
    specialAbility: "Fire Claws"
  },
  { 
    id: 8, 
    name: "Royal Lion", 
    description: "The king of the game characters. Part of the Game Character Collection.",
    color: "Yellow",
    speed: 75,
    strength: 88,
    rarity: "Epic",
    specialAbility: "Roar of Command"
  },
  { 
    id: 9, 
    name: "Strategic Wolfy", 
    description: "A tactical wolf that plans every move. Part of the Game Character Collection.",
    color: "Gray",
    speed: 80,
    strength: 75,
    rarity: "Rare",
    specialAbility: "Pack Tactics"
  },
  { 
    id: 10, 
    name: "Majestic Eagle", 
    description: "A soaring eagle with incredible vision. Part of the Game Character Collection.",
    color: "Brown",
    speed: 90,
    strength: 65,
    rarity: "Legendary",
    specialAbility: "Sky Dive"
  }
];

// Create directory
const metadataDir = path.join(__dirname, 'metadata', 'erc1155');
if (!fs.existsSync(metadataDir)) {
  fs.mkdirSync(metadataDir, { recursive: true });
}

// Generate metadata files
characters.forEach(char => {
  const metadata = {
    name: char.name,
    description: char.description,
    image: `ipfs://CID_PLACEHOLDER/${char.name.toLowerCase().replace(/\s+/g, '-')}.png`,
    attributes: [
      {
        trait_type: "Character Type",
        value: char.name.split(' ')[1] // Gets "Kitty", "Bunny", etc.
      },
      {
        trait_type: "Color",
        value: char.color
      },
      {
        trait_type: "Speed",
        value: char.speed,
        max_value: 100
      },
      {
        trait_type: "Strength",
        value: char.strength,
        max_value: 100
      },
      {
        trait_type: "Rarity",
        value: char.rarity
      },
      {
        trait_type: "Special Ability",
        value: char.specialAbility
      },
      {
        display_type: "number",
        trait_type: "Generation",
        value: 1
      },
      {
        display_type: "date",
        trait_type: "Creation Date",
        value: Math.floor(Date.now() / 1000)
      }
    ],
    properties: {
      collection: {
        name: "Game Character Collection",
        family: "Fantasy Characters"
      }
    }
  };
  
  const filePath = path.join(metadataDir, `${char.id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(metadata, null, 2));
  console.log(`✅ Created metadata for ${char.name} (ID: ${char.id})`);
});

console.log(`\n🎉 Generated ${characters.length} metadata files in ${metadataDir}`);
console.log('\nNext steps:');
console.log('1. Create/collect images for each character');
console.log('2. Upload images to IPFS (Pinata)');
console.log('3. Update image URLs in metadata with actual IPFS CIDs');
console.log('4. Upload metadata folder to IPFS');
console.log('5. Deploy contract with the metadata base URI');