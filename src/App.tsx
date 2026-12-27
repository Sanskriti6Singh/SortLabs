import { useEffect, useMemo, useState } from 'react';
import { ALGORITHMS } from './algorithms';
import { BarChart } from './components/BarChart';
import { CodePanel } from './components/CodePanel';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { RaceView } from './components/RaceView';
import { usePlayback } from './hooks/usePlayback';
import type { AlgorithmId, CodeLanguage } from './types';
import { DEFAULT_ARRAY_SIZE, generateRandomArray } from './utils/array';

export default function App() {
  const [arraySize, setArraySize] = useState<number>(DEFAULT_ARRAY_SIZE);
  const [baseArray, setBaseArray] = useState<number[]>(() =>
    generateRandomArray(DEFAULT_ARRAY_SIZE)
  );
  const [algorithmId, setAlgorithmId] = useState<AlgorithmId>('bubble');
  const [language, setLanguage] = useState<CodeLanguage>('java');

  // Race mode state (compares two algorithms on the exact same array)
  const [raceMode, setRaceMode] = useState(false);
  const [leftAlgoId, setLeftAlgoId] = useState<AlgorithmId>('bubble');
  const [rightAlgoId, setRightAlgoId] = useState<AlgorithmId>('quick');

  const algorithm = ALGORITHMS[algorithmId];
  const leftAlgo = ALGORITHMS[leftAlgoId];
  const rightAlgo = ALGORITHMS[rightAlgoId];

  // Precompute snapshots whenever the starting array or selected algorithms change
  const singleSteps = useMemo(
    () => algorithm.generateSteps(baseArray),
    [algorithm, baseArray]
  );
  const leftSteps = useMemo(
    () => leftAlgo.generateSteps(baseArray),
    [leftAlgo, baseArray]
  );
  const rightSteps = useMemo(
    () => rightAlgo.generateSteps(baseArray),
    [rightAlgo, baseArray]
  );

  const totalSteps = raceMode
    ? Math.max(leftSteps.length, rightSteps.length)
    : singleSteps.length;

  const playback = usePlayback(totalSteps);
  const currentStep = singleSteps[playback.stepIndex] ?? singleSteps[0];

  function handleSelectAlgorithm(nextId: AlgorithmId) {
    if (nextId === algorithmId) return;
    setAlgorithmId(nextId);
    playback.reset();
  }

  function handleToggleRaceMode() {
    setRaceMode((prev) => !prev);
    playback.reset();
  }

  function handleChangeLeft(nextId: AlgorithmId) {
    setLeftAlgoId(nextId);
    playback.reset();
  }

  function handleChangeRight(nextId: AlgorithmId) {
    setRightAlgoId(nextId);
    playback.reset();
  }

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
      <Header
        arraySize={arraySize}
        selectedAlgorithm={algorithmId}
        onSelectAlgorithm={handleSelectAlgorithm}
        raceMode={raceMode}
        onToggleRaceMode={handleToggleRaceMode}
      />

      {raceMode ? (
        <main className="race-layout">
          <RaceView
            leftAlgo={leftAlgo}
            rightAlgo={rightAlgo}
            leftSteps={leftSteps}
            rightSteps={rightSteps}
            stepIndex={playback.stepIndex}
            onChangeLeft={handleChangeLeft}
            onChangeRight={handleChangeRight}
          />
          <Controls
            arraySize={arraySize}
            onSizeChange={handleSizeChange}
            onNewArray={handleNewArray}
            isPlaying={playback.isPlaying}
            isAtStart={playback.isAtStart}
            isAtEnd={playback.isAtEnd}
            stepIndex={playback.stepIndex}
            totalSteps={totalSteps}
            speed={playback.speed}
            delayMs={playback.delayMs}
            onTogglePlay={playback.togglePlay}
            onStepForward={playback.stepForward}
            onStepBack={playback.stepBack}
            onReset={playback.reset}
            onSpeedChange={playback.setSpeed}
            onSeek={playback.seek}
          />
        </main>
      ) : (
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
              totalSteps={totalSteps}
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
      )}
    </div>
  );
}
