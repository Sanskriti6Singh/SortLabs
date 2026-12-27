import { MAX_SPEED, MIN_SPEED } from '../hooks/usePlayback';
import { MAX_ARRAY_SIZE, MIN_ARRAY_SIZE } from '../utils/array';

interface ControlsProps {
  arraySize: number;
  onSizeChange: (newSize: number) => void;
  onNewArray: () => void;
  isPlaying: boolean;
  isAtStart: boolean;
  isAtEnd: boolean;
  stepIndex: number;
  totalSteps: number;
  speed: number;
  delayMs: number;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onSeek: (index: number) => void;
}

export function Controls({
  arraySize,
  onSizeChange,
  onNewArray,
  isPlaying,
  isAtStart,
  isAtEnd,
  stepIndex,
  totalSteps,
  speed,
  delayMs,
  onTogglePlay,
  onStepForward,
  onStepBack,
  onReset,
  onSpeedChange,
  onSeek,
}: ControlsProps) {
  const lastIndex = Math.max(totalSteps - 1, 0);

  return (
    <section className="controls-card" aria-label="Playback and array controls">
      <div className="controls-row controls-row--playback">
        <div className="playback-buttons">
          <button
            type="button"
            className="btn btn--icon"
            onClick={onReset}
            disabled={isAtStart && !isPlaying}
            aria-label="Reset"
            title="Reset to start"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>

          <button
            type="button"
            className="btn btn--icon"
            onClick={onStepBack}
            disabled={isAtStart}
            aria-label="Step back"
            title="Step back (Left Arrow)"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="19 20 9 12 19 4 19 20" />
              <line x1="5" y1="19" x2="5" y2="5" />
            </svg>
          </button>

          <button
            type="button"
            className="btn btn--primary btn--play"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : isAtEnd ? 'Replay' : 'Play'}
            title={isPlaying ? 'Pause (Space)' : isAtEnd ? 'Replay (Space)' : 'Play (Space)'}
          >
            {isPlaying ? (
              <>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
                Pause
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                {isAtEnd ? 'Replay' : 'Play'}
              </>
            )}
          </button>

          <button
            type="button"
            className="btn btn--icon"
            onClick={onStepForward}
            disabled={isAtEnd}
            aria-label="Step forward"
            title="Step forward (Right Arrow)"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
          </button>
        </div>

        <label className="progress-control" htmlFor="step-progress-slider">
          <div className="slider-header">
            <span className="control-label">Progress</span>
            <span className="control-value">
              Step {stepIndex} / {lastIndex}
            </span>
          </div>
          <input
            id="step-progress-slider"
            className="range-input range-input--progress"
            type="range"
            min={0}
            max={lastIndex}
            value={stepIndex}
            onChange={(event) => onSeek(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="controls-divider" />

      <div className="controls-row controls-row--settings">
        <div className="sliders-group">
          <label className="slider-control" htmlFor="speed-slider">
            <div className="slider-header">
              <span className="control-label">Speed</span>
              <span className="control-value">{delayMs} ms/step</span>
            </div>
            <input
              id="speed-slider"
              className="range-input"
              type="range"
              min={MIN_SPEED}
              max={MAX_SPEED}
              value={speed}
              onChange={(event) => onSpeedChange(Number(event.target.value))}
            />
          </label>

          <label className="slider-control" htmlFor="array-size-slider">
            <div className="slider-header">
              <span className="control-label">Array size</span>
              <span className="control-value">{arraySize}</span>
            </div>
            <input
              id="array-size-slider"
              className="range-input"
              type="range"
              min={MIN_ARRAY_SIZE}
              max={MAX_ARRAY_SIZE}
              value={arraySize}
              onChange={(event) => onSizeChange(Number(event.target.value))}
            />
          </label>
        </div>

        <div className="controls-actions">
          <button
            type="button"
            className="btn"
            onClick={onNewArray}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
            New array
          </button>
        </div>
      </div>

      <p className="shortcut-hint">
        Shortcuts: <kbd>Space</kbd> play/pause · <kbd>←</kbd> <kbd>→</kbd> step
      </p>
    </section>
  );
}
