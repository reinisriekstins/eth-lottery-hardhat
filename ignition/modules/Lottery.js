const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");
const { readFileSync } = require("fs");
const LotteryArtifact = require("../../artifacts/contracts/Lottery.sol/Lottery.json");

const LotteryModule = buildModule("LotteryModule", (m) => {
  // This line will console log the ABI during deployment so it can be copied to the React app
  console.log(JSON.stringify(LotteryArtifact.abi));
 
  const lottery = m.contract("Lottery", []);
  return { lottery };
});

module.exports = LotteryModule;