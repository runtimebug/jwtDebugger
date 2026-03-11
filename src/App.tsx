import { useState, useEffect } from "react";
import { useJWT } from "./hooks/useJWT";
import { useJWTEncoder } from "./hooks/useJWTEncoder";
import { useHistory } from "./hooks/useHistory";
import { useTheme } from "./hooks/useTheme";
import { Header } from "./components/Header";
import { ModeTabs } from "./components/ModeTabs";
import type { Mode } from "./components/ModeTabs";
import { JWTInput } from "./components/JWTInput";
import { DecodedPanel } from "./components/DecodedPanel";
import { SignatureVerifier } from "./components/SignatureVerifier";
import { History } from "./components/History";
import { JWTEncoder } from "./components/JWTEncoder";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

export default function App() {
  const [mode, setMode] = useState<Mode>("decoder");
  const [showHistory, setShowHistory] = useState(false);
  const { token, setToken, decoded, errors, signatureStatus, secret, setSecret, verifySignature } =
    useJWT(SAMPLE_JWT);
  const encoder = useJWTEncoder();
  const { entries, addEntry, removeEntry, clearHistory } = useHistory();
  const { theme, cycleTheme } = useTheme();

  // Save to history when a valid JWT is decoded (skip the default example)
  useEffect(() => {
    if (decoded && token.trim() && token.trim() !== SAMPLE_JWT) {
      const timer = setTimeout(() => {
        addEntry(token.trim(), decoded.header, decoded.payload);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [decoded, token, addEntry]);

  const handleHistorySelect = (historyToken: string) => {
    setToken(historyToken);
    setMode("decoder");
    setShowHistory(false);
  };

  return (
    <div className="app">
      <div className="app-container">
        <Header
          historyCount={entries.length}
          showHistory={showHistory}
          onToggleHistory={() => setShowHistory((prev) => !prev)}
          theme={theme}
          onCycleTheme={cycleTheme}
        />

        {showHistory && (
          <History
            entries={entries}
            onSelect={handleHistorySelect}
            onRemove={removeEntry}
            onClear={clearHistory}
          />
        )}

        <ModeTabs mode={mode} onChange={setMode} />

        {mode === "decoder" ? (
          <main className="decoder-layout">
            <div className="decoder-left">
              <JWTInput value={token} onChange={setToken} errors={errors} />

              {decoded && (
                <SignatureVerifier
                  decoded={decoded}
                  secret={secret}
                  onSecretChange={setSecret}
                  status={signatureStatus}
                  onVerify={verifySignature}
                />
              )}
            </div>

            <div className="decoder-right">
              {decoded ? (
                <DecodedPanel decoded={decoded} />
              ) : (
                <div className="decoder-empty">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="4" y="4" width="24" height="24" rx="6" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M11 11h3v3.5l2-1.5 2 1.5V11h3v10h-3v-3.5l-2 1.5-2-1.5V21h-3V11z" fill="currentColor" opacity="0.3" />
                  </svg>
                  <span>Paste a JWT on the left to decode it</span>
                </div>
              )}
            </div>
          </main>
        ) : (
          <main>
            <JWTEncoder encoder={encoder} />
          </main>
        )}

        <footer className="app-footer">
          <span>Everything runs locally in your browser. No data is sent anywhere.</span>
        </footer>
      </div>
    </div>
  );
}
