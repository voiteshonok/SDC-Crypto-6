import hre from "hardhat";
import { ethers } from "ethers";

async function main() {
  // Get network configuration
  const network = await hre.network;
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  
  // Use the first Hardhat test account private key
  const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const wallet = new ethers.Wallet(privateKey, provider);
  
  console.log("Deploying contract with account:", wallet.address);

  // Read the contract artifact
  const contractArtifact = await hre.artifacts.readArtifact("MyToken");
  
  // Create contract factory
  const MyTokenFactory = new ethers.ContractFactory(
    contractArtifact.abi,
    contractArtifact.bytecode,
    wallet
  );
  
  const myToken = await MyTokenFactory.deploy(ethers.parseEther("1000000"));
  await myToken.waitForDeployment();

  console.log("MyToken deployed to:", await myToken.getAddress());
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });

