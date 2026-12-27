import type { SortStep } from '../types';

/**
 * Pure Selection Sort step generator.
 * Logical codeLine numbers:
 *   0 = function start
 *   1 = outer loop (for i) & minIdx = i
 *   2 = inner loop (for j)
 *   3 = compare arr[j] < arr[minIdx]
 *   4 = update minIdx = j
 *   5 = swap arr[i] and arr[minIdx]
 *   6 = sorted / done
 */
export function selectionSortSteps(input: number[]): SortStep[] {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];
  const steps: SortStep[] = [];

  let comparisons = 0;
  let writes = 0;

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
    let minIdx = i;
    record(1, [minIdx]);

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      record(3, [minIdx, j]);

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        record(4, [minIdx]);
      }
    }

    if (minIdx !== i) {
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      writes += 2;
      record(5, [], [i, minIdx]);
    }

    sorted.push(i);
    record(2);
  }

  if (n > 0) {
    sorted.push(n - 1);
  }

  record(6);
  return steps;
}
