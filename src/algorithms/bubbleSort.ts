import type { SortStep } from '../types';

/**
 * Pure Bubble Sort step generator.
 * Never mutates the input array — returns a list of snapshots to play back.
 *
 * Logical codeLine numbers (matched in Phase 3's Java/Python tabs):
 *   0 = function start
 *   1 = outer loop (for i)
 *   2 = inner loop (for j)
 *   3 = compare arr[j] > arr[j + 1]
 *   4 = swap arr[j] and arr[j + 1]
 *   5 = early exit if no swaps happened
 *   6 = sorted / done
 */
export function bubbleSortSteps(input: number[]): SortStep[] {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];
  const steps: SortStep[] = [];

  let comparisons = 0;
  let writes = 0;

  // Helper to push a snapshot with fresh copies of the arrays
  function record(
    codeLine: number,
    comparing: number[] = [],
    swapping: number[] = []
  ) {
    steps.push({
      array: [...arr],
      comparing,
      swapping,
      sorted: [...sorted],
      codeLine,
      comparisons,
      writes,
    });
  }

  record(0);

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    record(1);

    for (let j = 0; j < n - 1 - i; j++) {
      // Compare adjacent elements
      comparisons++;
      record(3, [j, j + 1]);

      if (arr[j] > arr[j + 1]) {
        // Swap them and count 2 array writes
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        writes += 2;
        swapped = true;
        record(4, [], [j, j + 1]);
      }
    }

    // After each pass, the largest remaining element is in its final spot
    sorted.push(n - 1 - i);
    record(2);

    // If no swaps occurred during a full pass, the array is already sorted
    if (!swapped) {
      for (let k = n - 2 - i; k >= 0; k--) {
        sorted.push(k);
      }
      record(5);
      break;
    }
  }

  // Ensure index 0 (and any single-element array) is marked sorted at the end
  if (n > 0 && !sorted.includes(0)) {
    sorted.push(0);
  }

  record(6);
  return steps;
}
