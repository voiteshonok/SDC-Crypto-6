import { expect } from "chai";
import hre from "hardhat";
import { ethers } from "ethers";

describe("MyToken", function () {
  let provider;
  let deployer;
  let account1;
  let account2;
  let myToken;
  let MyTokenFactory;
  const initialSupply = ethers.parseEther("1000000");

  beforeEach(async function () {
    // Set up provider and accounts
    provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    
    // Hardhat test account private keys
    const deployerKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
    const account1Key = "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d";
    const account2Key = "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a";
    
    deployer = new ethers.Wallet(deployerKey, provider);
    account1 = new ethers.Wallet(account1Key, provider);
    account2 = new ethers.Wallet(account2Key, provider);
    
    // Read the contract artifact
    const contractArtifact = await hre.artifacts.readArtifact("MyToken");
    
    // Create contract factory
    MyTokenFactory = new ethers.ContractFactory(
      contractArtifact.abi,
      contractArtifact.bytecode,
      deployer
    );
    
    // Deploy contract and wait for it to be fully deployed
    myToken = await MyTokenFactory.deploy(initialSupply);
    const deployReceipt = await myToken.deploymentTransaction()?.wait();
    // Wait a bit to ensure state is synced
    await new Promise(resolve => setTimeout(resolve, 100));
  });

  describe("Deployment", function () {
    it("Should deploy with correct initial supply", async function () {
      const balance = await myToken.balanceOf(deployer.address);
      expect(balance).to.equal(initialSupply);
    });

    it("Should set the deployer as owner", async function () {
      const owner = await myToken.owner();
      expect(owner).to.equal(deployer.address);
    });

    it("Should have correct token name and symbol", async function () {
      expect(await myToken.name()).to.equal("MyToken");
      expect(await myToken.symbol()).to.equal("MTK");
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint new tokens", async function () {
      const mintAmount = ethers.parseEther("500000");
      const initialBalance = await myToken.balanceOf(account1.address);
      
      const tx = await myToken.connect(deployer).mint(account1.address, mintAmount);
      await tx.wait();
      
      const newBalance = await myToken.balanceOf(account1.address);
      expect(newBalance).to.equal(initialBalance + mintAmount);
    });

    it("Should increase total supply when minting", async function () {
      const mintAmount = ethers.parseEther("200000");
      const initialTotalSupply = await myToken.totalSupply();
      
      const tx = await myToken.connect(deployer).mint(account1.address, mintAmount);
      await tx.wait();
      
      const newTotalSupply = await myToken.totalSupply();
      expect(newTotalSupply).to.equal(initialTotalSupply + mintAmount);
    });

    it("Should prevent non-owner from minting", async function () {
      const mintAmount = ethers.parseEther("100000");
      
      try {
        await myToken.connect(account1).mint(account2.address, mintAmount);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      const transferAmount = ethers.parseEther("100000");
      const initialDeployerBalance = await myToken.balanceOf(deployer.address);
      const initialAccount1Balance = await myToken.balanceOf(account1.address);
      
      const tx = await myToken.connect(deployer).transfer(account1.address, transferAmount);
      await tx.wait();
      
      const newDeployerBalance = await myToken.balanceOf(deployer.address);
      const newAccount1Balance = await myToken.balanceOf(account1.address);
      
      expect(newDeployerBalance).to.equal(initialDeployerBalance - transferAmount);
      expect(newAccount1Balance).to.equal(initialAccount1Balance + transferAmount);
    });

    it("Should emit Transfer event on successful transfer", async function () {
      const transferAmount = ethers.parseEther("50000");
      
      const tx = await myToken.connect(deployer).transfer(account1.address, transferAmount);
      const receipt = await tx.wait();
      
      // Check that a Transfer event was emitted
      const transferEvent = receipt.logs.find(
        log => {
          try {
            const parsed = myToken.interface.parseLog(log);
            return parsed && parsed.name === "Transfer";
          } catch {
            return false;
          }
        }
      );
      
      expect(transferEvent).to.not.be.undefined;
    });

    it("Should allow multiple transfers", async function () {
      const transfer1 = ethers.parseEther("10000");
      const transfer2 = ethers.parseEther("20000");
      
      const tx1 = await myToken.connect(deployer).transfer(account1.address, transfer1);
      await tx1.wait();
      
      const tx2 = await myToken.connect(deployer).transfer(account2.address, transfer2);
      await tx2.wait();
      
      expect(await myToken.balanceOf(account1.address)).to.equal(transfer1);
      expect(await myToken.balanceOf(account2.address)).to.equal(transfer2);
    });

    it("Should allow account1 to transfer to account2", async function () {
      const initialTransfer = ethers.parseEther("50000");
      const transferAmount = ethers.parseEther("20000");
      
      // First, give account1 some tokens
      const tx1 = await myToken.connect(deployer).transfer(account1.address, initialTransfer);
      await tx1.wait();
      
      // Then account1 transfers to account2
      const tx2 = await myToken.connect(account1).transfer(account2.address, transferAmount);
      await tx2.wait();
      
      expect(await myToken.balanceOf(account1.address)).to.equal(initialTransfer - transferAmount);
      expect(await myToken.balanceOf(account2.address)).to.equal(transferAmount);
    });
  });

  describe("Edge Cases", function () {
    it("Should revert when transferring more tokens than available balance", async function () {
      const balance = await myToken.balanceOf(account1.address);
      const excessiveAmount = balance + ethers.parseEther("1");
      
      try {
        await myToken.connect(account1).transfer(account2.address, excessiveAmount);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });

    it("Should revert when transferring to zero address", async function () {
      const transferAmount = ethers.parseEther("1000");
      const zeroAddress = ethers.ZeroAddress;
      
      try {
        await myToken.connect(deployer).transfer(zeroAddress, transferAmount);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });

    it("Should allow transferring zero tokens", async function () {
      const initialBalance = await myToken.balanceOf(account1.address);
      
      const tx = await myToken.connect(deployer).transfer(account1.address, 0);
      await tx.wait();
      
      const newBalance = await myToken.balanceOf(account1.address);
      expect(newBalance).to.equal(initialBalance);
    });

    it("Should allow transferring entire balance", async function () {
      const transferAmount = ethers.parseEther("50000");
      
      // Give account1 some tokens
      const tx1 = await myToken.connect(deployer).transfer(account1.address, transferAmount);
      await tx1.wait();
      
      // Transfer entire balance
      const tx2 = await myToken.connect(account1).transfer(account2.address, transferAmount);
      await tx2.wait();
      
      expect(await myToken.balanceOf(account1.address)).to.equal(0);
      expect(await myToken.balanceOf(account2.address)).to.equal(transferAmount);
    });

    it("Should handle multiple small transfers correctly", async function () {
      const totalAmount = ethers.parseEther("100000");
      const smallAmount = ethers.parseEther("1000");
      const numberOfTransfers = 10;
      
      // Give account1 tokens
      const tx0 = await myToken.connect(deployer).transfer(account1.address, totalAmount);
      await tx0.wait();
      
      // Make multiple small transfers
      for (let i = 0; i < numberOfTransfers; i++) {
        const tx = await myToken.connect(account1).transfer(account2.address, smallAmount);
        await tx.wait();
      }
      
      const expectedAccount1Balance = totalAmount - (smallAmount * BigInt(numberOfTransfers));
      const expectedAccount2Balance = smallAmount * BigInt(numberOfTransfers);
      
      expect(await myToken.balanceOf(account1.address)).to.equal(expectedAccount1Balance);
      expect(await myToken.balanceOf(account2.address)).to.equal(expectedAccount2Balance);
    });
  });
});

