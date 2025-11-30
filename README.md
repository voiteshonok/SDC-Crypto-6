# ERC20 Token Project

A complete ERC20 token implementation using Hardhat, OpenZeppelin contracts, and comprehensive testing.

## 📋 Overview

This project implements a custom ERC20 token called **MyToken (MTK)** with the following features:

- Standard ERC20 token functionality (transfers, balances, approvals)
- Owner-restricted minting capability
- Built on OpenZeppelin's battle-tested contracts
- Comprehensive test suite covering all functionality and edge cases

## 🏗️ Project Structure

```
Task 6/
├── contracts/
│   └── MyToken.sol          # ERC20 token contract
├── scripts/
│   └── deploy.js           # Deployment script
├── test/
│   └── MyToken.test.js     # Test suite
├── hardhat.config.js        # Hardhat configuration
├── package.json             # Dependencies
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone or navigate to the project directory:
```bash
cd "Task 6"
```

2. Install dependencies:
```bash
npm install
```

This will install:
- Hardhat (development environment)
- OpenZeppelin Contracts (ERC20 implementation)
- Ethers.js (Ethereum library)
- Mocha & Chai (testing framework)

## 📝 Deliverables

### 1. Solidity Contract (`MyToken.sol`)

**Location:** `contracts/MyToken.sol`

The contract extends OpenZeppelin's `ERC20` and `Ownable` contracts:

- **Token Name:** MyToken
- **Token Symbol:** MTK
- **Initial Supply:** Set during deployment
- **Features:**
  - Standard ERC20 functionality (transfer, balanceOf, etc.)
  - Owner-restricted `mint()` function
  - Automatic ownership assignment to deployer

**Key Functions:**
```solidity
constructor(uint256 initialSupply)  // Deploys with initial supply
mint(address to, uint256 amount)    // Owner-only minting function
```

### 2. Deployment Script (`deploy.js`)

**Location:** `scripts/deploy.js`

Deploys the MyToken contract to a local Hardhat network with an initial supply of 1,000,000 tokens.

**Usage:**
```bash
# Start a local Hardhat node (in one terminal)
npx hardhat node

# Deploy the contract (in another terminal)
npx hardhat run scripts/deploy.js --network localhost
```

**Output:**
```
Deploying contract with account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
MyToken deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### 3. Test Suite (`MyToken.test.js`)

**Location:** `test/MyToken.test.js`

Comprehensive test coverage including:

#### Deployment Tests
- ✅ Correct initial supply assignment
- ✅ Owner assignment verification
- ✅ Token name and symbol verification

#### Minting Tests
- ✅ Owner can mint new tokens
- ✅ Total supply increases on minting
- ✅ Non-owner cannot mint (reverts)

#### Transfer Tests
- ✅ Transfers between accounts
- ✅ Transfer event emission
- ✅ Multiple transfers
- ✅ Cross-account transfers

#### Edge Cases
- ✅ Reverts when transferring more than balance
- ✅ Reverts when transferring to zero address
- ✅ Allows zero-amount transfers
- ✅ Allows transferring entire balance
- ✅ Handles multiple small transfers correctly

**Run Tests:**
```bash
# Make sure Hardhat node is running
npx hardhat node

# Run tests (in another terminal)
npm test
```

## 🔧 Development Commands

### Compile Contracts
```bash
npx hardhat compile
```

### Run Tests
```bash
npm test
```

### Deploy to Local Network
```bash
# Terminal 1: Start local node
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy.js --network localhost
```

### Clean Build Artifacts
```bash
npx hardhat clean
```

## 📊 Contract Details

### Contract Address (Local Deployment)
When deployed to localhost, the contract address will be displayed in the console.

### Token Specifications
- **Name:** MyToken
- **Symbol:** MTK
- **Decimals:** 18 (standard ERC20)
- **Initial Supply:** 1,000,000 MTK (configurable in deployment script)

### Access Control
- **Owner:** The account that deploys the contract
- **Minting:** Restricted to owner only via `onlyOwner` modifier

## 🧪 Testing

The test suite uses Mocha and Chai for assertions. Tests are organized into:

1. **Deployment Tests** - Verify contract initialization
2. **Minting Tests** - Test owner-restricted minting
3. **Transfer Tests** - Test token transfers between accounts
4. **Edge Cases** - Test error conditions and boundary cases

**Test Coverage:**
- ✅ 15 test cases
- ✅ All core functionality tested
- ✅ Edge cases covered
- ✅ Access control verified

## 🔐 Security Features

- Uses OpenZeppelin's audited contracts
- Owner-only minting prevents unauthorized token creation
- Standard ERC20 security practices
- Reverts on invalid operations (insufficient balance, zero address, etc.)

## 📦 Dependencies

### Production
- `@openzeppelin/contracts` - Secure, community-vetted smart contracts

### Development
- `hardhat` - Ethereum development environment
- `@nomicfoundation/hardhat-ethers` - Hardhat plugin for ethers.js
- `ethers` - Ethereum library
- `chai` - Assertion library
- `mocha` - Test framework

## 🛠️ Configuration

### Hardhat Config (`hardhat.config.js`)
- Solidity version: 0.8.20
- Network: localhost (http://127.0.0.1:8545)
- ESM module support enabled

## 📚 Additional Resources

- [OpenZeppelin Contracts Documentation](https://docs.openzeppelin.com/contracts)
- [Hardhat Documentation](https://hardhat.org/docs)
- [ERC20 Token Standard](https://eips.ethereum.org/EIPS/eip-20)

## 🐛 Troubleshooting

### Nonce Errors
If you encounter "nonce too low" errors:
1. Restart the Hardhat node: `npx hardhat node`
2. Run tests again: `npm test`

### Compilation Errors
If contracts fail to compile:
1. Clean artifacts: `npx hardhat clean`
2. Recompile: `npx hardhat compile`

### Test Failures
Ensure the Hardhat node is running before executing tests:
```bash
# Terminal 1
npx hardhat node

# Terminal 2
npm test
```

## 📄 License

MIT

## 👤 Author

University Cryptography Course - Task 6

---

**Note:** This is a development/educational project. For production use, ensure proper security audits and testing.

