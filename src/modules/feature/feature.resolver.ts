import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { FeatureService } from './feature.service';
import { Feature } from './models/feature.model';

@Resolver(() => Feature)
export class FeatureResolver {
  constructor(private readonly featureService: FeatureService) {}

  @Query(() => [Feature])
  features() {
    return this.featureService.findAll();
  }

  @Mutation(() => Feature)
  createFeature(@Args('name') name: string) {
    return this.featureService.create(name);
  }
}
