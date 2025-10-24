# Base Contract Templates (chainId: 8453)

Ready-to-use **Solidity templates for the Base blockchain**: ERC20 (mintable), ERC721 (owner mint), and UUPS upgradeable ERC20.  
Includes deploy/verify scripts, automated tests, and a clean Hardhat setup.

> **This project is built for the Base blockchain (chainId: 8453).**

---

## ⚙️ Stack
- Solidity ^0.8.24, OpenZeppelin Contracts v5
- Hardhat + Ethers v6
- OpenZeppelin Upgrades (UUPS)
- TypeScript + dotenv

---

## 🚀 Quick Start

```bash
git clone <repo-url> base-contract-templates
cd base-contract-templates
cp .env.example .env
# fill in BASE_RPC_URL, PRIVATE_KEY, BASESCAN_API_KEY

npm install
npm run build
npm test

| Property | Value                                                |
| -------- | ---------------------------------------------------- |
| Chain ID | 8453                                                 |
| RPC URL  | [https://mainnet.base.org](https://mainnet.base.org) |
| Explorer | [https://basescan.org](https://basescan.org)         |


🧩 Deployment (Base mainnet)

Make sure your .env is configured:
BASE_RPC_URL=https://mainnet.base.org, PRIVATE_KEY=0x..., BASESCAN_API_KEY=...

Deploy ERC20
npm run deploy:erc20:base
# outputs deployed contract address + constructor args

# Verify after a few blocks:
npx hardhat run scripts/verify.ts --network base \
  --address 0xYOUR_ERC20_ADDRESS \
  --args '["BaseToken","BASE","0xYOUR_DEPLOYER","1000000000000000000000000"]'

Deploy ERC721
npm run deploy:erc721:base

npx hardhat run scripts/verify.ts --network base \
  --address 0xYOUR_ERC721_ADDRESS \
  --args '["BaseNFT","BNFT","0xYOUR_DEPLOYER","ipfs://YOUR_CID/"]'

Deploy UUPS Upgradeable ERC20
npm run deploy:uups:base
# Verification (optional):
# npx hardhat verify --network base 0xIMPLEMENTATION_ADDRESS

