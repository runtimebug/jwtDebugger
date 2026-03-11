import { CLAIM_DESCRIPTIONS } from "../../utils/jwt";
import { formatTimestamp, relativeTime, isExpired } from "../../utils/time";
import "./ClaimBadge.css";

interface ClaimBadgeProps {
  name: string;
  value: unknown;
}

const TIME_CLAIMS = new Set(["exp", "nbf", "iat", "auth_time"]);

export function ClaimBadge({ name, value }: ClaimBadgeProps) {
  const description = CLAIM_DESCRIPTIONS[name];
  const isTimeClaim = TIME_CLAIMS.has(name) && typeof value === "number";
  const expired = name === "exp" && typeof value === "number" && isExpired(value);

  const renderValue = () => {
    if (isTimeClaim) {
      const ts = value as number;
      return (
        <div className="claim-time">
          <span className="claim-time-absolute">{formatTimestamp(ts)}</span>
          <span className={`claim-time-relative ${expired ? "claim-time-expired" : ""}`}>
            {expired && name === "exp" ? "Expired " : ""}
            {relativeTime(ts)}
          </span>
        </div>
      );
    }

    if (typeof value === "string") {
      return <span className="claim-value-string">{value}</span>;
    }

    if (Array.isArray(value)) {
      return (
        <div className="claim-value-array">
          {value.map((item, i) => (
            <span key={i} className="claim-value-array-item">
              {typeof item === "string" ? item : JSON.stringify(item)}
            </span>
          ))}
        </div>
      );
    }

    if (typeof value === "boolean") {
      return <span className={`claim-value-bool ${value ? "claim-value-true" : "claim-value-false"}`}>
        {String(value)}
      </span>;
    }

    if (typeof value === "number") {
      return <span className="claim-value-number">{value}</span>;
    }

    return (
      <pre className="claim-value-object">{JSON.stringify(value, null, 2)}</pre>
    );
  };

  return (
    <div className={`claim-badge ${expired ? "claim-badge--expired" : ""}`}>
      <div className="claim-badge-header">
        <span className="claim-badge-name">{name}</span>
        {description && <span className="claim-badge-desc">{description}</span>}
      </div>
      <div className="claim-badge-value">{renderValue()}</div>
    </div>
  );
}
