"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface GeminiSecondOpinion {
  finding: string;
  summary: string;
  assessment?: string;
}

export interface WeatherContextResult {
  status: "neutral" | "supporting" | "insufficient";
  summary: string;
  temperature?: string;
  humidity?: string;
  rainfall?: string;
}

export interface LocalDiagnosisResult {
  plant?: string;
  leafPart?: string;
  finding: string;
  confidence: number;
  inferenceTimeMs?: number;
  summary?: string;
  visualSigns?: string[];
  whyThisResult?: string;
  secondOpinion?: GeminiSecondOpinion;
  weather?: WeatherContextResult;
}

interface DiagnosisFlowContextValue {
  selectedFile: File | null;
  previewUrl: string | null;
  diagnosisResult: LocalDiagnosisResult | null;
  setSelectedFile: (file: File | null) => void;
  setDiagnosisResult: (result: LocalDiagnosisResult | null) => void;
  clearDiagnosisFlow: () => void;
}

const DiagnosisFlowContext = createContext<
  DiagnosisFlowContextValue | undefined
>(undefined);

export function DiagnosisFlowProvider({ children }: { children: ReactNode }) {
  const [selectedFile, setSelectedFileState] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [diagnosisResult, setDiagnosisResultState] =
    useState<LocalDiagnosisResult | null>(null);

  function setSelectedFile(file: File | null) {
    setSelectedFileState(file);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  }

  function setDiagnosisResult(result: LocalDiagnosisResult | null) {
    setDiagnosisResultState(result);
  }

  function clearDiagnosisFlow() {
    setSelectedFile(null);
    setDiagnosisResult(null);
  }

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <DiagnosisFlowContext.Provider
      value={{
        selectedFile,
        previewUrl,
        diagnosisResult,
        setSelectedFile,
        setDiagnosisResult,
        clearDiagnosisFlow,
      }}
    >
      {children}
    </DiagnosisFlowContext.Provider>
  );
}

export function useDiagnosisFlow() {
  const context = useContext(DiagnosisFlowContext);

  if (!context) {
    throw new Error(
      "useDiagnosisFlow must be used inside DiagnosisFlowProvider",
    );
  }

  return context;
}
