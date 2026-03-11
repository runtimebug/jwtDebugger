import { useRef, useEffect } from "react";
import type { JWTParseError } from "../../types/jwt";
import "./JWTInput.css";

interface JWTInputProps {
  value: string;
  onChange: (value: string) => void;
  errors: JWTParseError[];
}

export function JWTInput({ value, onChange, errors }: JWTInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 280)}px`;
  }, [value]);

  const hasErrors = errors.length > 0 && value.trim().length > 0;

  return (
    <div className="jwt-input">
      <div className="jwt-input-label">
        <label htmlFor="jwt-token">Encoded Token</label>
        {value.trim() && !hasErrors && (
          <span className="jwt-input-valid">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M3 7.5L5.5 10L11 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Decoded
          </span>
        )}
      </div>

      <div className={`jwt-input-wrapper ${hasErrors ? "jwt-input-wrapper--error" : ""}`}>
        <textarea
          ref={textareaRef}
          id="jwt-token"
          className="jwt-input-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste your JWT here..."
          spellCheck={false}
          autoComplete="off"
          rows={3}
        />
        {value && (
          <button
            className="jwt-input-clear"
            onClick={() => onChange("")}
            aria-label="Clear token"
            title="Clear"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      {hasErrors && (
        <div className="jwt-input-errors">
          {errors.map((err, i) => (
            <div key={i} className="jwt-input-error">
              <span className="jwt-input-error-part">{err.part}</span>
              {err.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
