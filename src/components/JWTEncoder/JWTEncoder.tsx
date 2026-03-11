import { useState, useCallback } from "react";
import { SUPPORTED_ALGORITHMS } from "../../hooks/useJWTEncoder";
import type { useJWTEncoder } from "../../hooks/useJWTEncoder";
import "./JWTEncoder.css";

type EncoderState = ReturnType<typeof useJWTEncoder>;

interface JWTEncoderProps {
  encoder: EncoderState;
}

export function JWTEncoder({ encoder }: JWTEncoderProps) {
  const {
    headerJson,
    setHeaderJson,
    payloadJson,
    setPayloadJson,
    secret,
    setSecret,
    algorithm,
    setAlgorithm,
    encodedToken,
    error,
    isEncoding,
    encode,
  } = encoder;

  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (!encodedToken) return;
    navigator.clipboard.writeText(encodedToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [encodedToken]);

  return (
    <div className="encoder">
      {/* Left: Inputs */}
      <div className="encoder-inputs">
        <div className="encoder-section">
          <div className="encoder-section-header">
            <label className="encoder-label" htmlFor="enc-algorithm">Algorithm</label>
          </div>
          <select
            id="enc-algorithm"
            className="encoder-select"
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
          >
            {SUPPORTED_ALGORITHMS.map((alg) => (
              <option key={alg} value={alg}>{alg}</option>
            ))}
          </select>
        </div>

        <div className="encoder-section">
          <div className="encoder-section-header">
            <label className="encoder-label" htmlFor="enc-header">Header</label>
            <span className="encoder-hint">JSON</span>
          </div>
          <textarea
            id="enc-header"
            className="encoder-textarea encoder-textarea--sm"
            value={headerJson}
            onChange={(e) => setHeaderJson(e.target.value)}
            spellCheck={false}
            rows={3}
          />
        </div>

        <div className="encoder-section">
          <div className="encoder-section-header">
            <label className="encoder-label" htmlFor="enc-payload">Payload</label>
            <span className="encoder-hint">JSON</span>
          </div>
          <textarea
            id="enc-payload"
            className="encoder-textarea"
            value={payloadJson}
            onChange={(e) => setPayloadJson(e.target.value)}
            spellCheck={false}
            rows={8}
          />
        </div>

        <div className="encoder-section">
          <div className="encoder-section-header">
            <label className="encoder-label" htmlFor="enc-secret">Secret Key</label>
          </div>
          <input
            id="enc-secret"
            type="text"
            className="encoder-input"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Enter your HMAC secret..."
            spellCheck={false}
            autoComplete="off"
          />
        </div>

        <button
          className="encoder-sign-btn"
          onClick={encode}
          disabled={isEncoding || !secret.trim()}
        >
          {isEncoding ? (
            <span className="encoder-spinner" />
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="currentColor" strokeWidth="1.2" />
              <path d="M5.5 8l2 2 3.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          Sign & Encode
        </button>

        {error && (
          <div className="encoder-error">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M7 4.5v3M7 9v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {error}
          </div>
        )}
      </div>

      {/* Right: Output */}
      <div className="encoder-output">
        <div className="encoder-section-header">
          <label className="encoder-label">Encoded Token</label>
          {encodedToken && (
            <button
              className={`encoder-copy-btn ${copied ? "encoder-copy-btn--copied" : ""}`}
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M9.5 4.5V3a1.5 1.5 0 00-1.5-1.5H3A1.5 1.5 0 001.5 3v5A1.5 1.5 0 003 9.5h1.5" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          )}
        </div>
        <div className="encoder-token-box">
          {encodedToken ? (
            <code className="encoder-token-value">{encodedToken}</code>
          ) : (
            <span className="encoder-token-placeholder">
              Your encoded JWT will appear here after signing...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
