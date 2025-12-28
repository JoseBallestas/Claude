# Hello World Mini App

A simple example app demonstrating the project structure and conventions.

## What It Does

This app provides a basic greeting function that demonstrates:
- TypeScript usage with type safety
- ES module imports/exports
- Unit testing with Vitest
- Project code organization

## Running the App

```bash
# Run with tsx
npx tsx apps/hello-world/index.ts

# Or build and run
npm run build
node dist/apps/hello-world/index.js
```

## Testing

```bash
# Run tests for this app
npm test apps/hello-world

# Run with coverage
npm run test:coverage apps/hello-world
```

## Code Structure

- `index.ts` - Main application code
- `index.test.ts` - Unit tests
- `README.md` - This file

## Extending This Example

Use this as a template for new mini apps:
1. Copy this directory structure
2. Rename the folder and update the README
3. Implement your app logic
4. Add tests
5. Update imports/exports as needed
