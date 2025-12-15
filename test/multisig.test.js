const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MultiSigWallet", function () {
  async function deployFixture() {
    const [owner1, owner2, owner3, other] = await ethers.getSigners();

    const owners = [owner1.address, owner2.address, owner3.address];
    const requiredConfirmations = 2;

    const MultiSigWallet = await ethers.getContractFactory("MultiSigWallet");
    const wallet = await MultiSigWallet.deploy(owners, requiredConfirmations);
    await wallet.waitForDeployment();

    return { wallet, owner1, owner2, owner3, other };
  }

  it("deploys with correct owners and threshold", async function () {
    const { wallet, owner1, owner2, owner3 } = await deployFixture();

    expect(await wallet.requiredConfirmations()).to.equal(2);

    const owners = await wallet.getOwners();
    expect(owners).to.deep.equal([
      owner1.address,
      owner2.address,
      owner3.address,
    ]);
  });

  it("accepts ether deposits", async function () {
    const { wallet, owner1 } = await deployFixture();

    const tx = await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });
    await tx.wait();

    const balance = await ethers.provider.getBalance(
      await wallet.getAddress()
    );
    expect(balance).to.equal(ethers.parseEther("1"));
  });

  it("allows owner to submit transaction", async function () {
    const { wallet, owner1, owner2 } = await deployFixture();

    // fund wallet
    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });

    const to = owner2.address;
    const value = ethers.parseEther("0.5");
    const data = "0x";

    const submitTx = await wallet
      .connect(owner1)
      .submitTransaction(to, value, data);
    await expect(submitTx)
      .to.emit(wallet, "SubmitTransaction")
      .withArgs(owner1.address, 0, to, value, data);

    const txCount = await wallet.getTransactionCount();
    expect(txCount).to.equal(1);

    const txInfo = await wallet.getTransaction(0);
    expect(txInfo.to).to.equal(to);
    expect(txInfo.value).to.equal(value);
    expect(txInfo.executed).to.equal(false);
    expect(txInfo.numConfirmations).to.equal(0);
  });

  it("requires owner to confirm and reach threshold before execution", async function () {
    const { wallet, owner1, owner2, owner3 } = await deployFixture();

    // fund wallet
    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });

    const to = owner3.address;
    const value = ethers.parseEther("0.5");
    const data = "0x";

    await wallet.connect(owner1).submitTransaction(to, value, data);

    // confirm by owner1 & owner2
    await expect(wallet.connect(owner1).confirmTransaction(0))
      .to.emit(wallet, "ConfirmTransaction")
      .withArgs(owner1.address, 0);

    await expect(wallet.connect(owner2).confirmTransaction(0))
      .to.emit(wallet, "ConfirmTransaction")
      .withArgs(owner2.address, 0);

    const txInfoBefore = await wallet.getTransaction(0);
    expect(txInfoBefore.numConfirmations).to.equal(2);

    const toBalanceBefore = await ethers.provider.getBalance(to);

    const execTx = await wallet.connect(owner1).executeTransaction(0);
    await expect(execTx)
      .to.emit(wallet, "ExecuteTransaction")
      .withArgs(owner1.address, 0);

    const txInfoAfter = await wallet.getTransaction(0);
    expect(txInfoAfter.executed).to.equal(true);

    const toBalanceAfter = await ethers.provider.getBalance(to);
    expect(toBalanceAfter - toBalanceBefore).to.equal(value);
  });

  it("does not allow duplicate confirmations", async function () {
    const { wallet, owner1, owner2 } = await deployFixture();

    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });

    const to = owner2.address;
    const value = ethers.parseEther("0.1");

    await wallet.connect(owner1).submitTransaction(to, value, "0x");

    await wallet.connect(owner1).confirmTransaction(0);
    await expect(
      wallet.connect(owner1).confirmTransaction(0)
    ).to.be.revertedWith("tx already confirmed");
  });

  it("blocks non-owners from submit/confirm/revoke/execute", async function () {
    const { wallet, owner1, owner2, other } = await deployFixture();

    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });

    await expect(
      wallet.connect(other).submitTransaction(owner2.address, 0, "0x")
    ).to.be.revertedWith("not owner");

    await wallet
      .connect(owner1)
      .submitTransaction(owner2.address, ethers.parseEther("0.1"), "0x");

    await expect(
      wallet.connect(other).confirmTransaction(0)
    ).to.be.revertedWith("not owner");

    await expect(
      wallet.connect(other).revokeConfirmation(0)
    ).to.be.revertedWith("not owner");

    await expect(
      wallet.connect(other).executeTransaction(0)
    ).to.be.revertedWith("not owner");
  });

  it("allows revocation of confirmation before execution", async function () {
    const { wallet, owner1, owner2 } = await deployFixture();

    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });

    await wallet
      .connect(owner1)
      .submitTransaction(owner2.address, ethers.parseEther("0.2"), "0x");

    await wallet.connect(owner1).confirmTransaction(0);
    await wallet.connect(owner2).confirmTransaction(0);

    let txInfo = await wallet.getTransaction(0);
    expect(txInfo.numConfirmations).to.equal(2);

    await expect(wallet.connect(owner2).revokeConfirmation(0))
      .to.emit(wallet, "RevokeConfirmation")
      .withArgs(owner2.address, 0);

    txInfo = await wallet.getTransaction(0);
    expect(txInfo.numConfirmations).to.equal(1);

    // still below threshold, so cannot execute
    await expect(
      wallet.connect(owner1).executeTransaction(0)
    ).to.be.revertedWith("cannot execute tx");
  });

  it("prevents executing already executed transactions", async function () {
    const { wallet, owner1, owner2, owner3 } = await deployFixture();

    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("1"),
    });

    await wallet
      .connect(owner1)
      .submitTransaction(owner3.address, ethers.parseEther("0.3"), "0x");

    await wallet.connect(owner1).confirmTransaction(0);
    await wallet.connect(owner2).confirmTransaction(0);
    await wallet.connect(owner1).executeTransaction(0);

    await expect(
      wallet.connect(owner1).executeTransaction(0)
    ).to.be.revertedWith("tx already executed");
  });

  it("reverts on invalid indices and invalid transactions", async function () {
    const { wallet, owner1, owner2 } = await deployFixture();

    await expect(
      wallet.connect(owner1).confirmTransaction(0)
    ).to.be.revertedWith("tx does not exist");

    await expect(
      wallet.connect(owner1).submitTransaction(
        ethers.ZeroAddress,
        0,
        "0x"
      )
    ).to.be.revertedWith("invalid to");

    await owner1.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther("0.1"),
    });

    await wallet
      .connect(owner1)
      .submitTransaction(
        owner2.address,
        ethers.parseEther("1"), // more than balance
        "0x"
      );
    await wallet.connect(owner1).confirmTransaction(0);
    await wallet.connect(owner2).confirmTransaction(0);

    await expect(
      wallet.connect(owner1).executeTransaction(0)
    ).to.be.revertedWith("tx failed");
  });
});


