# ERC20 Upgradeable Proxy Token

Upgradeable ERC20 token implementation using the Transparent Proxy pattern on Sepolia testnet.

## 📋 Overview

This project implements an upgradeable ERC20 token with:
- **MyTokenV1**: Initial ERC20 implementation with mint functionality
- **MyTokenV2**: Upgraded version with `version()` function
- **SimpleProxy**: Custom transparent proxy using delegatecall pattern

## 🏗️ Project Structure

```
contracts/
├── SimpleProxy.sol    # Transparent proxy contract
├── MyTokenV1.sol      # V1 ERC20 implementation
└── MyTokenV2.sol      # V2 ERC20 implementation

scripts/
├── deploy.js          # Local deployment script
└── deploy-testnet.js  # Testnet deployment (all-in-one)
```

## 🚀 Quick Start

### Prerequisites

- Node.js and npm
- MetaMask wallet with Sepolia testnet ETH
- `.env` file with your configuration

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file:

```bash
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE
SEPOLIA_RPC_URL=https://1rpc.io/sepolia
```

### Deployment

**Local (Hardhat):**
```bash
npm run deploy
```

**Sepolia Testnet:**
```bash
npm run deploy:testnet
```

## 📊 Deployed Contracts (Sepolia)

- **Proxy Address (Token)**: [`0x5e28abf79341B307466Ac6437AEc8715b0cE09Ff`](https://sepolia.etherscan.io/address/0x5e28abf79341B307466Ac6437AEc8715b0cE09Ff)
- **V1 Implementation**: [`0x00aF9686d051fb86c3FEb7Af724bE6A4acc6a8AE`](https://sepolia.etherscan.io/address/0x00aF9686d051fb86c3FEb7Af724bE6A4acc6a8AE)
- **V2 Implementation**: [`0x8c65CB6503693d57Ec2f5b1ABDC08A769365A6f8`](https://sepolia.etherscan.io/address/0x8c65CB6503693d57Ec2f5b1ABDC08A769365A6f8)

## ✅ Verification

### V1 Operations
- ✅ Initialized: [Transaction](https://sepolia.etherscan.io/tx/0x61c5f1e1b2e01a653f8ee41374936b43dbb503011c7b63d2b07b086cc676a245)
- ✅ Minted 500 MTK: [Transaction](https://sepolia.etherscan.io/tx/0xffeb2d334501fe8653102af2e5085a8467862e66916e49a0d0426b1a7fc53c9d)
- ✅ Transferred 100 MTK: [Transaction](https://sepolia.etherscan.io/tx/0x2b5760bf7478a2e7485e1f07566a1edfd0cd1daa1daacd6b1739892d511a3d75)

### Upgrade
- ✅ Upgraded to V2: [Transaction](https://sepolia.etherscan.io/tx/0xde5daa93600c8413007e34fbe043edeb10383a7348508c955790ba5fb421ad53)

### V2 Operations
- ✅ Minted 300 MTK: [Transaction](https://sepolia.etherscan.io/tx/0xa9128cd823836f38590a8033c55446364cc2866cde21ccd8244d5e45099c97d9)
- ✅ Transferred 50 MTK: [Transaction](https://sepolia.etherscan.io/tx/0x7821e6c807fd33167100123aaae61b111725100b369c8e5ea007d192d0af806f)

### Results
- ✅ Balance preserved after upgrade: 1500.0 MTK
- ✅ Version function returns: "V2"
- ✅ Final balance: 1800.0 MTK

## 🔍 View on Etherscan

- **Proxy Contract**: [View on Etherscan](https://sepolia.etherscan.io/address/0x5e28abf79341B307466Ac6437AEc8715b0cE09Ff)
- **Call `version()`**: Go to "Contract" → "Read Contract" → `version()` → Query

## 📝 NPM Scripts

- `npm run compile` - Compile Solidity contracts
- `npm run deploy` - Deploy to local Hardhat network
- `npm run deploy:testnet` - Deploy to Sepolia testnet

## 🔐 Security Notes

- Never commit `.env` file to git
- Use test wallets only
- Private keys should start with `0x`

## 📚 Technologies

- **Hardhat** v2.27.2
- **Ethers.js** v5.8.0
- **OpenZeppelin Contracts** v5.4.0
- **Solidity** 0.8.0
