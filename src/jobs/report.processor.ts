export class ReportProcessor {
  public async generatePdfJob(jobData: { reportId: string; userId: string }) {
    console.log(`[JobProcessor] Compiling PDF report ${jobData.reportId}`);
    return { status: 'completed', pdfPath: `/uploads/reports/${jobData.reportId}.pdf` };
  }
}

export const reportProcessor = new ReportProcessor();
