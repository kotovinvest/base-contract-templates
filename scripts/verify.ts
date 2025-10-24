import hre from "hardhat";

async function main() {
  const network = hre.network.name;
  const argsFlagIndex = process.argv.findIndex((x) => x === "--args");
  const addressFlagIndex = process.argv.findIndex((x) => x === "--address");

  if (addressFlagIndex === -1) {
    throw new Error("Укажи --address 0xContract");
  }
  const contractAddress = process.argv[addressFlagIndex + 1];

  let constructorArgs: any[] = [];
  if (argsFlagIndex !== -1) {
    constructorArgs = JSON.parse(process.argv[argsFlagIndex + 1]);
  }

  console.log(`Verifying on ${network}: ${contractAddress}`);
  try {
    await hre.run("verify:verify", {
      address: contractAddress,
      constructorArguments: constructorArgs
    });
    console.log("✅ Verified!");
  } catch (e: any) {
    console.error("Verification error:", e.message || e);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
