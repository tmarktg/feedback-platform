import { Module } from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { FeedbackResolver } from './feedback.resolver';
import { ClassificationListener } from './listeners/classification.listener';

@Module({
  providers: [FeedbackService, FeedbackResolver, ClassificationListener],
})
export class FeedbackModule {}
