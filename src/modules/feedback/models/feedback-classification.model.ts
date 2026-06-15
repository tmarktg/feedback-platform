import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { FeedbackCategory } from '../../../common/enums/feedback-category.enum';

@ObjectType()
export class FeedbackClassification {
  @Field(() => ID)
  id: string;

  @Field(() => FeedbackCategory)
  category: FeedbackCategory;

  @Field(() => Float)
  confidence: number;

  @Field()
  createdAt: Date;
}
