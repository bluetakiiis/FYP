"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";
import { useDiagnosisFlow } from "@/context/DiagnosisFlowContext";
import { useUserProfile } from "@/context/UserProfileContext";
import { saveDiagnosisHistory } from "@/components/history/historyStorage";
import { Button } from "@/components/ui/Button";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { DiagnosisProcessing } from "./DiagnosisProcessing";
import { diagnoseLeaf, type DiagnosisStage } from "./diagnosisService";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = new Set([
  "jpg",
  "jpeg",
  "png",
  "webp",
  "heic",
  "heif",
]);

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

const photoTips = [
  {
    title: "Diffuse natural light",
    description:
      "Shade or overcast is best. Direct sun creates glare that hides lesion detail.",
    icon: "sun",
  },
  {
    title: "Frame the affected area",
    description:
      "Fill the frame with the affected leaf area. More detail gives the model useful information.",
    icon: "focus",
  },
  {
    title: "Plain background",
    description:
      "A white or neutral surface behind the leaf reduces visual noise.",
    icon: "frame",
  },
  {
    title: "Show symptoms and healthy tissue",
    description:
      "Include the affected area and some healthy leaf tissue in the same photo for comparison.",
    icon: "leaf",
  },
] as const;

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function PhotoTipIcon({ name }: { name: (typeof photoTips)[number]["icon"] }) {
  const common = {
    className: "size-5",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  return (
    <svg {...common}>
      {name === "sun" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </>
      )}

      {name === "focus" && (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 5 5M11 8v6m-3-3h6" />
        </>
      )}

      {name === "frame" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <path d="M8 8h8v8H8z" />
        </>
      )}

      {name === "leaf" && (
        <>
          <path d="M20.5 3.5C12 3.5 5 6.5 5 13a5.5 5.5 0 0 0 5.5 5.5c6.5 0 9.5-7 10-15Z" />
          <path d="M3.5 21c2.5-5 6.5-8.5 12-11" />
        </>
      )}
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M20 16.5v2A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-2" />
    </svg>
  );
}

