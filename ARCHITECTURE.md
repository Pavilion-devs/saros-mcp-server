# Architecture Documentation

## System Overview

The Saros MCP Server follows a layered architecture to separate concerns and enable extensibility.

```
┌─────────────────────────────────────────┐
│         MCP Clients                     │
│  (Claude, Bots, Custom Apps)            │
└─────────────┬───────────────────────────┘
              │ MCP Protocol (stdio)
┌─────────────▼───────────────────────────┐
│      MCP Server Layer                   │
│  - Request routing                      │
│  - Tool registration                    │
│  - Protocol handling                    │
└─────────────┬───────────────────────────┘
              │
┌─────────────▼───────────────────────────┐
│       Tools Layer                       │
│  - get_lp_positions                     │
│  - simulate_rebalance                   │
│  - portfolio_analytics                  │
│  - get_farm_positions                   │
│  - swap_quote                           │
└─────────────┬───────────────────────────┘
              │
┌─────────────▼───────────────────────────┐
│      Service Layer                      │
│  - PoolService                          │
│  - FarmService                          │
│  - AnalyticsService                     │
└─────────────┬───────────────────────────┘
              │
┌─────────────▼───────────────────────────┐
│      SDK Integration Layer              │
│  @saros-finance/sdk                     │
│  @solana/web3.js                        │
└─────────────┬───────────────────────────┘
              │
┌─────────────▼───────────────────────────┐
│      Solana Blockchain                  │
│  (Saros Pools, Farms, Programs)         │
└─────────────────────────────────────────┘
```

## Layer Details

### 1. MCP Server Layer (`src/index.js`)

**Responsibilities:**
- Initialize MCP server with capabilities
- Handle MCP protocol messages (ListTools, CallTool)
- Route tool calls to appropriate handlers
- Manage service instances

**Key Components:**
- `SarosMCPServer` class
- Request handlers
- Transport (stdio)

### 2. Tools Layer (`src/tools/`)

**Responsibilities:**
- Implement individual MCP tool logic
- Validate input parameters
- Format output for AI consumption
- Handle errors gracefully

**Tools:**
- `get-lp-positions.js` - Query LP positions
- `simulate-rebalance.js` - IL-based rebalancing simulation
- `portfolio-analytics.js` - Portfolio metrics
- `get-farm-positions.js` - Farming positions
- `swap-quote.js` - Swap price quotes

**Pattern:**
```javascript
export async function toolName(args, ...services) {
  // 1. Validate inputs
  // 2. Call service methods
  // 3. Format results
  // 4. Return MCP response
}
```

### 3. Service Layer (`src/services/`)

**Responsibilities:**
- Encapsulate business logic
- Interact with Saros SDK
- Perform calculations
- Cache data (future)

**Services:**

#### PoolService
- Get LP positions
- Query pool details
- Calculate swap quotes
- Token account queries

#### FarmService
- List all farms
- Get user farm positions
- Calculate pending rewards
- Stake/unstake operations (future)

#### AnalyticsService
- Impermanent loss calculations
- Portfolio valuation
- Risk assessment
- APY calculations
- Rebalancing recommendations

### 4. SDK Integration Layer

**Components:**
- `@saros-finance/sdk` - Saros DeFi functions
- `@solana/web3.js` - Solana blockchain
- `bn.js` - Big number handling

**Integration Points:**
- Connection management
- Account queries
- Transaction building (future)
- Data parsing

## Data Flow

### Example: Get LP Positions

```
1. User → Claude: "Show my LP positions"

2. Claude → MCP Server:
   CallTool("get_lp_positions", { wallet: "..." })

3. MCP Server → Tool Handler:
   getLpPositionsTool(args, poolService)

4. Tool → PoolService:
   poolService.getLPPositions(wallet)

5. PoolService → Solana:
   - getParsedTokenAccountsByOwner()
   - getPoolInfo() for each token

6. Solana → PoolService: Account data

7. PoolService → Tool: Formatted positions

8. Tool → MCP Server: MCP response

9. MCP Server → Claude: Text content

10. Claude → User: Natural language summary
```

## Design Patterns

### 1. Service Pattern
Services encapsulate domain logic and SDK interactions.

**Benefits:**
- Testability
- Reusability
- Separation of concerns

### 2. Tool Pattern
Tools are thin wrappers that orchestrate services.

**Benefits:**
- Simple tool logic
- Easy to add new tools
- Consistent error handling

### 3. Factory Pattern
Connection and service initialization uses factories.

**Example:**
```javascript
class SarosPoolService {
  constructor(rpcUrl = null) {
    this.connection = rpcUrl
      ? new Connection(rpcUrl)
      : genConnectionSolana();
  }
}
```

## Error Handling

### Strategy
- Tools catch errors and return MCP error responses
- Services throw descriptive errors
- SDK errors are wrapped with context

### Example
```javascript
try {
  const positions = await poolService.getLPPositions(wallet);
  return { content: [{ type: "text", text: result }] };
} catch (error) {
  return {
    content: [{ type: "text", text: `Error: ${error.message}` }],
    isError: true
  };
}
```

## Configuration

### Environment Variables
- `SOLANA_RPC_URL` - Custom RPC endpoint
- `BOT_TOKEN` - Telegram bot token
- `NODE_ENV` - Environment (dev/prod)

### SDK Configuration
- Default: Saros RPC via `genConnectionSolana()`
- Custom: Pass RPC URL to services

## Performance Considerations

### Current
- Synchronous tool execution
- No caching
- Fresh data on every request

### Future Optimizations
- Response caching (5-60s TTL)
- Batch RPC requests
- WebSocket subscriptions for real-time data
- Connection pooling

## Security

### Current Measures
- Read-only operations
- No private key handling
- Public RPC only

### Future Enhancements
- Rate limiting
- Request validation
- Wallet authorization
- Transaction signing (with user approval)

## Extensibility

### Adding New Tools

1. Create tool file in `src/tools/`
2. Implement tool function
3. Register in `src/index.js`
4. Update README

### Adding New Services

1. Create service file in `src/services/`
2. Implement service class
3. Initialize in `src/index.js`
4. Inject into tools as needed

### Adding New Clients

1. Create client in `examples/`
2. Connect via MCP SDK
3. Call tools programmatically

## Testing Strategy

### Unit Tests (Future)
- Service layer methods
- Analytics calculations
- Data formatting

### Integration Tests (Future)
- Tool end-to-end flows
- SDK interactions
- Error scenarios

### Manual Testing
- Test client (`examples/test-client.js`)
- Telegram bot
- Claude Desktop integration

## Deployment Options

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Docker
```bash
docker build -t saros-mcp-server .
docker run -p 3000:3000 saros-mcp-server
```

### Cloud (Railway, Render)
- Connect GitHub repo
- Auto-deploy on push
- Set environment variables

## Monitoring

### Future Implementation
- Health check endpoint
- Request logging
- Error tracking
- Performance metrics
- Usage analytics

## Roadmap

### Phase 1 (Current)
✅ Core MCP server
✅ 5 essential tools
✅ Demo clients
✅ Documentation

### Phase 2 (Next)
- [ ] Transaction execution
- [ ] Real-time price feeds
- [ ] Historical data
- [ ] Caching layer

### Phase 3 (Future)
- [ ] DLMM advanced features
- [ ] Multi-chain support
- [ ] Web dashboard
- [ ] Advanced analytics

## References

- [MCP Specification](https://spec.modelcontextprotocol.io)
- [Saros SDK Docs](https://github.com/coin98/saros-sdk)
- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/)
