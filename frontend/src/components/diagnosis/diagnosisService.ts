import type { LocalDiagnosisResult } from "@/context/DiagnosisFlowContext";

export type DiagnosisStage = "uploading" | "analysing" | "preparing";

export type DiagnosisStageChange = (stage: DiagnosisStage) => void;

export async function diagnoseLeaf(
  file: File,
  onStageChange: DiagnosisStageChange,
): Promise<LocalDiagnosisResult> {
  void file;
  void onStageChange;

  throw new Error("Local diagnosis is not connected yet.");
}
