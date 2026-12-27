import { useEffect, useMemo, useState } from 'react';
import { ALGORITHMS } from './algorithms';
import { BarChart } from './components/BarChart';
import { CodePanel } from './components/CodePanel';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { usePlayback } from './hooks/usePlayback';
import type { CodeLanguage } from './types';
import { DEFAULT_ARRAY_SIZE, generateRandomArray } from './utils/array';

export default function App() {
  const [arraySize, setArraySize] = useState<number>(DEFAULT_ARRAY_SIZE);
  const [baseArray, setBaseArray] = useState<number[]>(() =>
    generateRandomArray(DEFAULT_ARRAY_SIZE)
  );
  const [language, setLanguage] = useState<CodeLanguage>('java');

  const algorithm = ALGORITHMS.bubble;

  // Precompute all snapshots once whenever the starting array changes
  const steps = useMemo(
    () => algorithm.generateSteps(baseArray),
    [algorithm, baseArray]
  );
  const playback = usePlayback(steps.length);
  const currentStep = steps[playback.stepIndex] ?? steps[0];

  function handleSizeChange(newSize: number) {
    setArraySize(newSize);
    setBaseArray(generateRandomArray(newSize));
    playback.reset();
  }

  function handleNewArray() {
    setBaseArray(generateRandomArray(arraySize));
    playback.reset();
  }

  // Keyboard shortcuts: Space = play/pause, Left/Right Arrows = step
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      const isFormField =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (isFormField) return;

      if (event.code === 'Space') {
        // Avoid double-triggering a focused button's native click action
        if (tag === 'BUTTON') return;
        event.preventDefault();
        playback.togglePlay();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        playback.stepForward();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        playback.stepBack();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playback.togglePlay, playback.stepForward, playback.stepBack]);

  return (
    <div className="app-shell">
      <Header arraySize={arraySize} />

      <main className="workspace">
        <div className="stage-column">
          <BarChart
            title={algorithm.name}
            array={currentStep.array}
            comparing={currentStep.comparing}
            swapping={currentStep.swapping}
            sorted={currentStep.sorted}
            comparisons={currentStep.comparisons}
            writes={currentStep.writes}
          />
          <Controls
            arraySize={arraySize}
            onSizeChange={handleSizeChange}
            onNewArray={handleNewArray}
            isPlaying={playback.isPlaying}
            isAtStart={playback.isAtStart}
            isAtEnd={playback.isAtEnd}
            stepIndex={playback.stepIndex}
            totalSteps={steps.length}
            speed={playback.speed}
            delayMs={playback.delayMs}
            onTogglePlay={playback.togglePlay}
            onStepForward={playback.stepForward}
            onStepBack={playback.stepBack}
            onReset={playback.reset}
            onSpeedChange={playback.setSpeed}
            onSeek={playback.seek}
          />
        </div>

        <CodePanel
          algorithm={algorithm}
          activeLine={currentStep.codeLine}
          language={language}
          onLanguageChange={setLanguage}
          comparing={currentStep.comparing}
          swapping={currentStep.swapping}
          isDone={playback.isAtEnd}
        />
      </main>
    </div>
  );
}
