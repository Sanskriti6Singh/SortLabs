import type { AlgorithmId, AlgorithmInfo } from '../types';
import { bubbleSortSteps } from './bubbleSort';
import { insertionSortSteps } from './insertionSort';
import { mergeSortSteps } from './mergeSort';
import { quickSortSteps } from './quickSort';
import { selectionSortSteps } from './selectionSort';

/**
 * Central registry of all sorting algorithms.
 * Every UI component pulls names, explanations, complexity, code, and
 * step generators from here.
 */
export const ALGORITHMS: Record<AlgorithmId, AlgorithmInfo> = {
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort',
    shortName: 'Bubble',
    description:
      'Repeatedly compares neighboring items and swaps them if out of order. Larger values "bubble" to the end after each pass, with an early stop if the list is already sorted.',
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
    },
    stable: true,
    generateSteps: bubbleSortSteps,
    code: {
      java: [
        { text: 'void bubbleSort(int[] arr) {', id: 0 },
        { text: '  int n = arr.length;' },
        { text: '  for (int i = 0; i < n - 1; i++) {', id: 1 },
        { text: '    boolean swapped = false;' },
        { text: '    for (int j = 0; j < n - 1 - i; j++) {', id: 2 },
        { text: '      if (arr[j] > arr[j + 1]) {', id: 3 },
        { text: '        swap(arr, j, j + 1);', id: 4 },
        { text: '        swapped = true;', id: 4 },
        { text: '      }' },
        { text: '    }' },
        { text: '    if (!swapped) break;', id: 5 },
        { text: '  }' },
        { text: '  // Array is now sorted', id: 6 },
        { text: '}' },
      ],
      python: [
        { text: 'def bubble_sort(arr):', id: 0 },
        { text: '    n = len(arr)' },
        { text: '    for i in range(n - 1):', id: 1 },
        { text: '        swapped = False' },
        { text: '        for j in range(n - 1 - i):', id: 2 },
        { text: '            if arr[j] > arr[j + 1]:', id: 3 },
        { text: '                arr[j], arr[j+1] = arr[j+1], arr[j]', id: 4 },
        { text: '                swapped = True', id: 4 },
        { text: '        if not swapped: break', id: 5 },
        { text: '    # Array is now sorted', id: 6 },
      ],
    },
  },

  selection: {
    id: 'selection',
    name: 'Selection Sort',
    shortName: 'Selection',
    description:
      'Scans the unsorted portion to find the smallest value, then swaps it into the next position at the front. It always makes the same number of comparisons regardless of input order.',
    complexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
    },
    stable: false,
    generateSteps: selectionSortSteps,
    code: {
      java: [
        { text: 'void selectionSort(int[] arr) {', id: 0 },
        { text: '  int n = arr.length;' },
        { text: '  for (int i = 0; i < n - 1; i++) {', id: 1 },
        { text: '    int minIdx = i;', id: 1 },
        { text: '    for (int j = i + 1; j < n; j++) {', id: 2 },
        { text: '      if (arr[j] < arr[minIdx]) {', id: 3 },
        { text: '        minIdx = j;', id: 4 },
        { text: '      }' },
        { text: '    }' },
        { text: '    if (minIdx != i) {', id: 5 },
        { text: '      swap(arr, i, minIdx);', id: 5 },
        { text: '    }' },
        { text: '  }' },
        { text: '  // Array is now sorted', id: 6 },
        { text: '}' },
      ],
      python: [
        { text: 'def selection_sort(arr):', id: 0 },
        { text: '    n = len(arr)' },
        { text: '    for i in range(n - 1):', id: 1 },
        { text: '        min_idx = i', id: 1 },
        { text: '        for j in range(i + 1, n):', id: 2 },
        { text: '            if arr[j] < arr[min_idx]:', id: 3 },
        { text: '                min_idx = j', id: 4 },
        { text: '        if min_idx != i:', id: 5 },
        { text: '            arr[i], arr[min_idx] = arr[min_idx], arr[i]', id: 5 },
        { text: '    # Array is now sorted', id: 6 },
      ],
    },
  },

  insertion: {
    id: 'insertion',
    name: 'Insertion Sort',
    shortName: 'Insertion',
    description:
      'Builds a sorted section on the left one item at a time. Like sorting playing cards, it picks the next value (key) and shifts larger sorted items right to insert it in place.',
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
    },
    stable: true,
    generateSteps: insertionSortSteps,
    code: {
      java: [
        { text: 'void insertionSort(int[] arr) {', id: 0 },
        { text: '  for (int i = 1; i < arr.length; i++) {', id: 1 },
        { text: '    int key = arr[i];', id: 1 },
        { text: '    int j = i - 1;' },
        { text: '    while (j >= 0 && arr[j] > key) {', id: 2 },
        { text: '      arr[j + 1] = arr[j];', id: 3 },
        { text: '      j--;', id: 3 },
        { text: '    }' },
        { text: '    arr[j + 1] = key;', id: 4 },
        { text: '  }' },
        { text: '  // Array is now sorted', id: 5 },
        { text: '}' },
      ],
      python: [
        { text: 'def insertion_sort(arr):', id: 0 },
        { text: '    for i in range(1, len(arr)):', id: 1 },
        { text: '        key = arr[i]', id: 1 },
        { text: '        j = i - 1' },
        { text: '        while j >= 0 and arr[j] > key:', id: 2 },
        { text: '            arr[j + 1] = arr[j]', id: 3 },
        { text: '            j -= 1', id: 3 },
        { text: '        arr[j + 1] = key', id: 4 },
        { text: '    # Array is now sorted', id: 5 },
      ],
    },
  },

  merge: {
    id: 'merge',
    name: 'Merge Sort',
    shortName: 'Merge',
    description:
      'A divide-and-conquer algorithm that splits the array in half recursively until each part has one item, then merges sorted halves back together into a single sorted list.',
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
    },
    stable: true,
    generateSteps: mergeSortSteps,
    code: {
      java: [
        { text: 'void mergeSort(int[] arr, int l, int r) {', id: 0 },
        { text: '  if (l >= r) return;', id: 1 },
        { text: '  int mid = (l + r) / 2;', id: 1 },
        { text: '  mergeSort(arr, l, mid);', id: 2 },
        { text: '  mergeSort(arr, mid + 1, r);', id: 2 },
        { text: '  merge(arr, l, mid, r);', id: 3 },
        { text: '}' },
        { text: '// Inside merge(): compare left[i] <= right[j]', id: 4 },
        { text: '  arr[k++] = smallerValue;', id: 5 },
        { text: '  copyRemaining(arr, left, right);', id: 6 },
        { text: '// Array is now sorted', id: 7 },
      ],
      python: [
        { text: 'def merge_sort(arr, l, r):', id: 0 },
        { text: '    if l >= r: return', id: 1 },
        { text: '    mid = (l + r) // 2', id: 1 },
        { text: '    merge_sort(arr, l, mid)', id: 2 },
        { text: '    merge_sort(arr, mid + 1, r)', id: 2 },
        { text: '    merge(arr, l, mid, r)', id: 3 },
        { text: '# Inside merge(): compare left[i] <= right[j]', id: 4 },
        { text: '    arr[k] = smaller_value; k += 1', id: 5 },
        { text: '    copy_remaining(arr, left, right)', id: 6 },
        { text: '# Array is now sorted', id: 7 },
      ],
    },
  },

  quick: {
    id: 'quick',
    name: 'Quick Sort',
    shortName: 'Quick',
    description:
      'Picks the last item as a pivot, partitions smaller values to its left and larger ones to its right, then recursively sorts both sides around the pivot’s final index.',
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n)',
    },
    stable: false,
    generateSteps: quickSortSteps,
    code: {
      java: [
        { text: 'void quickSort(int[] arr, int lo, int hi) {', id: 0 },
        { text: '  if (lo >= hi) return;', id: 0 },
        { text: '  int p = partition(arr, lo, hi);', id: 1 },
        { text: '  quickSort(arr, lo, p - 1);', id: 6 },
        { text: '  quickSort(arr, p + 1, hi);', id: 6 },
        { text: '}' },
        { text: 'int partition(int[] arr, int lo, int hi) {', id: 1 },
        { text: '  int pivot = arr[hi], i = lo - 1;', id: 1 },
        { text: '  for (int j = lo; j < hi; j++) {', id: 2 },
        { text: '    if (arr[j] < pivot) {', id: 3 },
        { text: '      swap(arr, ++i, j);', id: 4 },
        { text: '    }' },
        { text: '  }' },
        { text: '  swap(arr, i + 1, hi);', id: 5 },
        { text: '  return i + 1; // Array sorted at end', id: 7 },
        { text: '}' },
      ],
      python: [
        { text: 'def quick_sort(arr, lo, hi):', id: 0 },
        { text: '    if lo >= hi: return', id: 0 },
        { text: '    p = partition(arr, lo, hi)', id: 1 },
        { text: '    quick_sort(arr, lo, p - 1)', id: 6 },
        { text: '    quick_sort(arr, p + 1, hi)', id: 6 },
        { text: 'def partition(arr, lo, hi):', id: 1 },
        { text: '    pivot, i = arr[hi], lo - 1', id: 1 },
        { text: '    for j in range(lo, hi):', id: 2 },
        { text: '        if arr[j] < pivot:', id: 3 },
        { text: '            i += 1', id: 4 },
        { text: '            arr[i], arr[j] = arr[j], arr[i]', id: 4 },
        { text: '    arr[i + 1], arr[hi] = arr[hi], arr[i + 1]', id: 5 },
        { text: '    return i + 1  # Array sorted at end', id: 7 },
      ],
    },
  },
};

export const ALGORITHM_LIST: AlgorithmInfo[] = Object.values(ALGORITHMS);
