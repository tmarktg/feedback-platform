import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { FeedbackService } from './feedback.service';
import { Feedback } from './models/feedback.model';
import { Priority } from '../../common/enums/priority.enum';
import { FeedbackCategory } from '../../common/enums/feedback-category.enum';

@Resolver(() => Feedback)
export class FeedbackResolver {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Query(() => Feedback)
  feedback(@Args('id', { type: () => ID }) id: string) {
    return this.feedbackService.findOne(id);
  }

  @Query(() => [Feedback])
  feedbacks(
    @Args('teamId', { type: () => ID, nullable: true }) teamId?: string,
    @Args('flagged', { nullable: true }) flagged?: boolean,
    @Args('priority', { type: () => Priority, nullable: true }) priority?: Priority,
    @Args('category', { type: () => FeedbackCategory, nullable: true }) category?: FeedbackCategory,
  ) {
    return this.feedbackService.findAll({ teamId, flagged, priority, category });
  }

  @Mutation(() => Feedback)
  submitFeedback(
    @Args('content') content: string,
    @Args('submittedBy', { type: () => ID }) submittedBy: string,
    @Args('featureIds', { type: () => [ID] }) featureIds: string[],
    @Args('priority', { type: () => Priority }) priority: Priority,
  ) {
    return this.feedbackService.submit({ content, submittedBy, featureIds, priority });
  }
}
