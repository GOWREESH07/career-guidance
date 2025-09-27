import { Processor, WorkerHost } from '@nestjs/bullmq';

@Processor('reminders')
export class RemindersProcessor extends WorkerHost {
  // job data: { userId, milestoneId, dueDate }
  async process(job: any) {
    // placeholder: send email/notification
    console.log('Reminder job:', job.data);
    return true;
  }
}
