import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Feature } from '../../feature/models/feature.model';

@ObjectType()
export class TeamSummary {
  @Field(() => Int)
  totalFeedback: number;

  @Field(() => Int)
  flaggedCount: number;

  @Field(() => [Feature])
  topFeatures: Feature[];
}
