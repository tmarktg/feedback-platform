import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UserService } from './user.service';
import { User } from './models/user.model';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User])
  users() {
    return this.userService.findAll();
  }

  @Mutation(() => User)
  createUser(
    @Args('email') email: string,
    @Args('teamId', { type: () => ID, nullable: true }) teamId?: string,
  ) {
    return this.userService.create(email, teamId);
  }
}
