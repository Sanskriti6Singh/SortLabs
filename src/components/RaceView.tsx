import { ALGORITHM_LIST } from '../algorithms';
import type { AlgorithmId, AlgorithmInfo, SortStep } from '../types';
import { BarChart } from './BarChart';

interface RaceViewProps {
  leftAlgo: AlgorithmInfo;
  rightAlgo: AlgorithmInfo;
  leftSteps: SortStep[];
  rightSteps: SortStep[];
  stepIndex: number;
  onChangeLeft: (id: AlgorithmId) => void;
  onChangeRight: (id: AlgorithmId) => void;
}

export function RaceView({
  leftAlgo,
  rightAlgo,
  leftSteps,
  rightSteps,
  stepIndex,
  onChangeLeft,
  onChangeRight,
}: RaceViewProps) {
  const leftLast = Math.max(leftSteps.length - 1, 0);
  const rightLast = Math.max(rightSteps.length - 1, 0);

  const leftIndex = Math.min(stepIndex, leftLast);
  const rightIndex = Math.min(stepIndex, rightLast);

  const leftStep = leftSteps[leftIndex] ?? leftSteps[0];
  const rightStep = rightSteps[rightIndex] ?? rightSteps[0];

  const leftDone = leftIndex >= leftLast;
  const rightDone = rightIndex >= rightLast;

  // Decide badges based on who reaches the final sorted step first
  let leftBadge: string | undefined;
  let rightBadge: string | undefined;
  let leftTone: 'winner' | 'done' = 'done';
  let rightTone: 'winner' | 'done' = 'done';

  if (leftDone && rightDone && leftLast === rightLast) {
    leftBadge = 'Tie';
    rightBadge = 'Tie';
    leftTone = 'winner';
    rightTone = 'winner';
  } else if (leftDone && leftLast < rightLast) {
    leftBadge = 'Winner';
    leftTone = 'winner';
    rightBadge = rightDone ? 'Finished' : undefined;
  } else if (rightDone && rightLast < leftLast) {
    rightBadge = 'Winner';
    rightTone = 'winner';
    leftBadge = leftDone ? 'Finished' : undefined;
  }

  return (
    <section className="race-view" aria-label="Race mode comparison">
      <div className="race-grid">
        <div className="race-lane">
          <div className="race-picker">
            <label className="control-label" htmlFor="race-left-select">
              Algorithm A
            </label>
            <select
              id="race-left-select"
              className="race-select"
              value={leftAlgo.id}
              onChange={(event) =>
                onChangeLeft(event.target.value as AlgorithmId)
              }
            >
              {ALGORITHM_LIST.map((algo) => (
                <option key={algo.id} value={algo.id}>
                  {algo.name} ({algo.complexity.average})
                </option>
              ))}
            </select>
          </div>

          <BarChart
            compact
            title={leftAlgo.name}
            subtitle={`Step ${leftIndex} / ${leftLast} · Space ${leftAlgo.complexity.space}`}
            badge={leftBadge}
            badgeTone={leftTone}
            array={leftStep.array}
            comparing={leftStep.comparing}
            swapping={leftStep.swapping}
            sorted={leftStep.sorted}
            comparisons={leftStep.comparisons}
            writes={leftStep.writes}
          />
        </div>

        <div className="race-lane">
          <div className="race-picker">
            <label className="control-label" htmlFor="race-right-select">
              Algorithm B
            </label>
            <select
              id="race-right-select"
              className="race-select"
              value={rightAlgo.id}
              onChange={(event) =>
                onChangeRight(event.target.value as AlgorithmId)
              }
            >
              {ALGORITHM_LIST.map((algo) => (
                <option key={algo.id} value={algo.id}>
                  {algo.name} ({algo.complexity.average})
                </option>
              ))}
            </select>
          </div>

          <BarChart
            compact
            title={rightAlgo.name}
            subtitle={`Step ${rightIndex} / ${rightLast} · Space ${rightAlgo.complexity.space}`}
            badge={rightBadge}
            badgeTone={rightTone}
            array={rightStep.array}
            comparing={rightStep.comparing}
            swapping={rightStep.swapping}
            sorted={rightStep.sorted}
            comparisons={rightStep.comparisons}
            writes={rightStep.writes}
          />
        </div>
      </div>

      <p className="race-summary">
        Both algorithms sort the exact same starting array in lockstep — press{' '}
        <strong>Play</strong> to see which one finishes in fewer steps.
      </p>
    </section>
  );
}
