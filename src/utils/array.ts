export const MIN_ARRAY_SIZE = 6;
export const MAX_ARRAY_SIZE = 60;
export const DEFAULT_ARRAY_SIZE = 24;

/**
 * Generates an array of random integers between min and max (inclusive).
 * Keeping values in a nice range ensures every bar is clearly visible.
 */
export function generateRandomArray(
  size: number,
  min = 8,
  max = 100
): number[] {
  const result: number[] = [];

  for (let i = 0; i < size; i++) {
    const value = Math.floor(Math.random() * (max - min + 1)) + min;
    result.push(value);
  }

  return result;
}
