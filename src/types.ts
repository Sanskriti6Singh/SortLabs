/**
 * One snapshot recorded by a sorting algorithm.
 * The UI only ever draws a single SortStep at a time.
 */
export interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  /** Logical line number used to highlight the matching Java/Python code line. */
  codeLine: number;
  comparisons: number;
  writes: number;
}

export type AlgorithmId =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick';

export type CodeLanguage = 'java' | 'python';

export interface CodeLine {
  text: string;
  /** Matches SortStep.codeLine when this line should highlight. */
  id?: number;
}

export interface AlgorithmInfo {
  id: AlgorithmId;
  name: string;
  shortName: string;
  description: string;
  complexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  stable: boolean;
  code: Record<CodeLanguage, CodeLine[]>;
  generateSteps: (input: number[]) => SortStep[];
}
