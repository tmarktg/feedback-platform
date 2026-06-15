import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.team.findMany();
  }

  async findOneOrFail(id: string) {
    const team = await this.prisma.team.findUnique({ where: { id } });
    if (!team) throw new NotFoundException(`Team ${id} not found`);
    return team;
  }

  create(name: string) {
    return this.prisma.team.create({ data: { name } });
  }

  async getTeamSummary(teamId: string) {
    await this.findOneOrFail(teamId);

    const [totalFeedback, flaggedCount, topFeaturesRaw] = await Promise.all([
      this.prisma.feedback.count({ where: { assignedTeamId: teamId } }),
      this.prisma.feedback.count({ where: { assignedTeamId: teamId, flagged: true } }),
      this.prisma.feedbackFeature.groupBy({
        by: ['featureId'],
        where: { feedback: { assignedTeamId: teamId } },
        _count: { featureId: true },
        orderBy: { _count: { featureId: 'desc' } },
        take: 3,
      }),
    ]);

    const topFeatures = await Promise.all(
      topFeaturesRaw.map((r) =>
        this.prisma.feature.findUnique({ where: { id: r.featureId } }),
      ),
    );

    return { totalFeedback, flaggedCount, topFeatures: topFeatures.filter(Boolean) };
  }
}
