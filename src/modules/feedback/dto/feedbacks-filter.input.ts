import { InputType, Field, ID } from '@nestjs/graphql';
import { Priority } from '../../../common/enums/priority.enum';
import { FeedbackCategory } from '../../../common/enums/feedback-category.enum';

@InputType()
export class FeedbacksFilterInput {
  @Field(() => ID, { nullable: true })
  teamId?: string;

  @Field({ nullable: true })
  flagged?: boolean;

  @Field(() => Priority, { nullable: true })
  priority?: Priority;

  @Field(() => FeedbackCategory, { nullable: true })
  category?: FeedbackCategory;
}
