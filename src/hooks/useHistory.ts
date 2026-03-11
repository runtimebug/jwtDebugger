import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { generateLabel } from "../utils/jwt";
import type { HistoryEntry, JWTHeader, JWTPayload } from "../types/jwt";

const HISTORY_KEY = "jwt-debugger-history";
const MAX_HISTORY = 50;

/**
 * Manages a persisted list of previously decoded JWTs.
 */
export function useHistory() {
  const [entries, setEntries] = useLocalStorage<HistoryEntry[]>(HISTORY_KEY, []);

  const addEntry = useCallback(
    (token: string, header: JWTHeader, payload: JWTPayload) => {
      setEntries((prev) => {
        // Don't add duplicates
        if (prev.some((e) => e.token === token)) return prev;

        const entry: HistoryEntry = {
          id: crypto.randomUUID(),
          token,
          label: generateLabel(payload),
          decodedHeader: header,
          decodedPayload: payload,
          createdAt: Date.now(),
        };

        return [entry, ...prev].slice(0, MAX_HISTORY);
      });
    },
    [setEntries]
  );

  const removeEntry = useCallback(
    (id: string) => {
      setEntries((prev) => prev.filter((e) => e.id !== id));
    },
    [setEntries]
  );

  const clearHistory = useCallback(() => {
    setEntries([]);
  }, [setEntries]);

  return { entries, addEntry, removeEntry, clearHistory };
}
