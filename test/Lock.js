const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SwapExamples", function () {
  it("stores the configured Uniswap router", async function () {
    const [router] = await ethers.getSigners();
    const swap = await ethers.deployContract("SwapExamples", [router.address]);

    expect(await swap.swapRouter()).to.equal(router.address);
    expect(await swap.poolFee()).to.equal(3000n);
  });
});

describe("Token", function () {
  it("mints whole tokens using the ERC-20 decimals", async function () {
    const [recipient] = await ethers.getSigners();
    const token = await ethers.deployContract("Token");

    await expect(token.mint(2))
      .to.emit(token, "Transfer")
      .withArgs(ethers.ZeroAddress, recipient.address, ethers.parseEther("2"));
    expect(await token.balanceOf(recipient.address)).to.equal(ethers.parseEther("2"));
  });
});
