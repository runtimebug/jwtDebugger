import { useState, useCallback } from "react";
import * as jose from "jose";

interface UseJWTEncoderReturn {
  headerJson: string;
  setHeaderJson: (v: string) => void;
  payloadJson: string;
  setPayloadJson: (v: string) => void;
  secret: string;
  setSecret: (v: string) => void;
  algorithm: string;
  setAlgorithm: (v: string) => void;
  encodedToken: string;
  error: string;
  isEncoding: boolean;
  encode: () => void;
}

const DEFAULT_HEADER = JSON.stringify({ alg: "HS256", typ: "JWT" }, null, 2);
const DEFAULT_PAYLOAD = JSON.stringify(
  {
    sub: "1234567890",
    name: "John Doe",
    iat: Math.floor(Date.now() / 1000),
  },
  null,
  2
);

export const SUPPORTED_ALGORITHMS = [
  "HS256",
  "HS384",
  "HS512",
] as const;

export function useJWTEncoder(): UseJWTEncoderReturn {
  const [headerJson, setHeaderJson] = useState(DEFAULT_HEADER);
  const [payloadJson, setPayloadJson] = useState(DEFAULT_PAYLOAD);
  const [secret, setSecret] = useState("");
  const [algorithm, setAlgorithm] = useState("HS256");
  const [encodedToken, setEncodedToken] = useState("");
  const [error, setError] = useState("");
  const [isEncoding, setIsEncoding] = useState(false);

  const encode = useCallback(async () => {
    setError("");
    setIsEncoding(true);

    try {
      // Validate JSON
      let payload: Record<string, unknown>;
      try {
        payload = JSON.parse(payloadJson);
      } catch {
        throw new Error("Invalid payload JSON");
      }

      try {
        JSON.parse(headerJson);
      } catch {
        throw new Error("Invalid header JSON");
      }

      if (!secret.trim()) {
        throw new Error("Secret key is required");
      }

      // Encode using jose
      const encoder = new TextEncoder();
      const keyData = encoder.encode(secret);
      const secretKey = await crypto.subtle.importKey(
        "raw",
        keyData,
        { name: "HMAC", hash: `SHA-${algorithm.slice(2)}` },
        false,
        ["sign"]
      );

      const jwt = await new jose.SignJWT(payload)
        .setProtectedHeader({ alg: algorithm, typ: "JWT" })
        .sign(secretKey);

      setEncodedToken(jwt);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Encoding failed");
      setEncodedToken("");
    } finally {
      setIsEncoding(false);
    }
  }, [headerJson, payloadJson, secret, algorithm]);

  return {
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
  };
}
