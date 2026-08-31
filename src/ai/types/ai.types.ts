export interface AIFrameData {
  frameBase64?: string;
  timestampMs: number;
}

export interface AIVitalsRequest {
  scanId: string;
  frames: AIFrameData[];
  durationSeconds: number;
}

export interface AIVitalsResponse {
  heartRate: number;
  respirationRate: number;
  hrvSdnn: number;
  spo2Estimate: number;
  confidenceScore: number;
  signalQuality: string;
}

export interface AIExpressionResponse {
  primaryEmotion: string;
  stressScore: number;
  valence: number;
  arousal: number;
}
