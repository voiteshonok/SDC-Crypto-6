# 🎓 NFT Collection - ERC721 & ERC1155

A collection of NFT contracts deployed on Ethereum Sepolia testnet, featuring both **soulbound ERC721** student cards and an **ERC1155** game character collection.

## 📋 Overview

This project implements two different NFT standards:

1. **Soulbound Student Card (ERC721)**: Non-transferable NFTs representing student identification cards
2. **Game Character Collection (ERC1155)**: Multi-token standard collection with 10 unique game characters

---

## 🎓 Part 1: Soulbound Student Card (ERC721)

A **soulbound** (non-transferable) ERC721 NFT contract for student identification cards. Once minted, these NFTs cannot be transferred between wallets, making them perfect for representing academic credentials and achievements.

### Contract Information

- **Network**: Sepolia Testnet
- **Contract Address**: [`0x4870C24F9c41242b3BCB58d16fc0DA4fFe45fcC0`](https://sepolia.etherscan.io/address/0x4870C24F9c41242b3BCB58d16fc0DA4fFe45fcC0)
- **Standard**: ERC721
- **NFT Explorer**: [View Token #1 on Etherscan](https://sepolia.etherscan.io/nft/0x4870C24F9c41242b3BCB58d16fc0DA4fFe45fcC0/1)

### Query Token URI

To retrieve the metadata URI for a token:

1. Visit the [contract on Etherscan](https://sepolia.etherscan.io/address/0x4870C24F9c41242b3BCB58d16fc0DA4fFe45fcC0#readContract)
2. Navigate to the **`tokenURI`** function
3. Enter token ID: `1`
4. Click **Query**

### Token Metadata (Token ID: 1)

**Metadata URI**: [View on IPFS](https://gateway.pinata.cloud/ipfs/bafybeihw7btlanh2ahze6zybbsyzoubkbkhxbhulz62icuz6k3fwx7aom4/1.json)

```json
{
  "name": "Viacheslav Voiteshonok - Student Card",
  "description": "Soulbound NFT student visit card for Crypto and Blockchain",
  "image": "ipfs://bafybeihk73wohhb4cxqbcrttqwladlwew3mynkmht4minccattvz2d3lfa",
  "attributes": [
    {
      "trait_type": "Student Name",
      "value": "Viacheslav Voiteshonok"
    },
    {
      "trait_type": "Course",
      "value": "Crypto and Blockchain"
    },
    {
      "trait_type": "Enrollment Year",
      "value": "2022"
    },
    {
      "trait_type": "NFT Type",
      "value": "Soulbound (Non-Transferable)"
    }
  ]
}
```

### NFT Image

![Student Card NFT](./StudentImage.png)

**Image URI**: [View Image on IPFS](https://gateway.pinata.cloud/ipfs/bafybeihk73wohhb4cxqbcrttqwladlwew3mynkmht4minccattvz2d3lfa)

---

## 🎮 Part 2: Game Character Collection (ERC1155)

An ERC1155 multi-token collection featuring 10 unique game characters with different attributes, rarities, and special abilities. This contract demonstrates batch operations and efficient multi-token management.

### Contract Information

- **Network**: Sepolia Testnet
- **Contract Address**: [`0x91E0085884CA3a68232E10Cd3665a935a410d3F6`](https://sepolia.etherscan.io/address/0x91E0085884CA3a68232E10Cd3665a935a410d3F6)
- **Standard**: ERC1155
- **Total Characters**: 10
- **Base URI**: `ipfs://bafybeifocjcu5jxkd4ylq6jixaalzdb63w5zdmwz65red6m3w7vehrk7vu/`

### Character Collection

The collection includes 10 unique characters:

| ID | Character Name | Rarity | Speed | Strength | Special Ability |
|----|---------------|--------|-------|----------|----------------|
| 1 | Magic Kitty | Uncommon | 85 | 45 | Teleportation |
| 2 | Swift Bunny | Common | 95 | 30 | Super Speed |
| 3 | Loyal Doggie | Common | 70 | 65 | Pack Leader |
| 4 | Clever Foxy | Rare | 80 | 55 | Illusions |
| 5 | Mighty Beary | Epic | 60 | 90 | Earthquake Slam |
| 6 | Gentle Panda | Uncommon | 50 | 75 | Healing Bamboo |
| 7 | Fierce Tiger | Legendary | 85 | 85 | Fire Claws |
| 8 | Royal Lion | Epic | 75 | 88 | Roar of Command |
| 9 | Strategic Wolfy | Rare | 80 | 75 | Pack Tactics |
| 10 | Majestic Eagle | Legendary | 90 | 65 | Sky Dive |

### Features

- ✅ Batch minting (mint entire collection at once)
- ✅ Batch transfers (transfer multiple tokens in one transaction)
- ✅ Efficient gas usage for multi-token operations
- ✅ IPFS-based metadata storage
- ✅ Character name lookup functionality
- ✅ Verified on Etherscan

### Contract Functions

- `mintFullCollection(address to)`: Mints one of each character (IDs 1-10) to the specified address
- `getCharacterName(uint256 tokenId)`: Returns the name of a character by token ID
- `balanceOf(address account, uint256 id)`: Check balance of a specific token
- `safeBatchTransferFrom(...)`: Transfer multiple tokens in one transaction

---

## 🛠️ Technical Details

### Project Setup

- **Solidity Version**: ^0.8.20
- **Framework**: Hardhat
- **Network**: Sepolia Testnet
- **Storage**: IPFS (via Pinata)
- **OpenZeppelin Contracts**: ^5.4.0

### ERC721 Features

- ✅ Soulbound (non-transferable) tokens
- ✅ On-chain student information storage
- ✅ IPFS-based metadata storage
- ✅ Transfer prevention enforced at contract level
- ✅ Approval functions disabled

### ERC1155 Features

- ✅ Multi-token standard (10 different token types)
- ✅ Batch operations support
- ✅ Gas-efficient transfers
- ✅ Character metadata with attributes
- ✅ Rarity system implementation

## 🔐 Security

- Built with [OpenZeppelin Contracts](https://openzeppelin.com/contracts/)
- Both contracts verified on Etherscan
- Security best practices implemented
- Access control via Ownable pattern

## 📁 Project Structure

```
├── contracts/
│   ├── SoulboundVisitCardERC721.sol    # ERC721 Soulbound NFT
│   └── GameCharacterCollectionERC1155.sol  # ERC1155 Multi-token Collection
├── scripts/
│   ├── deploy-student-card.js       # Deploy ERC721 contract
│   ├── deploy-erc1155.js            # Deploy ERC1155 contract
│   └── generate-1155-metadata.js   # Generate ERC1155 metadata
├── metadata/
│   ├── student-card/                # ERC721 metadata
│   └── erc1155/                     # ERC1155 metadata (10 files)
└── hardhat.config.js
```

## 🚀 Deployment

### ERC721 Deployment
```bash
npx hardhat run scripts/deploy-student-card.js --network sepolia
```

### ERC1155 Deployment
```bash
npx hardhat run scripts/deploy-erc1155.js --network sepolia
```

## 📝 License

MIT

---

**Note**: These are testnet deployments for educational purposes.
