import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { ResultPagination } from "./ResultPagination";

interface SecondOpinionDetails {
  finding: string;
  summary: string;
  assessment?: string;
}

interface WeatherDetails {
  status: "neutral" | "supporting" | "insufficient";
  summary: string;
  temperature?: string;
  humidity?: string;
  rainfall?: string;
}

export interface DiagnosisDetails {
  plant: string;
  finding: string;
  confidence: number;
  diagnosedAt?: string;
  summary: string;
  visualSigns?: string[];
  secondOpinion?: SecondOpinionDetails;
  weather?: WeatherDetails;
}

export interface DiagnosisDetailsModalProps {
  open: boolean;
  diagnosis: DiagnosisDetails;
  onClose: () => void;
  currentResult?: number;
  totalResults?: number;
  onResultChange?: (index: number) => void;
}

const weatherVariants = {
  neutral: "weather-neutral",
  supporting: "weather-supporting",
  insufficient: "weather-insufficient",
} as const;

export function DiagnosisDetailsModal({
  open,
  diagnosis,
  onClose,
  currentResult = 0,
  totalResults = 1,
  onResultChange,
}: DiagnosisDetailsModalProps) {
  let confidence = diagnosis.confidence;
  if (confidence < 0) confidence = 0;
  if (confidence > 100) confidence = 100;

  return (
    <Modal
      open={open}
      title={`${diagnosis.plant} diagnosis`}
      description={diagnosis.diagnosedAt}
      onClose={onClose}
      width="lg"
    >
      <div className="grid gap-4">
        <Card
          variant="local"
          title={diagnosis.finding}
          description={diagnosis.summary}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted">Local diagnosis</p>
            <Badge variant="confidence">{confidence}% confidence</Badge>
          </div>
          <div
            role="meter"
            aria-label="Diagnosis confidence"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={confidence}
            className="mt-3 h-2 overflow-hidden rounded-full bg-primary-light"
          >
            <div
              className="h-full rounded-full bg-primary transition-[width]"
              style={{ width: `${confidence}%` }}
            />
          </div>
          {diagnosis.visualSigns && diagnosis.visualSigns.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {diagnosis.visualSigns.map((sign) => (
                <Badge key={sign} variant="neutral">
                  {sign}
                </Badge>
              ))}
            </div>
          )}
        </Card>

        {diagnosis.secondOpinion && (
          <Card
            variant="gemini"
            title={diagnosis.secondOpinion.finding}
            description={diagnosis.secondOpinion.summary}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-muted">Second opinion</p>
              <Badge variant="optional">Optional</Badge>
            </div>
            {diagnosis.secondOpinion.assessment && (
              <p className="mt-3 text-sm text-muted">
                {diagnosis.secondOpinion.assessment}
              </p>
            )}
          </Card>
        )}

        {diagnosis.weather && (
          <Card
            variant="weather"
            title="Weather context"
            description={diagnosis.weather.summary}
          >
            <Badge variant={weatherVariants[diagnosis.weather.status]}>
              {diagnosis.weather.status}
            </Badge>
            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {diagnosis.weather.temperature && (
                <div className="rounded-16 bg-weather-tile p-3">
                  <dt className="text-xs text-weather-muted">Temperature</dt>
                  <dd className="mt-1 font-medium text-weather">{diagnosis.weather.temperature}</dd>
                </div>
              )}
              {diagnosis.weather.humidity && (
                <div className="rounded-16 bg-weather-tile p-3">
                  <dt className="text-xs text-weather-muted">Humidity</dt>
                  <dd className="mt-1 font-medium text-weather">{diagnosis.weather.humidity}</dd>
                </div>
              )}
              {diagnosis.weather.rainfall && (
                <div className="rounded-16 bg-weather-tile p-3">
                  <dt className="text-xs text-weather-muted">Rainfall</dt>
                  <dd className="mt-1 font-medium text-weather">{diagnosis.weather.rainfall}</dd>
                </div>
              )}
            </dl>
          </Card>
        )}

        {onResultChange && totalResults > 1 && (
          <ResultPagination
            currentIndex={currentResult}
            total={totalResults}
            onChange={onResultChange}
          />
        )}
      </div>
    </Modal>
  );
}