export function DiagnosisUploadPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const { selectedFile, previewUrl, setSelectedFile, setDiagnosisResult } =
    useDiagnosisFlow();

  const { profile } = useUserProfile();

  const [isDragging, setIsDragging] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [diagnosisError, setDiagnosisError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stage, setStage] = useState<DiagnosisStage>("uploading");

  const chooseFile = () => inputRef.current?.click();

  const handleFile = (file: File | undefined) => {
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

    const isSupported =
      ALLOWED_EXTENSIONS.has(extension) &&
      (!file.type || ALLOWED_MIME_TYPES.has(file.type.toLowerCase()));

    if (!isSupported) {
      setFileError(
        "That file format is not supported. Choose a JPEG, PNG, WebP or HEIC image.",
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setFileError("This photo is larger than 10 MB. Choose a smaller image.");
      return;
    }

    if (file.size === 0) {
      setFileError("This file is empty. Choose another image.");
      return;
    }

    setSelectedFile(file);
    setDiagnosisResult(null);
    setFileError(null);
    setDiagnosisError(null);
    setPreviewFailed(false);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  const handleDropZoneKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseFile();
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setDiagnosisResult(null);
    setFileError(null);
    setDiagnosisError(null);
    setPreviewFailed(false);
  };

  const handleContinue = async () => {
    if (!selectedFile || isProcessing) return;

    setIsProcessing(true);
    setDiagnosisError(null);
    setStage("uploading");

    try {
      const result = await diagnoseLeaf(selectedFile, setStage);

      setDiagnosisResult(result);

      if (profile?.email) {
        saveDiagnosisHistory(profile.email, result);
      }

      router.push("/results");
    } catch (error) {
      setDiagnosisError(
        error instanceof Error
          ? error.message
          : "LeafLine could not complete the diagnosis. Please try again.",
      );

      setIsProcessing(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-12 sm:px-8">
        {isProcessing ? (
          <DiagnosisProcessing
            stage={stage}
            fileName={selectedFile?.name ?? "Selected photo"}
          />
        ) : (
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 pt-5 sm:pt-8">
            <header className="flex w-full flex-col items-center gap-3 text-center">
              <p className="text-[11px] font-bold tracking-[1.6px] text-muted">
                DIAGNOSE
              </p>

              <h1 className="text-[clamp(1.8rem,4.7vw,3rem)] font-semibold leading-tight tracking-[-0.04em] text-text">
                Choose a clear leaf image.
              </h1>

              <p className="max-w-xl text-sm leading-6 text-muted">
                Select one clear leaf photo to get a diagnosis. Include affected
                and healthy tissue if possible.
              </p>
            </header>

            <section
              className="w-full overflow-hidden rounded-28 border border-border bg-surface shadow-result"
              aria-labelledby="photo-tips-title"
            >
              <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
                <span className="flex size-6 items-center justify-center rounded-lg bg-primary-light text-primary-mid">
                  <svg
                    aria-hidden="true"
                    className="size-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 11v5m0-8h.01" />
                  </svg>
                </span>

                <h2
                  id="photo-tips-title"
                  className="text-[11px] font-bold tracking-[1.1px] text-text-soft"
                >
                  PHOTO TIPS FOR BETTER ACCURACY
                </h2>
              </div>

              <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
                {photoTips.map((tip) => (
                  <article
                    key={tip.title}
                    className="flex min-w-0 flex-col gap-2.5 p-3.5 sm:p-4"
                  >
                    <span className="flex size-8 items-center justify-center rounded-xl bg-primary-light text-primary-mid">
                      <PhotoTipIcon name={tip.icon} />
                    </span>

                    <h3 className="text-xs font-semibold leading-5 text-text">
                      {tip.title}
                    </h3>

                    <p className="text-[11px] leading-[1.55] text-muted">
                      {tip.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="w-full" aria-label="Photo input and notes">
              <input
                ref={inputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/jpeg,image/png,image/webp,image/heic,image/heif"
                className="sr-only"
                onChange={handleInputChange}
                tabIndex={-1}
              />

              <div
                onDragEnter={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null,
                    )
                  ) {
                    setIsDragging(false);
                  }
                }}
                onDrop={handleDrop}
                className={`w-full rounded-16 border-2 border-dashed transition-colors ${
                  isDragging
                    ? "border-primary bg-primary-light/70"
                    : selectedFile
                      ? "border-primary/60 bg-surface"
                      : "border-border bg-neutral-soft/40"
                }`}
              >
                {selectedFile ? (
                  <div className="flex flex-col items-center gap-4 p-4 sm:flex-row sm:p-5">
                    <div className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-neutral-soft sm:size-28">
                      {previewUrl && !previewFailed ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={previewUrl}
                          alt={`Preview of ${selectedFile.name}`}
                          className="h-full w-full object-cover"
                          onError={() => setPreviewFailed(true)}
                        />
                      ) : (
                        <span className="flex flex-col items-center gap-2 text-muted">
                          <UploadIcon />
                          <span className="text-[10px] font-semibold">
                            Preview unavailable
                          </span>
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 text-center sm:text-left">
                      <div className="flex items-center justify-center gap-2 text-success sm:justify-start">
                        <svg
                          aria-hidden="true"
                          className="size-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m5 12 4 4L19 6" />
                        </svg>

                        <span className="text-xs font-semibold">
                          Ready to analyse
                        </span>
                      </div>

                      <p className="mt-2 break-all text-sm font-semibold text-text">
                        {selectedFile.name}
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        {formatFileSize(selectedFile.size)}
                      </p>

                      <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                        <button
                          type="button"
                          onClick={chooseFile}
                          className="rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text-soft transition hover:border-primary hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          Replace photo
                        </button>

                        <button
                          type="button"
                          onClick={handleRemove}
                          className="rounded-full px-3.5 py-2 text-xs font-semibold text-error transition hover:bg-error-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={chooseFile}
                    onKeyDown={handleDropZoneKeyDown}
                    className="flex min-h-46.5 cursor-pointer flex-col items-center justify-center px-4 py-6 text-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <span className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-primary-light text-primary-dark">
                      <UploadIcon />
                    </span>

                    <p className="text-sm font-semibold text-text">
                      {isDragging
                        ? "Drop your photo here"
                        : "Drop your plant photo here"}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      or click to browse from your device
                    </p>

                    <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {["JPEG", "PNG", "WebP", "HEIC", "max 10 MB"].map(
                        (label) => (
                          <span
                            key={label}
                            className="rounded border border-border bg-surface px-1.5 py-1 text-[10px] font-medium text-muted"
                          >
                            {label}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                )}
              </div>

              {fileError && (
                <p
                  role="alert"
                  className="mt-3 rounded-xl border border-error/25 bg-error-subtle px-4 py-3 text-xs leading-5 text-error"
                >
                  {fileError}
                </p>
              )}

              <p className="mt-3 text-center text-[11px] leading-4.25 text-muted">
                Diagnostic accuracy depends on image quality and is lower in
                real-world conditions than controlled benchmarks.
              </p>

              <div className="mt-3 flex min-h-11 items-center justify-center rounded-xl border border-border bg-surface/65 px-4 py-3">
                <p className="text-center text-xs leading-4 text-muted">
                  For the clearest results, choose a well-lit photo with one
                  leaf in focus.
                </p>
              </div>

              {diagnosisError && (
                <div
                  role="alert"
                  className="mt-4 rounded-16 border border-warning/30 bg-warning-subtle p-4"
                >
                  <p className="text-sm font-semibold text-warning">
                    Diagnosis unavailable
                  </p>

                  <p className="mt-1 text-xs leading-5 text-text-soft">
                    {diagnosisError}
                  </p>

                  <p className="mt-2 text-xs text-muted">
                    Your selected photo has been kept. You can replace it or try
                    again when the service is connected.
                  </p>
                </div>
              )}

              <Button
                className="mt-5 w-full"
                size="lg"
                disabled={!selectedFile || isProcessing}
                loading={isProcessing}
                rightIcon={
                  <svg
                    aria-hidden="true"
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                }
                onClick={handleContinue}
              >
                Continue to diagnosis
              </Button>
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
