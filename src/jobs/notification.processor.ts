export class NotificationProcessor {
  public async sendNotificationJob(jobData: { userId: string; title: string; body: string }) {
    console.log(`[JobProcessor] Sending notification to user ${jobData.userId}: ${jobData.title}`);
    return { status: 'sent' };
  }
}

export const notificationProcessor = new NotificationProcessor();
