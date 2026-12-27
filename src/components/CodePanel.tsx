import type { AlgorithmInfo, CodeLanguage } from '../types';

interface CodePanelProps {
  algorithm: AlgorithmInfo;
  activeLine: number;
  language: CodeLanguage;
  onLanguageChange: (language: CodeLanguage) => void;
  comparing: number[];
  swapping: number[];
  isDone: boolean;
}

function getStepCaption(
  comparing: number[],
  swapping: number[],
  isDone: boolean
): { tone: 'idle' | 'comparing' | 'swapping' | 'sorted'; text: string } {
  if (isDone) {
    return { tone: 'sorted', text: 'Sorted — every bar is in its final place.' };
  }
  if (swapping.length > 0) {
    return {
      tone: 'swapping',
      text: `Writing / swapping index ${swapping.join(' & ')}`,
    };
  }
  if (comparing.length > 0) {
    return {
      tone: 'comparing',
      text: `Comparing index ${comparing.join(' & ')}`,
    };
  }
  return { tone: 'idle', text: 'Ready — press Play or use → to step.' };
}

export function CodePanel({
  algorithm,
  activeLine,
  language,
  onLanguageChange,
  comparing,
  swapping,
  isDone,
}: CodePanelProps) {
  const lines = algorithm.code[language];
  const caption = getStepCaption(comparing, swapping, isDone);

  return (
    <aside className="side-panel" aria-label="Algorithm code and explanation">
      <div className="panel-card code-panel">
        <div className="algo-header">
          <h2 className="panel-title">{algorithm.name}</h2>
          <span className="stability-badge">
            {algorithm.stable ? 'Stable' : 'Unstable'}
          </span>
        </div>

        <p className="algo-description">{algorithm.description}</p>

        <div className="complexity-grid" aria-label="Time and space complexity">
          <div className="complexity-cell">
            <span className="complexity-label">Best</span>
            <span className="complexity-value">{algorithm.complexity.best}</span>
          </div>
          <div className="complexity-cell">
            <span className="complexity-label">Average</span>
            <span className="complexity-value">{algorithm.complexity.average}</span>
          </div>
          <div className="complexity-cell">
            <span className="complexity-label">Worst</span>
            <span className="complexity-value">{algorithm.complexity.worst}</span>
          </div>
          <div className="complexity-cell">
            <span className="complexity-label">Space</span>
            <span className="complexity-value">{algorithm.complexity.space}</span>
          </div>
        </div>

        <div className="code-section">
          <div className="code-toolbar">
            <span className="control-label">Pseudocode</span>
            <div className="lang-tabs" role="tablist" aria-label="Code language">
              <button
                type="button"
                role="tab"
                aria-selected={language === 'java'}
                className={`lang-tab ${language === 'java' ? 'lang-tab--active' : ''}`}
                onClick={() => onLanguageChange('java')}
              >
                Java
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={language === 'python'}
                className={`lang-tab ${language === 'python' ? 'lang-tab--active' : ''}`}
                onClick={() => onLanguageChange('python')}
              >
                Python
              </button>
            </div>
          </div>

          <pre className="code-block" role="tabpanel" aria-label={`${language} code`}>
            <code>
              {lines.map((line, index) => {
                const isActive = line.id !== undefined && line.id === activeLine;
                return (
                  <div
                    key={`${language}-${index}`}
                    className={`code-line ${isActive ? 'code-line--active' : ''}`}
                    data-active={isActive ? 'true' : 'false'}
                  >
                    <span className="code-line-num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="code-line-text">{line.text}</span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>

        <div className={`step-caption step-caption--${caption.tone}`} aria-live="polite">
          <span className="step-caption-dot" aria-hidden="true" />
          <span>{caption.text}</span>
        </div>
      </div>
    </aside>
  );
}
