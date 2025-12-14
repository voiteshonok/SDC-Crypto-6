import hre from "hardhat";
const { ethers } = hre;

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // Step 1: Deploy MyTokenV1 (implementation)
  console.log("\n1. Deploying MyTokenV1...");
  const MyTokenV1 = await ethers.getContractFactory("MyTokenV1");
  const tokenV1 = await MyTokenV1.deploy();
  await tokenV1.deployed();
  console.log("MyTokenV1 deployed at:", tokenV1.address);

  // Step 2: Deploy SimpleProxy pointing to V1
  console.log("\n2. Deploying SimpleProxy...");
  const SimpleProxy = await ethers.getContractFactory("SimpleProxy");
  const proxy = await SimpleProxy.deploy(tokenV1.address);
  await proxy.deployed();
  console.log("Proxy deployed at:", proxy.address);

  // Step 3: Initialize proxy with V1 logic
  console.log("\n3. Initializing proxy...");
  const tokenProxy = MyTokenV1.attach(proxy.address);
  const initTx = await tokenProxy.initialize(
    deployer.address,
    ethers.utils.parseEther("1000")
  );
  await initTx.wait();
  console.log("Proxy initialized");

  // Step 4: Interact with proxy as MyTokenV1
  console.log("\n4. Checking initial balance...");
  const initialBalance = await tokenProxy.balanceOf(deployer.address);
  console.log(
    "Initial balance:",
    ethers.utils.formatEther(initialBalance),
    "MTK"
  );

  // Mint tokens through proxy
  console.log("\n5. Minting tokens through proxy...");
  const mintTx = await tokenProxy.mint(
    deployer.address,
    ethers.utils.parseEther("500")
  );
  await mintTx.wait();
  console.log("Minted 500 tokens");

  const balanceAfterMint = await tokenProxy.balanceOf(deployer.address);
  console.log(
    "Balance after mint:",
    ethers.utils.formatEther(balanceAfterMint),
    "MTK"
  );

  // Transfer tokens
  console.log("\n6. Transferring tokens...");
  const [, account2] = await ethers.getSigners();
  const transferTx = await tokenProxy.transfer(
    account2.address,
    ethers.utils.parseEther("100")
  );
  await transferTx.wait();
  console.log("Transferred 100 tokens to:", account2.address);

  const balanceAccount2 = await tokenProxy.balanceOf(account2.address);
  console.log(
    "Account2 balance:",
    ethers.utils.formatEther(balanceAccount2),
    "MTK"
  );

  // Step 7: Deploy MyTokenV2 (new implementation)
  console.log("\n7. Deploying MyTokenV2...");
  const MyTokenV2 = await ethers.getContractFactory("MyTokenV2");
  const tokenV2 = await MyTokenV2.deploy();
  await tokenV2.deployed();
  console.log("MyTokenV2 deployed at:", tokenV2.address);

  // Step 8: Upgrade proxy to V2
  console.log("\n8. Upgrading proxy to V2...");
  const proxyAdmin = SimpleProxy.attach(proxy.address);
  const upgradeTx = await proxyAdmin.upgradeTo(tokenV2.address);
  await upgradeTx.wait();
  console.log("Proxy upgraded to V2");

  // Step 9: Verify upgrade
  console.log("\n9. Verifying upgrade...");
  const tokenProxyV2 = MyTokenV2.attach(proxy.address);

  const balanceAfterUpgrade = await tokenProxyV2.balanceOf(deployer.address);
  console.log(
    "Balance after upgrade:",
    ethers.utils.formatEther(balanceAfterUpgrade),
    "MTK"
  );

  const version = await tokenProxyV2.version();
  console.log("Version:", version);

  const balanceAccount2AfterUpgrade = await tokenProxyV2.balanceOf(
    account2.address
  );
  console.log(
    "Account2 balance after upgrade:",
    ethers.utils.formatEther(balanceAccount2AfterUpgrade),
    "MTK"
  );

  console.log("\n✅ Deployment and upgrade complete!");
  console.log("Proxy address:", proxy.address);
  console.log("V1 implementation:", tokenV1.address);
  console.log("V2 implementation:", tokenV2.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
