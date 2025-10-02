/**
 * Tool: Get Farm Positions
 * Returns all farming/staking positions for a wallet
 */
async function getFarmPositionsTool(args, farmService) {
  const { wallet } = args;

  if (!wallet) {
    throw new Error("Wallet address is required");
  }

  try {
    const positions = await farmService.getFarmPositions(wallet);

    if (positions.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No farm positions found for wallet: ${wallet}`,
          },
        ],
      };
    }

    // Format positions
    let positionsText = `**Farm Positions for ${wallet}**\n\n`;
    positionsText += `Total Farms: ${positions.length}\n\n`;

    positions.forEach((pos, idx) => {
      positionsText +=
        `**Position ${idx + 1}:**\n` +
        `- Farm: ${pos.farmAddress}\n` +
        `- LP Token: ${pos.lpAddress}\n` +
        `- Staked Amount: ${pos.stakedAmount}\n` +
        `- Pool: ${pos.token0} / ${pos.token1}\n`;

      if (pos.pendingRewards && pos.pendingRewards.length > 0) {
        positionsText += `- Pending Rewards:\n`;
        pos.pendingRewards.forEach((reward) => {
          positionsText += `  • ${reward.amount} ${reward.symbol}\n`;
        });
      }

      positionsText += `\n`;
    });

    return {
      content: [
        {
          type: "text",
          text: positionsText,
        },
      ],
    };
  } catch (error) {
    throw new Error(`Failed to get farm positions: ${error.message}`);
  }
}
module.exports = { getFarmPositionsTool };
