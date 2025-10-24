import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const name = "BaseToken";
  const symbol = "BASE";
  // Пример: 1_000_000 * 10^18
  const initialSupply = ethers.parseUnits("1000000", 18);

  const ERC20Mintable = await ethers.getContractFactory("ERC20Mintable");
  const erc20 = await ERC20Mintable.deploy(name, symbol, deployer.address, initialSupply);
  await erc20.waitForDeployment();

  const address = await erc20.getAddress();
  console.log("ERC20Mintable deployed to:", address);
  console.log("Constructor args:", [name, symbol, deployer.address, initialSupply.toString()]);
  console.log("Remember to verify after a few blocks.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
