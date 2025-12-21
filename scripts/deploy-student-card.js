import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  
  console.log("Deployer address:", deployer.address);
  console.log("Balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());
  
  const metadataCID = "bafybeihw7btlanh2ahze6zybbsyzoubkbkhxbhulz62icuz6k3fwx7aom4"; 
  const baseURI = `ipfs://${metadataCID}/`;
  
  console.log("Using base URI:", baseURI);
  
  // Deploy contract
  const SoulboundVisitCardERC721 = await hre.ethers.getContractFactory("SoulboundVisitCardERC721");
  const studentCard = await SoulboundVisitCardERC721.deploy(
    deployer.address, // Initial owner (you)
    baseURI          // Base URI for metadata
  );
  
  await studentCard.waitForDeployment();
  const contractAddress = await studentCard.getAddress();
  
  console.log("\n✅ Contract deployed to:", contractAddress);
  
  // Mint student card to your wallet
  const studentWallet = deployer.address; // Or replace with another wallet
  
  console.log("\nMinting student card...");
  const tx = await studentCard.mintStudentCard(
    studentWallet,
    "Your Name",        
    "STU2024001",       
    "Blockchain Development", 
    2024                
  );
  
  await tx.wait();
  console.log("✅ Student card minted! Token ID: 1");
  
  // Verify on Etherscan (optional)
  console.log("\nVerifying on Etherscan...");
  try {
    await hre.run("verify:verify", {
      address: contractAddress,
      constructorArguments: [deployer.address, baseURI],
    });
    console.log("✅ Contract verified!");
  } catch (error) {
    console.log("Verification failed (might already be verified):", error.message);
  }
  
  console.log("\n🎉 Done! Check your NFT on:");
  console.log(`1. Etherscan: https://sepolia.etherscan.io/address/${contractAddress}`);
  console.log(`2. OpenSea Testnet: https://testnets.opensea.io/assets/sepolia/${contractAddress}/1`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });