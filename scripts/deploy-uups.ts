import { ethers, upgrades } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const name = "UpgradeableBaseToken";
  const symbol = "uBASE";
  const initialSupply = ethers.parseUnits("500000", 18);

  const UUPS = await ethers.getContractFactory("UUPSUpgradeableToken");
  const proxy = await upgrades.deployProxy(
    UUPS,
    [name, symbol, deployer.address, initialSupply],
    { initializer: "initialize", kind: "uups" }
  );
  await proxy.waitForDeployment();

  const proxyAddress = await proxy.getAddress();
  console.log("UUPSUpgradeableToken proxy deployed to:", proxyAddress);

  const implAddress = await upgrades.erc1967.getImplementationAddress(proxyAddress);
  console.log("Implementation address:", implAddress);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
