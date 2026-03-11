import { base64UrlDecode } from "./base64";
import type { DecodedJWT, JWTHeader, JWTPayload, JWTParseError } from "../types/jwt";

const JWT_REGEX = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/;

/**
 * Validates that a string looks like a JWT structurally.
 */
export function isJWTFormat(token: string): boolean {
  return JWT_REGEX.test(token.trim());
}

/**
 * Splits a JWT into its three parts.
 */
export function splitToken(token: string): [string, string, string] | null {
  const parts = token.trim().split(".");
  if (parts.length !== 3) return null;
  return parts as [string, string, string];
}

/**
 * Attempts to decode a JWT string into its constituent parts.
 * Returns either the decoded JWT or an array of errors.
 */
export function decodeJWT(
  token: string
): { ok: true; data: DecodedJWT } | { ok: false; errors: JWTParseError[] } {
  const errors: JWTParseError[] = [];
  const trimmed = token.trim();

  if (!trimmed) {
    return { ok: false, errors: [{ part: "structure", message: "Token is empty" }] };
  }

  const parts = splitToken(trimmed);
  if (!parts) {
    return {
      ok: false,
      errors: [{ part: "structure", message: "JWT must have exactly 3 parts separated by dots" }],
    };
  }

  const [headerB64, payloadB64, signatureB64] = parts;

  let header: JWTHeader = { alg: "unknown" };
  let payload: JWTPayload = {};

  // Decode header
  try {
    const headerJson = base64UrlDecode(headerB64);
    header = JSON.parse(headerJson) as JWTHeader;
  } catch {
    errors.push({ part: "header", message: "Failed to decode header — invalid Base64URL or JSON" });
  }

  // Decode payload
  try {
    const payloadJson = base64UrlDecode(payloadB64);
    payload = JSON.parse(payloadJson) as JWTPayload;
  } catch {
    errors.push({
      part: "payload",
      message: "Failed to decode payload — invalid Base64URL or JSON",
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      header,
      payload,
      signature: signatureB64,
      isValid: true,
    },
  };
}

/**
 * Generates a label for a JWT based on its claims.
 */
export function generateLabel(payload: JWTPayload): string {
  if (payload.sub && payload.iss) return `${payload.iss} · ${payload.sub}`;
  if (payload.sub) return `sub: ${payload.sub}`;
  if (payload.iss) return `iss: ${payload.iss}`;
  if (payload.aud) {
    const aud = Array.isArray(payload.aud) ? payload.aud[0] : payload.aud;
    return `aud: ${aud}`;
  }
  return "Untitled token";
}

/**
 * Known claim descriptions for standard JWT claims.
 */
export const CLAIM_DESCRIPTIONS: Record<string, string> = {
  iss: "Issuer",
  sub: "Subject",
  aud: "Audience",
  exp: "Expiration Time",
  nbf: "Not Before",
  iat: "Issued At",
  jti: "JWT ID",
  name: "Full Name",
  email: "Email Address",
  role: "Role",
  roles: "Roles",
  scope: "Scope",
  azp: "Authorized Party",
  nonce: "Nonce",
  at_hash: "Access Token Hash",
  c_hash: "Code Hash",
  auth_time: "Authentication Time",
  acr: "Authentication Context Class Reference",
  amr: "Authentication Methods References",
  typ: "Token Type",
  sid: "Session ID",
};
