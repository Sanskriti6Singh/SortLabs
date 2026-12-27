import type { SortStep } from '../types';

/**
 * Pure Insertion Sort step generator.
 * Logical codeLine numbers:
 *   0 = function start
 *   1 = outer loop (pick key = arr[i])
 *   2 = while comparison (arr[j] > key)
 *   3 = shift element right (arr[j + 1] = arr[j])
 *   4 = insert key (arr[j + 1] = key)
 *   5 = sorted / done
 */
export function insertionSortSteps(input: number[]): SortStep[] {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = n > 0 ? [0] : [];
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

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    record(1, [i]);

    while (j >= 0) {
      comparisons++;
      record(2, [j, j + 1]);

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        writes += 1;
        record(3, [], [j, j + 1]);
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    writes += 1;
    sorted.push(i);
    record(4, [], [j + 1]);
  }

  record(5);
  return steps;
}
