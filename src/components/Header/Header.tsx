import type { ReactNode } from "react";
import type { Theme } from "../../hooks/useTheme";
import "./Header.css";

interface HeaderProps {
  historyCount: number;
  showHistory: boolean;
  onToggleHistory: () => void;
  theme: Theme;
  onCycleTheme: () => void;
}

const THEME_ICONS: Record<Theme, { icon: ReactNode; label: string }> = {
  system: {
    label: "System",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 14h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  dark: {
    label: "Dark",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M13.5 9.5a5.5 5.5 0 01-7-7 5.5 5.5 0 107 7z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  light: {
    label: "Light",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.75 3.75l1.06 1.06M11.19 11.19l1.06 1.06M3.75 12.25l1.06-1.06M11.19 4.81l1.06-1.06" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
};

export function Header({ historyCount, showHistory, onToggleHistory, theme, onCycleTheme }: HeaderProps) {
  const themeInfo = THEME_ICONS[theme];

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <ellipse cx="16" cy="18" rx="6" ry="7.5" fill="currentColor" />
            <line x1="16" y1="11" x2="16" y2="25.5" stroke="var(--bg)" strokeWidth="1.2" />
            <circle cx="16" cy="10" r="3" fill="currentColor" />
            <circle cx="14.8" cy="9.5" r="0.9" fill="var(--bg)" />
            <circle cx="17.2" cy="9.5" r="0.9" fill="var(--bg)" />
            <path d="M14 7.5Q12 4 9.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M18 7.5Q20 4 22.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M10 14.5Q7.5 13 6 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M22 14.5Q24.5 13 26 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M10 18Q7 18 5.5 17.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M22 18Q25 18 26.5 17.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M10.5 22Q8 23 6.5 24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M21.5 22Q24 23 25.5 24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <path d="M14 15.5L12.5 18L14 20.5" stroke="var(--bg)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M18 15.5L19.5 18L18 20.5" stroke="var(--bg)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <h1 className="header-title">
            JWT<span className="header-title-accent">Debugger</span>
          </h1>
        </div>
        <span className="header-badge">local-only</span>
      </div>

      <div className="header-actions">
        <button
          className="header-theme-btn"
          onClick={onCycleTheme}
          title={`Theme: ${themeInfo.label}`}
        >
          {themeInfo.icon}
          <span className="header-theme-label">{themeInfo.label}</span>
        </button>

        <button className="header-history-btn" onClick={onToggleHistory}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 5v4.5l3 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>History</span>
          {historyCount > 0 && <span className="header-history-count">{historyCount}</span>}
          <svg
            className={`header-chevron ${showHistory ? "header-chevron--open" : ""}`}
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path d="M4 6l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
