import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { TeamService } from './team.service';
import { Team } from './models/team.model';
import { TeamSummary } from './models/team-summary.model';

@Resolver(() => Team)
export class TeamResolver {
  constructor(private readonly teamService: TeamService) {}

  @Query(() => [Team])
  teams() {
    return this.teamService.findAll();
  }

  @Query(() => TeamSummary)
  teamFeedbackSummary(@Args('teamId', { type: () => ID }) teamId: string) {
    return this.teamService.getTeamSummary(teamId);
  }

  @Mutation(() => Team)
  createTeam(@Args('name') name: string) {
    return this.teamService.create(name);
  }
}
