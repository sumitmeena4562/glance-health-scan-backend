export class ScanProcessor {
  public async processScanJob(jobData: { scanId: string; userId: string; frames: string[] }) {
    console.log(`[JobProcessor] Processing scan job ${jobData.scanId} for user ${jobData.userId}`);
    // Simulate background worker processing
    return { status: 'completed', processedFrames: jobData.frames.length };
  }
}

export const scanProcessor = new ScanProcessor();
