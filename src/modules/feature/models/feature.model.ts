import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Feature {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;
}
