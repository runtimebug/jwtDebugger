import "./ModeTabs.css";

export type Mode = "decoder" | "encoder";

interface ModeTabsProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

export function ModeTabs({ mode, onChange }: ModeTabsProps) {
  return (
    <div className="mode-tabs">
      <button
        className={`mode-tab ${mode === "decoder" ? "mode-tab--active" : ""}`}
        onClick={() => onChange("decoder")}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Decoder
      </button>
      <button
        className={`mode-tab ${mode === "encoder" ? "mode-tab--active" : ""}`}
        onClick={() => onChange("encoder")}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Encoder
      </button>
    </div>
  );
}
