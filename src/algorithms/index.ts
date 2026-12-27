import type { AlgorithmId, AlgorithmInfo } from '../types';
import { bubbleSortSteps } from './bubbleSort';

/**
 * Central registry of all sorting algorithms.
 * Adding a new algorithm in Phase 4 only requires adding an entry here.
 */
export const ALGORITHMS: Record<AlgorithmId, AlgorithmInfo> = {
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort',
    description:
      'Repeatedly steps through the list, compares neighboring items, and swaps them if they are in the wrong order. Larger values "bubble" to the end after each pass.',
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
        { text: '                arr[j], arr[j + 1] = arr[j + 1], arr[j]', id: 4 },
        { text: '                swapped = True', id: 4 },
        { text: '        if not swapped: break', id: 5 },
        { text: '    # Array is now sorted', id: 6 },
      ],
    },
  },
};

export const ALGORITHM_LIST: AlgorithmInfo[] = Object.values(ALGORITHMS);
