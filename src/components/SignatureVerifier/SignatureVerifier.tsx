import type { DecodedJWT, SignatureStatus } from "../../types/jwt";
import "./SignatureVerifier.css";

interface SignatureVerifierProps {
  decoded: DecodedJWT;
  secret: string;
  onSecretChange: (secret: string) => void;
  status: SignatureStatus;
  onVerify: () => void;
}

const STATUS_CONFIG: Record<SignatureStatus, { label: string; className: string }> = {
  unverified: { label: "Not verified", className: "" },
  checking: { label: "Checking...", className: "sig-status--checking" },
  valid: { label: "Valid signature", className: "sig-status--valid" },
  invalid: { label: "Invalid signature", className: "sig-status--invalid" },
};

export function SignatureVerifier({
  decoded,
  secret,
  onSecretChange,
  status,
  onVerify,
}: SignatureVerifierProps) {
  const alg = decoded.header.alg;
  const isHmac = alg.startsWith("HS");
  const config = STATUS_CONFIG[status];

  return (
    <div className="sig-verifier">
      <div className="sig-verifier-header">
        <div className="sig-verifier-title">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M9 2l1.5 3.5L14 7l-2.5 2.5L12 14l-3-2-3 2 .5-4.5L4 7l3.5-1.5z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span>Verify Signature</span>
        </div>
        <div className="sig-alg-badge">{alg}</div>
      </div>

      <div className="sig-verifier-body">
        <label className="sig-verifier-label" htmlFor="sig-secret">
          {isHmac ? "Secret key" : "Public key (PEM or JWK)"}
        </label>
        <textarea
          id="sig-secret"
          className="sig-verifier-input"
          value={secret}
          onChange={(e) => onSecretChange(e.target.value)}
          placeholder={
            isHmac
              ? "Enter your HMAC secret..."
              : "-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
          }
          spellCheck={false}
          rows={isHmac ? 2 : 4}
        />

        <div className="sig-verifier-actions">
          <button
            className="sig-verifier-btn"
            onClick={onVerify}
            disabled={!secret.trim() || status === "checking"}
          >
            {status === "checking" ? (
              <span className="sig-verifier-spinner" />
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 2a6 6 0 100 12A6 6 0 008 2z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M5.5 8l2 2 3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            Verify
          </button>

          {status !== "unverified" && (
            <span className={`sig-status ${config.className}`}>
              {config.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
