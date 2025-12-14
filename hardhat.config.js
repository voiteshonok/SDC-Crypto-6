import * as dotenv from "dotenv";
dotenv.config();

import "@nomiclabs/hardhat-ethers";

const config = {
  solidity: "0.8.28",
  networks: {
    hardhat: {
      chainId: 1337,
    },
  },
};

// Support for Sepolia network
if (process.env.SEPOLIA_RPC_URL && process.env.PRIVATE_KEY) {
  config.networks.sepolia = {
    url: process.env.SEPOLIA_RPC_URL,
    accounts: [process.env.PRIVATE_KEY],
  };
}

// Support for Blast Sepolia (keep for backward compatibility)
if (process.env.BLAST_SEPOLIA_RPC_URL && process.env.BLAST_PRIVATE_KEY) {
  config.networks.blastSepolia = {
    url: process.env.BLAST_SEPOLIA_RPC_URL,
    accounts: [process.env.BLAST_PRIVATE_KEY],
  };
}

export default config;