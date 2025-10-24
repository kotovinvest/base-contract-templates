import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const name = "BaseNFT";
  const symbol = "BNFT";
  const baseURI = "ipfs://YOUR_CID/";

  const ERC721Mintable = await ethers.getContractFactory("ERC721Mintable");
  const erc721 = await ERC721Mintable.deploy(name, symbol, deployer.address, baseURI);
  await erc721.waitForDeployment();

  const address = await erc721.getAddress();
  console.log("ERC721Mintable deployed to:", address);
  console.log("Constructor args:", [name, symbol, deployer.address, baseURI]);

  // Для демонстрации: минт одного токена на адрес деплоера (опционально)
  const tx = await erc721.mintTo(deployer.address);
  await tx.wait();
  console.log("Minted tokenId #1 to:", deployer.address);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
