import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../user/models/user.model';

@ObjectType()
export class Comment {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field()
  createdAt: Date;

  @Field(() => User)
  author: User;

  @Field(() => ID)
  feedbackId: string;
}
