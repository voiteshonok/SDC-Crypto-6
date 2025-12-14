import hre from "hardhat";
const { ethers } = hre;

function getExplorerLink(hash, networkName = "sepolia") {
  const networkMap = {
    sepolia: "sepolia.etherscan.io",
    goerli: "goerli.etherscan.io",
    blastSepolia: "sepolia.blastscan.io"
  };
  const explorer = networkMap[networkName] || "etherscan.io";
  const type = hash.length === 66 ? "tx" : "address";
  return `https://${explorer}/${type}/${hash}`;
}

async function sendTx(txPromise, label, networkName) {
  const tx = await txPromise;
  const receipt = await tx.wait();
  console.log(`✓ ${label}: ${getExplorerLink(receipt.transactionHash, networkName)}`);
  return receipt;
}

async function main() {
  const network = hre.network;
  const networkName = network.name === "hardhat" ? "localhost" : network.name;
  
  const [deployer] = await ethers.getSigners();
  console.log(
    `\n🚀 Deploying with: ${deployer.address} \n   ${getExplorerLink(
      deployer.address,
      networkName
    )}`
  );

  // Step 1: Deploy MyTokenV1 implementation
  const MyTokenV1 = await ethers.getContractFactory("MyTokenV1");
  const tokenV1 = await MyTokenV1.deploy();
  await tokenV1.deployed();
  console.log(
    `\n1. V1 Impl:   ${tokenV1.address} (${getExplorerLink(tokenV1.address, networkName)})`
  );

  // Step 2: Deploy SimpleProxy pointing to V1
  const SimpleProxy = await ethers.getContractFactory("SimpleProxy");
  const proxy = await SimpleProxy.deploy(tokenV1.address);
  await proxy.deployed();
  console.log(
    `2. Proxy:     ${proxy.address} (${getExplorerLink(proxy.address, networkName)})`
  );

  // Step 3: Initialize proxy with V1 logic
  const tokenProxy = MyTokenV1.attach(proxy.address);
  await sendTx(
    tokenProxy.initialize(deployer.address, ethers.utils.parseEther("1000")),
    "Initialized (1000 MTK)",
    networkName
  );

  // Step 4: Test V1 - Mint and Transfer
  console.log("\n🧪 Testing V1...");
  await sendTx(
    tokenProxy.mint(deployer.address, ethers.utils.parseEther("500")),
    "Minted 500",
    networkName
  );
  await sendTx(
    tokenProxy.transfer(deployer.address, ethers.utils.parseEther("100")),
    "Transferred 100",
    networkName
  );
  let balance = await tokenProxy.balanceOf(deployer.address);
  console.log(`   Balance V1: ${ethers.utils.formatEther(balance)} MTK`);

  // Step 5: Deploy MyTokenV2 implementation
  console.log("\n📦 Upgrading to V2...");
  const MyTokenV2 = await ethers.getContractFactory("MyTokenV2");
  const tokenV2 = await MyTokenV2.deploy();
  await tokenV2.deployed();
  console.log(
    `3. V2 Impl:   ${tokenV2.address} (${getExplorerLink(tokenV2.address, networkName)})`
  );

  // Step 6: Upgrade proxy to V2
  const proxyContract = SimpleProxy.attach(proxy.address);
  await sendTx(
    proxyContract.upgradeTo(tokenV2.address),
    "Upgraded to V2",
    networkName
  );

  // Step 7: Verify V2 upgrade
  console.log("\n✅ Verifying V2...");
  const tokenProxyV2 = MyTokenV2.attach(proxy.address);

  balance = await tokenProxyV2.balanceOf(deployer.address);
  console.log(`   Preserved Balance: ${ethers.utils.formatEther(balance)} MTK`);
  const version = await tokenProxyV2.version();
  console.log(`   Version: ${version}`);

  // Step 8: Test V2 - Mint and Transfer
  await sendTx(
    tokenProxyV2.mint(deployer.address, ethers.utils.parseEther("300")),
    "Minted V2 (300)",
    networkName
  );
  await sendTx(
    tokenProxyV2.transfer(deployer.address, ethers.utils.parseEther("50")),
    "Transferred V2 (50)",
    networkName
  );

  balance = await tokenProxyV2.balanceOf(deployer.address);
  console.log(`   Final Balance: ${ethers.utils.formatEther(balance)} MTK`);

  console.log("\n=== Deployment Summary ===");
  console.log("Proxy Address (Token Address):", proxy.address);
  console.log("V1 Implementation:", tokenV1.address);
  console.log("V2 Implementation:", tokenV2.address);
  console.log("Version:", version);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
