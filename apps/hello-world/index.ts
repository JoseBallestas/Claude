/**
 * Hello World Mini App
 * A simple example demonstrating the project structure
 */

export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export function main(): void {
  const message = greet('World');
  console.log(message);
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
