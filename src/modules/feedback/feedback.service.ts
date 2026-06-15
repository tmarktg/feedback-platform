import { Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';
import { SubmitFeedbackInput } from './dto/submit-feedback.input';
import { FeedbacksFilterInput } from './dto/feedbacks-filter.input';
import { FeedbackSubmittedEvent } from './events/feedback-submitted.event';

@Injectable()
export class FeedbackService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findOne(id: string) {
    const feedback = await this.prisma.feedback.findUnique({
      where: { id },
      include: {
        submittedBy: true,
        features: { include: { feature: true } },
        comments: { include: { author: true } },
        classification: true,
      },
    });
    if (!feedback) throw new NotFoundException(`Feedback ${id} not found`);
    return this.mapFeedback(feedback);
  }

  async findAll(filter: FeedbacksFilterInput = {}) {
    const where: any = {};

    if (filter.teamId) where.assignedTeamId = filter.teamId;
    if (filter.flagged !== undefined) where.flagged = filter.flagged;
    if (filter.priority) where.priority = filter.priority;
    if (filter.category) where.classification = { category: filter.category };

    const feedbacks = await this.prisma.feedback.findMany({
      where,
      include: {
        submittedBy: true,
        features: { include: { feature: true } },
        comments: { include: { author: true } },
        classification: true,
      },
    });

    return feedbacks.map(this.mapFeedback);
  }

  async submit(input: SubmitFeedbackInput) {
    const feedback = await this.prisma.feedback.create({
      data: {
        content: input.content,
        submittedById: input.submittedBy,
        priority: input.priority,
        features: {
          create: input.featureIds.map((featureId) => ({ featureId })),
        },
      },
      include: {
        submittedBy: true,
        features: { include: { feature: true } },
        comments: { include: { author: true } },
        classification: true,
      },
    });

    this.eventEmitter.emit(
      'feedback.submitted',
      new FeedbackSubmittedEvent(feedback.id, feedback.content),
    );

    return this.mapFeedback(feedback);
  }

  private mapFeedback(f: any) {
    return {
      ...f,
      features: f.features.map((ff: any) => ff.feature),
    };
  }
}
