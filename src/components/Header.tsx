import { ALGORITHM_LIST } from '../algorithms';
import type { AlgorithmId } from '../types';

interface HeaderProps {
  arraySize: number;
  selectedAlgorithm: AlgorithmId;
  onSelectAlgorithm: (id: AlgorithmId) => void;
  raceMode: boolean;
  onToggleRaceMode: () => void;
}

export function Header({
  arraySize,
  selectedAlgorithm,
  onSelectAlgorithm,
  raceMode,
  onToggleRaceMode,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <rect x="3" y="13" width="4" height="8" rx="1.2" fill="currentColor" opacity="0.55" />
            <rect x="10" y="7" width="4" height="14" rx="1.2" fill="currentColor" opacity="0.8" />
            <rect x="17" y="3" width="4" height="18" rx="1.2" fill="currentColor" />
          </svg>
        </span>
        <div>
          <h1 className="brand-title">SortLab</h1>
          <p className="brand-subtitle">Visual sorting sandbox</p>
        </div>
      </div>

      {!raceMode ? (
        <nav className="algo-nav" aria-label="Sorting algorithm">
          {ALGORITHM_LIST.map((algo) => {
            const isActive = algo.id === selectedAlgorithm;
            return (
              <button
                key={algo.id}
                type="button"
                className={`algo-tab ${isActive ? 'algo-tab--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelectAlgorithm(algo.id)}
              >
                {algo.shortName}
              </button>
            );
          })}
        </nav>
      ) : (
        <div className="race-header-label">
          <span className="status-dot" aria-hidden="true" />
          Side-by-side Race Mode
        </div>
      )}

      <div className="header-meta">
        <button
          type="button"
          className={`btn race-toggle ${raceMode ? 'race-toggle--active' : ''}`}
          aria-pressed={raceMode}
          onClick={onToggleRaceMode}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="6" y1="20" x2="6" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="18" y1="20" x2="18" y2="14" />
          </svg>
          {raceMode ? 'Single View' : 'Race Mode'}
        </button>

        <span className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          {arraySize} items
        </span>
      </div>
    </header>
  );
}
