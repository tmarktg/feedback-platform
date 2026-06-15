import { InputType, Field, ID } from '@nestjs/graphql';
import { Priority } from '../../../common/enums/priority.enum';

@InputType()
export class SubmitFeedbackInput {
  @Field()
  content: string;

  @Field(() => ID)
  submittedBy: string;

  @Field(() => [ID])
  featureIds: string[];

  @Field(() => Priority)
  priority: Priority;
}
