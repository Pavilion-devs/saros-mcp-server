# Quick Start Guide

Get up and running with Saros MCP Server in 5 minutes!

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- (Optional) Telegram account for bot demo

## Installation

```bash
# Navigate to project directory
cd saros-mcp-server

# Install dependencies
npm install
```

## Running the Server

### Option 1: Test Mode

Run the test client to see all tools in action:

```bash
npm test
```

This will:
- Start the MCP server
- List all available tools
- Run test queries
- Display formatted results

### Option 2: Claude Desktop Integration

1. Open Claude Desktop settings
2. Navigate to MCP settings
3. Add this configuration:

```json
{
  "mcpServers": {
    "saros": {
      "command": "node",
      "args": ["/full/path/to/saros-mcp-server/src/index.js"]
    }
  }
}
```

4. Restart Claude Desktop
5. Try asking:

```
"Show my LP positions for wallet 5UrM9csUEDBeBqMZTuuZyHRNhbRW4vQ1MgKJDrKU1U2v"
```

### Option 3: Telegram Bot

1. Create a bot via [@BotFather](https://t.me/botfather):
   - Send `/newbot`
   - Follow the prompts
   - Copy your bot token

2. Set environment variable:

```bash
export BOT_TOKEN="your_bot_token_here"
```

3. Run the bot:

```bash
node examples/telegram-bot.js
```

4. Start chatting with your bot:

```
/start
/wallet 5UrM9csUEDBeBqMZTuuZyHRNhbRW4vQ1MgKJDrKU1U2v
/positions
```

## Example Interactions

### Get LP Positions

**Input:**
```json
{
  "tool": "get_lp_positions",
  "wallet": "5UrM9csUEDBeBqMZTuuZyHRNhbRW4vQ1MgKJDrKU1U2v"
}
```

**Output:**
```
Found 2 LP position(s) for wallet: 5UrM9c...

Position 1:
- Pool: 2wUvdZ...
- LP Balance: 150.5
- Token 0: C98A4n...
- Token 1: EPjFWd...
```

### Simulate Rebalance

**Input:**
```json
{
  "tool": "simulate_rebalance",
  "wallet": "5UrM9csUEDBeBqMZTuuZyHRNhbRW4vQ1MgKJDrKU1U2v",
  "threshold": 5
}
```

**Output:**
```
Rebalance Simulation for 5UrM9c...

IL Threshold: 5%
✅ All positions within acceptable range
```

### Portfolio Analytics

**Input:**
```json
{
  "tool": "portfolio_analytics",
  "wallet": "5UrM9csUEDBeBqMZTuuZyHRNhbRW4vQ1MgKJDrKU1U2v"
}
```

**Output:**
```
Portfolio Analytics

Total Positions: 2
Estimated Value: $1,250.00
Average IL: 3.5%

Risk Assessment: ✅ Low Risk
```

## Troubleshooting

### "Module not found" Error

```bash
# Make sure you're in the project directory
cd saros-mcp-server

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "Connection refused" Error

The Solana RPC might be down. Try setting a custom RPC:

```bash
export SOLANA_RPC_URL="https://api.mainnet-beta.solana.com"
```

### Telegram Bot Not Responding

1. Check bot token is correct
2. Ensure bot is running: `node examples/telegram-bot.js`
3. Look for errors in console output

## Next Steps

1. **Customize**: Edit `src/tools/` to add your own tools
2. **Deploy**: Push to Railway/Render for production
3. **Integrate**: Use with Claude Code, ChatGPT, or custom apps
4. **Contribute**: Submit PRs with improvements

## Resources

- [Full Documentation](./README.md)
- [Architecture Guide](./ARCHITECTURE.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Saros Finance](https://saros.finance)

## Support

- GitHub Issues: Report bugs
- Telegram: @saros_finance
- Email: support@example.com

---

**Ready to build? Start hacking! 🚀**
