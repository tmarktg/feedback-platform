import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FeatureService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.feature.findMany();
  }

  create(name: string) {
    return this.prisma.feature.create({ data: { name } });
  }
}
