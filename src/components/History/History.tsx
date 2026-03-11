import type { HistoryEntry } from "../../types/jwt";
import { formatHistoryDate, isExpired } from "../../utils/time";
import "./History.css";

interface HistoryProps {
  entries: HistoryEntry[];
  onSelect: (token: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function History({ entries, onSelect, onRemove, onClear }: HistoryProps) {
  if (entries.length === 0) {
    return (
      <div className="history history--empty">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7v5.5l3.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>No tokens yet. Decoded tokens will appear here.</span>
      </div>
    );
  }

  return (
    <div className="history">
      <div className="history-header">
        <span className="history-title">
          {entries.length} saved token{entries.length !== 1 ? "s" : ""}
        </span>
        <button className="history-clear-btn" onClick={onClear}>
          Clear all
        </button>
      </div>

      <div className="history-list">
        {entries.map((entry) => {
          const expired = entry.decodedPayload.exp
            ? isExpired(entry.decodedPayload.exp)
            : false;

          return (
            <div key={entry.id} className="history-item">
              <button
                className="history-item-main"
                onClick={() => onSelect(entry.token)}
              >
                <div className="history-item-top">
                  <span className="history-item-label">{entry.label}</span>
                  <span className="history-item-date">
                    {formatHistoryDate(entry.createdAt)}
                  </span>
                </div>
                <div className="history-item-meta">
                  <span className="history-item-alg">
                    {entry.decodedHeader.alg}
                  </span>
                  {entry.decodedPayload.iss && (
                    <span className="history-item-claim">
                      iss: {entry.decodedPayload.iss}
                    </span>
                  )}
                  {expired && <span className="history-item-expired">expired</span>}
                </div>
              </button>
              <button
                className="history-item-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(entry.id);
                }}
                aria-label="Remove"
                title="Remove from history"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M4 4l6 6M10 4l-6 6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
