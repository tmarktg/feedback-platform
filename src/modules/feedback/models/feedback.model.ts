import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Priority } from '../../../common/enums/priority.enum';
import { User } from '../../user/models/user.model';
import { Feature } from '../../feature/models/feature.model';
import { Comment } from '../../comment/models/comment.model';
import { FeedbackClassification } from './feedback-classification.model';

@ObjectType()
export class Feedback {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field()
  submittedAt: Date;

  @Field(() => Priority)
  priority: Priority;

  @Field()
  flagged: boolean;

  @Field(() => User)
  submittedBy: User;

  @Field(() => ID, { nullable: true })
  assignedTeamId: string | null;

  @Field(() => [Feature])
  features: Feature[];

  @Field(() => [Comment])
  comments: Comment[];

  @Field(() => FeedbackClassification, { nullable: true })
  classification: FeedbackClassification | null;
}
