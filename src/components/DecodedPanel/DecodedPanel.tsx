import { useState, useCallback } from "react";
import type { DecodedJWT } from "../../types/jwt";
import { ClaimBadge } from "../ClaimBadge";
import "./DecodedPanel.css";

interface DecodedPanelProps {
  decoded: DecodedJWT;
}

type Tab = "payload" | "header";

export function DecodedPanel({ decoded }: DecodedPanelProps) {
  const [tab, setTab] = useState<Tab>("payload");
  const [viewMode, setViewMode] = useState<"cards" | "json">("cards");
  const [copied, setCopied] = useState(false);

  const data = tab === "payload" ? decoded.payload : decoded.header;
  const entries = Object.entries(data);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [data]);

  return (
    <div className="decoded-panel">
      <div className="decoded-panel-toolbar">
        <div className="decoded-panel-tabs">
          <button
            className={`decoded-panel-tab ${tab === "payload" ? "decoded-panel-tab--active" : ""}`}
            onClick={() => setTab("payload")}
          >
            Payload
            <span className="decoded-panel-tab-count">
              {Object.keys(decoded.payload).length}
            </span>
          </button>
          <button
            className={`decoded-panel-tab ${tab === "header" ? "decoded-panel-tab--active" : ""}`}
            onClick={() => setTab("header")}
          >
            Header
            <span className="decoded-panel-tab-count">
              {Object.keys(decoded.header).length}
            </span>
          </button>
        </div>

        <div className="decoded-panel-view-toggle">
          <button
            className={`decoded-panel-view-btn ${viewMode === "cards" ? "decoded-panel-view-btn--active" : ""}`}
            onClick={() => setViewMode("cards")}
            title="Card view"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <button
            className={`decoded-panel-view-btn ${viewMode === "json" ? "decoded-panel-view-btn--active" : ""}`}
            onClick={() => setViewMode("json")}
            title="JSON view"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M5 3L2 8l3 5M11 3l3 5-3 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="decoded-panel-cards">
          {entries.map(([key, value]) => (
            <ClaimBadge key={key} name={key} value={value} />
          ))}
        </div>
      ) : (
        <div className="decoded-panel-json-wrapper">
          <button
            className={`decoded-panel-copy ${copied ? "decoded-panel-copy--copied" : ""}`}
            onClick={handleCopy}
            title="Copy JSON"
          >
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="decoded-panel-copy-label">Copied!</span>
              </>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M9.5 4.5V3a1.5 1.5 0 00-1.5-1.5H3A1.5 1.5 0 001.5 3v5A1.5 1.5 0 003 9.5h1.5" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            )}
          </button>
          <pre className="decoded-panel-json">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
