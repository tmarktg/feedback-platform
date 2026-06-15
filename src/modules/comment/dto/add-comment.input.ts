import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class AddCommentInput {
  @Field(() => ID)
  feedbackId: string;

  @Field(() => ID)
  authorId: string;

  @Field()
  content: string;
}
