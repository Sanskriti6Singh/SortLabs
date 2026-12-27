interface BarChartProps {
  array: number[];
  comparing?: number[];
  swapping?: number[];
  sorted?: number[];
  comparisons?: number;
  writes?: number;
  title?: string;
  subtitle?: string;
  badge?: string;
  badgeTone?: 'winner' | 'done';
  compact?: boolean;
}

function getBarState(
  index: number,
  comparing: number[],
  swapping: number[],
  sorted: number[]
): 'default' | 'comparing' | 'swapping' | 'sorted' {
  // Swapping takes visual priority over comparing so writes stand out clearly
  if (swapping.includes(index)) return 'swapping';
  if (comparing.includes(index)) return 'comparing';
  if (sorted.includes(index)) return 'sorted';
  return 'default';
}

export function BarChart({
  array,
  comparing = [],
  swapping = [],
  sorted = [],
  comparisons = 0,
  writes = 0,
  title = 'Array View',
  subtitle,
  badge,
  badgeTone = 'done',
  compact = false,
}: BarChartProps) {
  const maxValue = Math.max(...array, 1);
  // Hide numeric labels when bars get narrow so text never collides
  const showLabels = compact ? array.length <= 16 : array.length <= 28;

  return (
    <section
      className={`visualizer-card ${compact ? 'visualizer-card--compact' : ''}`}
      aria-label={title}
    >
      <div className="visualizer-topbar">
        <div className="visualizer-heading">
          <div className="title-with-badge">
            <h2 className="panel-title">{title}</h2>
            {badge && (
              <span className={`race-badge race-badge--${badgeTone}`}>
                {badge}
              </span>
            )}
          </div>
          {subtitle && <span className="visualizer-subtitle">{subtitle}</span>}
        </div>

        <div className="stats-row" aria-live="polite">
          <div className="stat-chip">
            <span className="stat-label">Comparisons</span>
            <span className="stat-value">{comparisons}</span>
          </div>
          <div className="stat-chip">
            <span className="stat-label">Writes</span>
            <span className="stat-value">{writes}</span>
          </div>
        </div>
      </div>

      <div
        className="bars-stage"
        role="img"
        aria-label={`Bar chart showing ${array.length} numbers: ${array.join(', ')}`}
      >
        {array.map((value, index) => {
          const heightPercent = Math.max((value / maxValue) * 100, 4);
          const state = getBarState(index, comparing, swapping, sorted);

          return (
            <div key={index} className="bar-slot">
              <div
                className={`bar bar--${state}`}
                style={{ height: `${heightPercent}%` }}
                title={`Index ${index}: ${value}`}
              >
                {showLabels && <span className="bar-value">{value}</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="legend" aria-label="Color legend">
        <span className="legend-item">
          <span className="legend-swatch swatch--default" />
          Unsorted
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch--comparing" />
          Comparing
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch--swapping" />
          Swapping / Write
        </span>
        <span className="legend-item">
          <span className="legend-swatch swatch--sorted" />
          Sorted
        </span>
      </div>
    </section>
  );
}
