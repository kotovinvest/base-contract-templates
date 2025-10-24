import { expect } from "chai";
import { ethers } from "hardhat";

describe("ERC20Mintable", function () {
  it("mints initial supply to owner and allows owner to mint", async () => {
    const [owner, user] = await ethers.getSigners();

    const name = "BaseToken";
    const symbol = "BASE";
    const initial = ethers.parseUnits("1000", 18);

    const ERC20Mintable = await ethers.getContractFactory("ERC20Mintable");
    const erc20 = await ERC20Mintable.deploy(name, symbol, owner.address, initial);
    await erc20.waitForDeployment();

    expect(await erc20.balanceOf(owner.address)).to.equal(initial);

    const add = ethers.parseUnits("250", 18);
    await expect(erc20.connect(owner).mint(user.address, add)).to.emit(erc20, "Transfer");
    expect(await erc20.balanceOf(user.address)).to.equal(add);

    await expect(erc20.connect(user).mint(user.address, add)).to.be.revertedWithCustomError(
      erc20,
      "OwnableUnauthorizedAccount"
    );
  });
});
