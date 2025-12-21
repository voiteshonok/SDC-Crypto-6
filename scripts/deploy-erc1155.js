// scripts/deploy-erc1155.js
import hre from "hardhat";
import fs from "fs";

async function main() {
  const signers = await hre.ethers.getSigners();
  const deployer = signers[0];
  const student = signers[1] || signers[0]; // Use deployer if no second signer
  
  console.log("🚀 Deploying ERC-1155 Game Character Collection...");
  console.log("Deployer:", deployer.address);
  console.log("Student wallet:", student.address);
  console.log("Balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());
  
  const metadataCID = "bafybeifocjcu5jxkd4ylq6jixaalzdb63w5zdmwz65red6m3w7vehrk7vu"; // Replace after upload
  const baseURI = `ipfs://${metadataCID}/`;
  
  console.log("\n📁 Using base URI:", baseURI);
  
  // Deploy contract
  const GameCharacterCollectionERC1155 = await hre.ethers.getContractFactory("GameCharacterCollectionERC1155");
  const gameCollection = await GameCharacterCollectionERC1155.deploy(
    deployer.address, // Initial owner
    baseURI           // Base URI for metadata
  );
  
  await gameCollection.waitForDeployment();
  const contractAddress = await gameCollection.getAddress();
  console.log("\n✅ Contract deployed to:", contractAddress);
  
  // Mint full collection (10 NFTs - one of each character)
  console.log("\n🎨 Minting full collection (10 NFTs)...");
  const mintTx = await gameCollection.mintFullCollection(deployer.address);
  await mintTx.wait();
  console.log("✅ Full collection minted to deployer!");
  
  // Verify we have one of each
  console.log("\n📊 Verifying balances...");
  for (let i = 1; i <= 10; i++) {
    const balance = await gameCollection.balanceOf(deployer.address, i);
    console.log(`  Token ${i} (${await gameCollection.getCharacterName(i)}): ${balance}`);
  }
  
  // Send 2 NFTs to student wallet (as per requirements)
  console.log("\n🎁 Sending 2 NFTs to student wallet...");
  
  // Send Kitty (ID: 1) and Bunny (ID: 2) to student
  const ids = [1, 2];
  const amounts = [1, 1];
  
  const transferTx = await gameCollection.safeBatchTransferFrom(
    deployer.address,
    student.address,
    ids,
    amounts,
    "0x"
  );
  await transferTx.wait();
  
  console.log("✅ Sent Kitty (ID:1) and Bunny (ID:2) to student!");
  
  // Verify student now owns them
  console.log("\n🔍 Student's new balances:");
  const studentBalance1 = await gameCollection.balanceOf(student.address, 1);
  const studentBalance2 = await gameCollection.balanceOf(student.address, 2);
  console.log(`  Kitty (ID:1): ${studentBalance1}`);
  console.log(`  Bunny (ID:2): ${studentBalance2}`);
  
  // Demonstrate batch transfer back (for testing)
  console.log("\n🔄 Demonstrating batch transfer back (optional)...");
  const returnTx = await gameCollection.connect(student).safeBatchTransferFrom(
    student.address,
    deployer.address,
    [1, 2],
    [1, 1],
    "0x"
  );
  await returnTx.wait();
  console.log("✅ Batch transfer demonstrated successfully!");
  
  // Verify contract on Etherscan
  console.log("\n🔗 Verifying on Etherscan...");
  try {
    await hre.run("verify:verify", {
      address: contractAddress,
      constructorArguments: [deployer.address, baseURI],
    });
    console.log("✅ Contract verified!");
  } catch (error) {
    console.log("Verification note:", error.message);
  }
  
  console.log("\n🎉 ERC-1155 Deployment Complete!");
  console.log("\n📋 Summary:");
  console.log("- Contract:", contractAddress);
  console.log("- Owner:", deployer.address);
  console.log("- Total character types: 10");
  console.log("- Minted: 10 NFTs (one of each character)");
  console.log("- Transferred to student: 2 NFTs (Kitty & Bunny)");
  console.log("\n🔗 Etherscan:", `https://sepolia.etherscan.io/address/${contractAddress}`);
  
  // Save deployment info
  const deploymentInfo = {
    contractAddress: contractAddress,
    deployer: deployer.address,
    student: student.address,
    baseURI: baseURI,
    metadataCID: metadataCID,
    tokenIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    deploymentTime: new Date().toISOString()
  };
  
  fs.writeFileSync(
    'erc1155-deployment-final.json',
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log("\n💾 Deployment info saved to: erc1155-deployment-final.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });