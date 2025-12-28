import { describe, it, expect } from 'vitest';
import { greet } from './index';

describe('Hello World App', () => {
  it('should greet with the provided name', () => {
    const result = greet('Claude');
    expect(result).toBe('Hello, Claude!');
  });

  it('should greet World by default', () => {
    const result = greet('World');
    expect(result).toBe('Hello, World!');
  });

  it('should handle empty string', () => {
    const result = greet('');
    expect(result).toBe('Hello, !');
  });
});
