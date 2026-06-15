import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PrismaService } from '../../../prisma/prisma.service';
import { FeedbackSubmittedEvent } from '../events/feedback-submitted.event';
import { FeedbackCategory } from '../../../common/enums/feedback-category.enum';

const CATEGORIES = Object.values(FeedbackCategory);

@Injectable()
export class ClassificationListener {
  private readonly logger = new Logger(ClassificationListener.name);

  constructor(private readonly prisma: PrismaService) {}

  @OnEvent('feedback.submitted')
  async handleFeedbackSubmitted(event: FeedbackSubmittedEvent) {
    // Simulate async classification delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const confidence = parseFloat((0.6 + Math.random() * 0.39).toFixed(2));

    await this.prisma.feedbackClassification.create({
      data: {
        feedbackId: event.feedbackId,
        category,
        confidence,
      },
    });

    this.logger.log(
      `Classified feedback ${event.feedbackId}: ${category} (${confidence})`,
    );
  }
}
