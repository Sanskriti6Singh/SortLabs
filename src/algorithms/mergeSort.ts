import type { SortStep } from '../types';

/**
 * Pure Merge Sort step generator.
 * Logical codeLine numbers:
 *   0 = function start
 *   1 = base case / calculate mid
 *   2 = recursive calls on left & right halves
 *   3 = merge start (copy left & right halves)
 *   4 = compare left[i] <= right[j]
 *   5 = write smaller value back into arr[k]
 *   6 = copy leftover elements
 *   7 = sorted / done
 */
export function mergeSortSteps(input: number[]): SortStep[] {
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

  function merge(left: number, mid: number, right: number) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    const isFinalMerge = left === 0 && right === n - 1;

    record(3, [left, right]);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      record(4, [left + i, mid + 1 + j]);

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }

      writes += 1;
      if (isFinalMerge) sorted.push(k);
      record(5, [], [k]);
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      i++;
      writes += 1;
      if (isFinalMerge) sorted.push(k);
      record(6, [], [k]);
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      j++;
      writes += 1;
      if (isFinalMerge) sorted.push(k);
      record(6, [], [k]);
      k++;
    }
  }

  function sort(left: number, right: number) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);
    record(1, [left, mid, right]);

    record(2, [left, mid]);
    sort(left, mid);
    sort(mid + 1, right);
    merge(left, mid, right);
  }

  record(0);
  if (n > 1) {
    sort(0, n - 1);
  } else if (n === 1) {
    sorted.push(0);
  }
  record(7);

  return steps;
}
