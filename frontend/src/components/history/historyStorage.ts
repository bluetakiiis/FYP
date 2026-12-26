import type { LocalDiagnosisResult } from "@/context/DiagnosisFlowContext";

export interface DiagnosisHistoryItem extends LocalDiagnosisResult {
  id: string;
  plant: string;
  leafPart: string;
  diagnosedAt: string;
}

function getStorageKey(email: string) {
  return `leafline-history-${email.toLowerCase()}`;
}

export function getDiagnosisHistory(email: string): DiagnosisHistoryItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(getStorageKey(email));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveDiagnosisHistory(
  email: string,
  result: LocalDiagnosisResult,
): void {
  if (typeof window === "undefined") return;

  const history = getDiagnosisHistory(email);

  const item: DiagnosisHistoryItem = {
    ...result,
    id: crypto.randomUUID(),
    plant: result.plant ?? "Unknown plant",
    leafPart: result.leafPart ?? "Leaf",
    diagnosedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    getStorageKey(email),
    JSON.stringify([item, ...history]),
  );
}

export function deleteDiagnosisHistory(email: string, id: string): void {
  if (typeof window === "undefined") return;

  const history = getDiagnosisHistory(email);
  const updatedHistory = history.filter((item) => item.id !== id);

  localStorage.setItem(getStorageKey(email), JSON.stringify(updatedHistory));
}
