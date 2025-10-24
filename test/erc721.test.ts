import { expect } from "chai";
import { ethers } from "hardhat";

describe("ERC721Mintable", function () {
  it("owner can mint and tokenURI is based on baseURI", async () => {
    const [owner, user] = await ethers.getSigners();
    const name = "BaseNFT";
    const symbol = "BNFT";
    const baseURI = "ipfs://cid/";

    const ERC721Mintable = await ethers.getContractFactory("ERC721Mintable");
    const nft = await ERC721Mintable.deploy(name, symbol, owner.address, baseURI);
    await nft.waitForDeployment();

    const tx = await nft.mintTo(user.address);
    await tx.wait();
    expect(await nft.ownerOf(1)).to.equal(user.address);

    const uri = await nft.tokenURI(1);
    expect(uri).to.equal(`${baseURI}1`);
  });
});
