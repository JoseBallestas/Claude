# Mini Apps Development Environment

## Project Overview
This repository is set up for creating mini applications with Claude Code. It provides a structured environment for rapid prototyping and development of small-scale applications.

## Technology Stack
- **Language**: TypeScript 5.7+ (with strict mode enabled)
- **Runtime**: Node.js (ES2022+, ESM modules)
- **Package Manager**: npm
- **Testing Framework**: Vitest 2.x with coverage support
- **Code Quality**:
  - ESLint 9.x with TypeScript support
  - Prettier 3.x for code formatting
- **Build Tools**:
  - TypeScript compiler (tsc)
  - tsx for development and watch mode
- **Path Aliases**: `@/*` for src, `@apps/*` for apps directory

## Folder Structure
```
.
├── CLAUDE.md           # This file - project context for Claude
├── .claude/            # Claude Code configuration
│   ├── commands/       # Custom slash commands
│   └── hooks/          # Automation hooks
├── .mcp.json          # MCP servers for extended capabilities
├── src/               # Application source code
├── tests/             # Test files
└── apps/              # Individual mini apps
```

## Development Conventions
- Keep mini apps self-contained in the `apps/` directory
- Each app should have its own README with setup instructions
- Follow consistent naming conventions across all apps
- Write tests for critical functionality

## Build & Run Instructions

### Installation
```bash
npm install
```

### Development
```bash
npm run dev              # Run TypeScript files with watch mode
npm run build            # Compile TypeScript to JavaScript
npm run typecheck        # Type-check without emitting files
```

### Testing
```bash
npm test                 # Run tests in watch mode
npm run test:ui          # Run tests with UI interface
npm run test:coverage    # Run tests with coverage report
```

### Code Quality
```bash
npm run lint             # Check for linting errors
npm run lint:fix         # Fix auto-fixable linting errors
npm run format           # Format code with Prettier
npm run format:check     # Check formatting without changes
```

## Common Tasks
- **Create new app**: Create a new directory in `apps/` with its own package structure
- **Run tests**: `npm test` or `npm run test:ui` for interactive mode
- **Lint code**: `npm run lint:fix` to automatically fix issues
- **Format code**: `npm run format` to format all files
- **Type checking**: `npm run typecheck` to validate TypeScript types

## Environment Setup
- Node.js 18+ required
- All dependencies managed via npm
- Configuration files:
  - `tsconfig.json` - TypeScript configuration
  - `vitest.config.ts` - Test configuration
  - `eslint.config.js` - Linting rules
  - `.prettierrc` - Code formatting rules

## Code Style Guidelines
- Use TypeScript for all new code
- Enable strict type checking
- Use ES modules (import/export)
- Follow Prettier formatting (enforced by ESLint)
- Prefix unused variables with underscore (_)
- Use path aliases (@/) for cleaner imports
