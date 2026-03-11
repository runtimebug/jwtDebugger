import { useState, useCallback, useEffect } from "react";
import { decodeJWT } from "../utils/jwt";
import type { DecodedJWT, JWTParseError, SignatureStatus } from "../types/jwt";
import * as jose from "jose";

interface UseJWTReturn {
  token: string;
  setToken: (token: string) => void;
  decoded: DecodedJWT | null;
  errors: JWTParseError[];
  signatureStatus: SignatureStatus;
  secret: string;
  setSecret: (secret: string) => void;
  verifySignature: () => void;
}

/**
 * Core hook that manages the JWT input, decoding, and signature verification.
 */
export function useJWT(initialToken = ""): UseJWTReturn {
  const [token, setTokenRaw] = useState(initialToken);
  const [decoded, setDecoded] = useState<DecodedJWT | null>(null);
  const [errors, setErrors] = useState<JWTParseError[]>([]);
  const [signatureStatus, setSignatureStatus] = useState<SignatureStatus>("unverified");
  const [secret, setSecret] = useState("");

  const setToken = useCallback((newToken: string) => {
    setTokenRaw(newToken);
    setSignatureStatus("unverified");
  }, []);

  // Decode whenever token changes
  useEffect(() => {
    if (!token.trim()) {
      setDecoded(null);
      setErrors([]);
      return;
    }

    const result = decodeJWT(token);
    if (result.ok) {
      setDecoded(result.data);
      setErrors([]);
    } else {
      setDecoded(null);
      setErrors(result.errors);
    }
  }, [token]);

  const verifySignature = useCallback(async () => {
    if (!token.trim() || !secret.trim() || !decoded) return;

    setSignatureStatus("checking");

    try {
      const alg = decoded.header.alg;

      if (alg.startsWith("HS")) {
        // HMAC — secret is a shared key
        const encoder = new TextEncoder();
        const keyData = encoder.encode(secret);
        const secretKey = await crypto.subtle.importKey(
          "raw",
          keyData,
          { name: "HMAC", hash: `SHA-${alg.slice(2)}` },
          false,
          ["verify"]
        );
        await jose.jwtVerify(token, secretKey);
        setSignatureStatus("valid");
      } else if (alg.startsWith("RS") || alg.startsWith("PS") || alg.startsWith("ES")) {
        // Asymmetric — secret is a PEM public key or JWK
        let key: CryptoKey | Uint8Array;
        const trimmedSecret = secret.trim();

        if (trimmedSecret.startsWith("{")) {
          // JWK format
          const jwk = JSON.parse(trimmedSecret);
          key = await jose.importJWK(jwk, alg);
        } else {
          // PEM format
          key = await jose.importSPKI(trimmedSecret, alg);
        }

        await jose.jwtVerify(token, key);
        setSignatureStatus("valid");
      } else {
        setSignatureStatus("invalid");
      }
    } catch {
      setSignatureStatus("invalid");
    }
  }, [token, secret, decoded]);

  return {
    token,
    setToken,
    decoded,
    errors,
    signatureStatus,
    secret,
    setSecret,
    verifySignature,
  };
}
