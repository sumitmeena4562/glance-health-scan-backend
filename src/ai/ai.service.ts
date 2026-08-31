import { aiClient } from './ai.client';
import { AIVitalsRequest, AIVitalsResponse, AIExpressionResponse } from './types/ai.types';

export class AIService {
  public async processScanVitals(req: AIVitalsRequest): Promise<AIVitalsResponse> {
    return await aiClient.analyzeVitals(req);
  }

  public async processFacialExpression(frames: string[]): Promise<AIExpressionResponse> {
    return await aiClient.analyzeExpression(frames);
  }
}

export const aiService = new AIService();
