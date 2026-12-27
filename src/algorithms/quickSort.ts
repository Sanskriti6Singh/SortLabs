import type { SortStep } from '../types';

/**
 * Pure Quick Sort step generator (Lomuto partition scheme).
 * Logical codeLine numbers:
 *   0 = function start
 *   1 = choose pivot = arr[high]
 *   2 = loop j from low to high - 1
 *   3 = compare arr[j] < pivot
 *   4 = swap arr[i] and arr[j]
 *   5 = place pivot into final sorted position
 *   6 = recurse on left & right subarrays
 *   7 = sorted / done
 */
export function quickSortSteps(input: number[]): SortStep[] {
  const arr = [...input];
  const n = arr.length;
  const sortedSet = new Set<number>();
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
      sorted: Array.from(sortedSet),
      codeLine,
      comparisons,
      writes,
    });
  }

  function swap(a: number, b: number) {
    const temp = arr[a];
    arr[a] = arr[b];
    arr[b] = temp;
    writes += 2;
  }

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;
    record(1, [high]);

    for (let j = low; j < high; j++) {
      comparisons++;
      record(3, [j, high]);

      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          swap(i, j);
          record(4, [], [i, j]);
        }
      }
    }

    const pivotFinalIndex = i + 1;
    if (pivotFinalIndex !== high) {
      swap(pivotFinalIndex, high);
      sortedSet.add(pivotFinalIndex);
      record(5, [], [pivotFinalIndex, high]);
    } else {
      sortedSet.add(pivotFinalIndex);
      record(5);
    }

    return pivotFinalIndex;
  }

  function sort(low: number, high: number) {
    if (low >= high) {
      if (low === high && low >= 0 && low < n) {
        sortedSet.add(low);
      }
      return;
    }

    const p = partition(low, high);
    record(6, [p]);
    sort(low, p - 1);
    sort(p + 1, high);
  }

  record(0);
  sort(0, n - 1);
  record(7);

  return steps;
}
