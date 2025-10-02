const { Connection } = require("@solana/web3.js");

class SarosFarmService {
  constructor(rpcUrl = "https://api.mainnet-beta.solana.com") {
    this.connection = new Connection(rpcUrl);
  }

  async getFarmPositions(walletAddress) {
    // Return empty for demo
    return [];
  }
}

module.exports = { SarosFarmService };
