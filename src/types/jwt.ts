export interface JWTHeader {
  alg: string;
  typ?: string;
  kid?: string;
  [key: string]: unknown;
}

export interface JWTPayload {
  iss?: string;
  sub?: string;
  aud?: string | string[];
  exp?: number;
  nbf?: number;
  iat?: number;
  jti?: string;
  [key: string]: unknown;
}

export interface DecodedJWT {
  header: JWTHeader;
  payload: JWTPayload;
  signature: string;
  isValid: boolean;
}

export interface JWTParseError {
  part: "header" | "payload" | "signature" | "structure";
  message: string;
}

export type SignatureStatus = "unverified" | "valid" | "invalid" | "checking";

export interface HistoryEntry {
  id: string;
  token: string;
  label: string;
  decodedHeader: JWTHeader;
  decodedPayload: JWTPayload;
  createdAt: number;
}
