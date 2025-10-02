/**
 * Tool: Simulate Rebalance
 * Simulates rebalancing strategy based on IL threshold
 */
async function simulateRebalanceTool(args, poolService, analyticsService) {
  const { wallet, threshold } = args;

  if (!wallet || threshold === undefined) {
    throw new Error("Wallet address and threshold are required");
  }

  if (threshold < 0 || threshold > 100) {
    throw new Error("Threshold must be between 0 and 100");
  }

  try {
    // Get current positions
    const positions = await poolService.getLPPositions(wallet);

    if (positions.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No LP positions found for wallet: ${wallet}. Cannot simulate rebalance.`,
          },
        ],
      };
    }

    // Generate recommendations
    const recommendations = analyticsService.generateRebalanceRecommendations(
      positions,
      threshold
    );

    // Format simulation results
    let resultText = `**Rebalance Simulation for ${wallet}**\n\n`;
    resultText += `IL Threshold: ${threshold}%\n`;
    resultText += `Positions Analyzed: ${positions.length}\n`;
    resultText += `Recommendations: ${recommendations.length}\n\n`;

    if (recommendations.length === 0) {
      resultText += `✅ All positions are within acceptable IL range (< ${threshold}%). No rebalancing needed.`;
    } else {
      resultText += `**Recommendations:**\n`;
      recommendations.forEach((rec, idx) => {
        resultText +=
          `\n${idx + 1}. Pool: ${rec.poolAddress}\n` +
          `   - Current IL: ${rec.currentIL.toFixed(2)}%\n` +
          `   - Severity: ${rec.severity}\n` +
          `   - Action: ${rec.recommendation}\n`;
      });
    }

    return {
      content: [
        {
          type: "text",
          text: resultText,
        },
      ],
    };
  } catch (error) {
    throw new Error(`Failed to simulate rebalance: ${error.message}`);
  }
}
module.exports = { simulateRebalanceTool };
