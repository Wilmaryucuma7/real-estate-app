/**
 * Tests for Helper Functions
 */

import {
  formatCurrency,
  formatDate,
  formatDateShort,
  createSearchParams,
  debounce,
  clamp,
  slugify,
  truncate,
  isDefined,
  calculatePercentage,
} from '@/lib/utils/helpers';

describe('formatCurrency', () => {
  it('should format number to USD currency without decimals', () => {
    expect(formatCurrency(1000)).toBe('$1,000');
    expect(formatCurrency(1234567)).toBe('$1,234,567');
    expect(formatCurrency(0)).toBe('$0');
  });

  it('should handle negative numbers', () => {
    expect(formatCurrency(-500)).toBe('-$500');
  });
});

describe('formatDate', () => {
  it('should format date string to readable format', () => {
    const date = '2024-01-15T12:00:00Z';
    const formatted = formatDate(date);
    expect(formatted).toContain('January');
    expect(formatted).toContain('2024');
  });

  it('should handle Date objects', () => {
    const date = new Date('2024-01-15T12:00:00Z');
    const formatted = formatDate(date);
    expect(formatted).toContain('January');
    expect(formatted).toContain('2024');
  });
});

describe('formatDateShort', () => {
  it('should format date to short format', () => {
    const date = '2024-01-15T12:00:00Z';
    const formatted = formatDateShort(date);
    expect(formatted).toContain('Jan');
    expect(formatted).toContain('2024');
  });
});

describe('createSearchParams', () => {
  it('should create URL search params from object', () => {
    const params = {
      name: 'test',
      page: 1,
      active: true,
    };
    const result = createSearchParams(params);
    expect(result).toBe('name=test&page=1&active=true');
  });

  it('should skip undefined, null, and empty values', () => {
    const params: Record<string, string | number | boolean | undefined> = {
      name: 'test',
      empty: '',
      undefinedValue: undefined,
      page: 1,
    };
    const result = createSearchParams(params);
    expect(result).toBe('name=test&page=1');
  });

  it('should handle empty object', () => {
    const result = createSearchParams({});
    expect(result).toBe('');
  });
});

describe('debounce', () => {
  jest.useFakeTimers();

  it('should delay function execution', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 500);

    debouncedFunc();
    expect(func).not.toHaveBeenCalled();

    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(1);
  });

  it('should cancel previous calls', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 500);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc();

    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(1);
  });

  afterEach(() => {
    jest.clearAllTimers();
  });
});

describe('clamp', () => {
  it('should clamp value between min and max', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
  });

  it('should handle edge cases', () => {
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });
});

describe('slugify', () => {
  it('should convert text to slug', () => {
    expect(slugify('Hello World')).toBe('hello-world');
    expect(slugify('Test_String-123')).toBe('test-string-123');
  });

  it('should remove special characters', () => {
    expect(slugify('Hello @World! #Test')).toBe('hello-world-test');
  });

  it('should trim and handle multiple spaces', () => {
    expect(slugify('  Hello   World  ')).toBe('hello-world');
  });

  it('should handle empty string', () => {
    expect(slugify('')).toBe('');
  });
});

describe('truncate', () => {
  it('should truncate text longer than length', () => {
    const text = 'This is a long text';
    expect(truncate(text, 10)).toBe('This is a...');
  });

  it('should not truncate text shorter than length', () => {
    const text = 'Short';
    expect(truncate(text, 10)).toBe('Short');
  });

  it('should handle exact length', () => {
    const text = 'Exact';
    expect(truncate(text, 5)).toBe('Exact');
  });
});

describe('isDefined', () => {
  it('should return true for defined values', () => {
    expect(isDefined(0)).toBe(true);
    expect(isDefined('')).toBe(true);
    expect(isDefined(false)).toBe(true);
    expect(isDefined([])).toBe(true);
    expect(isDefined({})).toBe(true);
  });

  it('should return false for null or undefined', () => {
    expect(isDefined(null)).toBe(false);
    expect(isDefined(undefined)).toBe(false);
  });
});

describe('calculatePercentage', () => {
  it('should calculate percentage correctly', () => {
    expect(calculatePercentage(50, 100)).toBe(50);
    expect(calculatePercentage(25, 100)).toBe(25);
    expect(calculatePercentage(1, 3)).toBeCloseTo(33.33, 1);
  });

  it('should handle zero total', () => {
    expect(calculatePercentage(50, 0)).toBe(0);
  });

  it('should handle zero value', () => {
    expect(calculatePercentage(0, 100)).toBe(0);
  });
});
