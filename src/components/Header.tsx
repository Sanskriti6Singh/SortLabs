interface HeaderProps {
  arraySize: number;
}

export function Header({ arraySize }: HeaderProps) {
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

      <div className="header-meta">
        <span className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          {arraySize} items loaded
        </span>
      </div>
    </header>
  );
}
