# Contributing to Saros MCP Server

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/saros-mcp-server.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/my-feature`

## Development Setup

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- Git

### Local Development
```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Test your changes
npm test
```

## Project Structure

```
saros-mcp-server/
├── src/
│   ├── index.js          # Main server
│   ├── services/         # Business logic
│   └── tools/            # MCP tools
├── examples/             # Demo clients
├── tests/                # Test files (future)
└── docs/                 # Additional docs
```

## Coding Standards

### JavaScript Style

- Use ES modules (`import`/`export`)
- Use `const` and `let` (no `var`)
- Prefer async/await over promises
- Use descriptive variable names
- Add JSDoc comments for functions

**Example:**
```javascript
/**
 * Calculate impermanent loss for a position
 * @param {number} initialPrice - Initial token price
 * @param {number} currentPrice - Current token price
 * @returns {Object} IL metrics
 */
export function calculateIL(initialPrice, currentPrice) {
  // Implementation
}
```

### Error Handling

Always provide descriptive error messages:

```javascript
try {
  const result = await service.doSomething();
  return result;
} catch (error) {
  throw new Error(`Failed to do something: ${error.message}`);
}
```

### MCP Tool Format

Tools should return standardized responses:

```javascript
export async function myTool(args, services) {
  try {
    // Tool logic
    return {
      content: [
        {
          type: "text",
          text: "Formatted result"
        }
      ]
    };
  } catch (error) {
    throw new Error(`Tool failed: ${error.message}`);
  }
}
```

## Adding New Features

### Adding a New Tool

1. Create tool file in `src/tools/`:
```javascript
// src/tools/my-new-tool.js
export async function myNewTool(args, poolService) {
  const { param1, param2 } = args;

  // Validate inputs
  if (!param1) {
    throw new Error("param1 is required");
  }

  // Use services
  const result = await poolService.doSomething(param1);

  // Format output
  return {
    content: [{
      type: "text",
      text: `Result: ${result}`
    }]
  };
}
```

2. Register in `src/index.js`:
```javascript
// In ListToolsRequestSchema
{
  name: "my_new_tool",
  description: "Clear description",
  inputSchema: {
    type: "object",
    properties: {
      param1: {
        type: "string",
        description: "Parameter description"
      }
    },
    required: ["param1"]
  }
}

// In CallToolRequestSchema
case "my_new_tool":
  return await myNewTool(args, this.poolService);
```

3. Update README with usage example

### Adding a New Service

1. Create service file in `src/services/`:
```javascript
// src/services/my-service.js
import { Connection } from "@solana/web3.js";

export class MyService {
  constructor(rpcUrl = null) {
    this.connection = rpcUrl
      ? new Connection(rpcUrl)
      : genConnectionSolana();
  }

  async doSomething(param) {
    // Implementation
  }
}
```

2. Initialize in `src/index.js`:
```javascript
import { MyService } from "./services/my-service.js";

constructor() {
  this.myService = new MyService();
}
```

## Testing

### Manual Testing

Use the test client:
```bash
node examples/test-client.js
```

### Writing Tests (Future)

```javascript
// tests/services/pool-service.test.js
import { describe, it, expect } from "vitest";
import { PoolService } from "../src/services/pool-service.js";

describe("PoolService", () => {
  it("should get LP positions", async () => {
    const service = new PoolService();
    const positions = await service.getLPPositions("wallet");
    expect(positions).toBeArray();
  });
});
```

## Documentation

### Code Comments

- Add JSDoc for all exported functions
- Explain complex logic
- Document assumptions

### README Updates

When adding features, update:
- Feature list
- Usage examples
- API reference

## Git Workflow

### Commit Messages

Follow conventional commits:

```
feat: add swap quote tool
fix: correct IL calculation
docs: update README with examples
refactor: simplify pool service
test: add unit tests for analytics
```

### Pull Request Process

1. Update documentation
2. Test your changes
3. Create PR with description:
   - What changed
   - Why it changed
   - How to test

**PR Template:**
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
How to test the changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] Tests pass (if applicable)
- [ ] No breaking changes
```

## Areas for Contribution

### High Priority
- [ ] Add transaction execution tools
- [ ] Implement response caching
- [ ] Add comprehensive tests
- [ ] Improve error messages
- [ ] Add TypeScript types

### Medium Priority
- [ ] Web dashboard UI
- [ ] Historical data tracking
- [ ] Price feed integration
- [ ] Multi-wallet support
- [ ] Performance monitoring

### Documentation
- [ ] Video tutorials
- [ ] API examples
- [ ] Deployment guides
- [ ] Troubleshooting guide

## Code Review

### What Reviewers Look For

- Code quality and readability
- Error handling
- Documentation
- Performance implications
- Security considerations

### Review Timeline

- Initial review: 1-3 days
- Follow-up: 1-2 days
- Merge: After approval

## Community

### Getting Help

- GitHub Issues: Bug reports and questions
- Discussions: Ideas and feedback
- Telegram: Real-time chat

### Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn
- Follow the hackathon spirit

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue or reach out to the maintainers.

---

**Thank you for contributing to Saros MCP Server! 🚀**
