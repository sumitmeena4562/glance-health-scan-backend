/**
 * ========================================================================
 * GLANCEHEALTH FROZEN COMMON DATA CONTRACT — BACKEND SCHEMA & TYPES
 * ========================================================================
 * Synchronized with mobile/src/emotion/types.ts & ai-engine.
 */

export type EmotionLabel =
  | 'happy'
  | 'sad'
  | 'angry'
  | 'fear'
  | 'surprise'
  | 'disgust'
  | 'neutral'
  | 'uncertain';

export type QualityReason =
  | 'NO_FACE'
  | 'MULTIPLE_FACES'
  | 'LOW_LIGHT'
  | 'BLUR_TOO_HIGH'
  | 'FACE_TOO_SMALL'
  | 'POSE_TOO_EXTREME'
  | 'OCCLUDED'
  | 'INVALID_CROP'
  | 'LOW_CONFIDENCE'
  | 'TEMPORAL_UNSTABLE'
  | 'MODEL_LOAD_FAILED'
  | 'MODEL_INFERENCE_FAILED'
  | 'INVALID_MODEL_OUTPUT'
  | 'RUNTIME_UNAVAILABLE';

export type EmotionSource = 'primary' | 'fallback' | 'none';

export interface EmotionResult {
  expression: EmotionLabel;
  confidence: number;
  stability: number;
  quality: number;
  source: EmotionSource;
  reason?: QualityReason | string;
  modelVersion: string;
  timestamp: number;
  probabilities?: Record<string, number>;
}
